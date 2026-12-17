import { AutoModel, AutoProcessor, RawImage, env } from 'https://cdn.jsdelivr.net/npm/@huggingface/transformers@4';

env.allowLocalModels = false;
env.useBrowserCache = true;

let cachedModelId = null;
let cachedDevice = null;
let cachedDtype = null;
let modelInstance = null;
let processorInstance = null;

async function hasWebGPUAdapter() {
    if (typeof navigator === 'undefined' || !navigator.gpu) return false;
    try {
        const adapter = await navigator.gpu.requestAdapter();
        return Boolean(adapter);
    } catch {
        return false;
    }
}

function buildModelOptions(modelId, device, dtype, onProgress) {
    const opts = {
        device,
        dtype,
        progress_callback: onProgress,
    };
    if (modelId === 'briaai/RMBG-1.4') {
        opts.config = { model_type: 'custom' };
    }
    return opts;
}

async function ensureModelLoaded(modelId) {
    if (modelInstance && processorInstance && cachedModelId === modelId) {
        return { model: modelInstance, processor: processorInstance, device: cachedDevice, dtype: cachedDtype };
    }

    if (modelInstance?.dispose) {
        try {
            await modelInstance.dispose();
        } catch {
            // Ignore disposal errors when switching models
        }
    }
    modelInstance = null;
    processorInstance = null;
    cachedModelId = null;
    cachedDevice = null;
    cachedDtype = null;

    const progressMap = new Map();
    const onProgress = info => {
        if (!info) return;
        if (info.status === 'progress' && info.file) {
            const pct = typeof info.progress === 'number'
                ? info.progress
                : (info.total ? (info.loaded / info.total) * 100 : 0);
            progressMap.set(info.file, pct);
            const avg = Array.from(progressMap.values()).reduce((sum, v) => sum + v, 0) / progressMap.size;
            self.postMessage({
                type: 'progress',
                stage: 'download',
                file: info.file,
                progress: Math.min(100, Math.max(0, Math.round(avg))),
            });
        } else if (info.status === 'initiate' && info.file) {
            if (!progressMap.has(info.file)) progressMap.set(info.file, 0);
            self.postMessage({
                type: 'status',
                stage: 'download',
                message: `Fetching ${info.file.split('/').pop()}...`,
            });
        }
    };

    self.postMessage({ type: 'status', stage: 'processor', message: 'Loading image processor...' });
    const processor = await AutoProcessor.from_pretrained(modelId, { progress_callback: onProgress });

    const webgpuReady = await hasWebGPUAdapter();
    const candidates = webgpuReady
        ? [
            { device: 'webgpu', dtype: 'fp32' },
            { device: 'wasm', dtype: 'q8' },
            { device: 'wasm', dtype: 'fp32' },
        ]
        : [
            { device: 'wasm', dtype: 'q8' },
            { device: 'wasm', dtype: 'fp32' },
        ];

    let loadedModel = null;
    let chosenCandidate = null;
    let lastError = null;

    for (const candidate of candidates) {
        try {
            self.postMessage({
                type: 'status',
                stage: 'model',
                message: `Loading model (${candidate.device.toUpperCase()} · ${candidate.dtype})...`,
            });
            loadedModel = await AutoModel.from_pretrained(
                modelId,
                buildModelOptions(modelId, candidate.device, candidate.dtype, onProgress)
            );
            chosenCandidate = candidate;
            break;
        } catch (err) {
            lastError = err;
            console.warn(`Failed loading ${modelId} on ${candidate.device}/${candidate.dtype}:`, err);
        }
    }

    if (!loadedModel || !chosenCandidate) {
        throw lastError || new Error(`Could not load model ${modelId}`);
    }

    modelInstance = loadedModel;
    processorInstance = processor;
    cachedModelId = modelId;
    cachedDevice = chosenCandidate.device;
    cachedDtype = chosenCandidate.dtype;

    return {
        model: modelInstance,
        processor: processorInstance,
        device: cachedDevice,
        dtype: cachedDtype,
    };
}

function extractAlphaChannel(maskImg) {
    const total = maskImg.width * maskImg.height;
    const channels = maskImg.channels || 1;
    const data = maskImg.data;
    const alpha = new Uint8ClampedArray(total);
    if (channels === 1) {
        alpha.set(data.subarray(0, total));
    } else {
        for (let i = 0; i < total; i++) {
            alpha[i] = data[i * channels];
        }
    }
    return alpha;
}

self.addEventListener('message', async event => {
    const { type, modelId, imageBlob } = event.data || {};
    if (type !== 'process') return;

    const startedAt = performance.now();
    try {
        const { model, processor, device, dtype } = await ensureModelLoaded(modelId);

        self.postMessage({
            type: 'status',
            stage: 'inference',
            message: `Removing background with ${device.toUpperCase()} (${dtype})...`,
        });

        const image = await RawImage.fromBlob(imageBlob);
        const { pixel_values } = await processor(image);
        const outputs = await model({ input: pixel_values });
        const rawTensor = outputs.output ?? outputs.alphas ?? outputs.logits ?? Object.values(outputs)[0];
        if (!rawTensor) {
            throw new Error('Model returned an empty prediction tensor.');
        }

        const maskTensor = rawTensor[0].mul(255).clamp(0, 255).to('uint8');
        const maskImg = await RawImage.fromTensor(maskTensor);
        const resizedMask = await maskImg.resize(image.width, image.height);
        const alpha = extractAlphaChannel(resizedMask);

        const elapsedMs = Math.round(performance.now() - startedAt);
        self.postMessage({
            type: 'result',
            width: image.width,
            height: image.height,
            maskBuffer: alpha.buffer,
            device,
            dtype,
            elapsedMs,
        }, [alpha.buffer]);
    } catch (error) {
        self.postMessage({
            type: 'error',
            message: error?.message || 'Background removal failed.',
        });
    }
});
