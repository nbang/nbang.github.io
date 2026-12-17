import {
    AutoModel,
    AutoModelForImageTextToText,
    AutoModelForVision2Seq,
    AutoProcessor,
    AutoTokenizer,
    LogLevel,
    RawImage,
    env,
} from 'https://cdn.jsdelivr.net/npm/@huggingface/transformers@4';

env.allowLocalModels = false;
env.useBrowserCache = true;
env.logLevel = LogLevel.WARNING;

const state = {
    modelKey: null,
    modelId: null,
    device: null,
    model: null,
    processor: null,
    tokenizer: null,
};

function shortName(file) {
    if (!file) return '';
    return file
        .split('/')
        .pop()
        .replace(/[_-]?(q4f16|q4|fp16|fp32|int8|q8|quantized)(\.(onnx_data|onnx|bin))?$/i, '')
        .replace(/\.(onnx_data|onnx|bin)$/i, '');
}

function createProgressTracker(title) {
    const fileProgress = {};
    const fileSizes = {};

    const calcOverall = () => {
        const files = Object.keys(fileProgress);
        if (!files.length) return 0;
        let totalBytes = 0;
        let loadedBytes = 0;
        for (const f of files) {
            const size = fileSizes[f] || 1;
            totalBytes += size;
            loadedBytes += size * (fileProgress[f] / 100);
        }
        return totalBytes > 0 ? (loadedBytes / totalBytes) * 100 : 0;
    };

    return (data) => {
        const name = shortName(data.file);
        if (data.status === 'initiate') {
            fileProgress[data.file] = 0;
            if (name) {
                self.postMessage({ type: 'progress', title, message: `Preparing ${name}…`, percent: calcOverall() });
            }
        } else if (data.status === 'progress') {
            fileProgress[data.file] = data.progress || 0;
            if (data.total) fileSizes[data.file] = data.total;
            self.postMessage({
                type: 'progress',
                title,
                message: name ? `Downloading ${name}…` : 'Downloading model files…',
                percent: Number(calcOverall().toFixed(1)),
            });
        } else if (data.status === 'done') {
            fileProgress[data.file] = 100;
            self.postMessage({
                type: 'progress',
                title,
                message: name ? `Loaded ${name}` : 'Model files ready',
                percent: Number(calcOverall().toFixed(1)),
            });
        }
    };
}

function getDtypeForDevice(modelKey, targetDevice) {
    if (targetDevice === 'wasm') {
        return 'q8';
    }
    if (modelKey === 'lfm2vl') {
        return { vision_encoder: 'fp16', embed_tokens: 'fp16', decoder_model_merged: 'q4f16' };
    }
    if (modelKey === 'florence2') {
        return 'fp16';
    }
    return 'q4f16';
}

async function loadWeights(modelKey, modelId, targetDevice, progressCallback) {
    const dtype = getDtypeForDevice(modelKey, targetDevice);
    const options = {
        device: targetDevice,
        dtype,
        progress_callback: progressCallback,
    };

    if (modelKey === 'lfm2vl') {
        return await AutoModelForImageTextToText.from_pretrained(modelId, options);
    }
    if (modelKey === 'smolvlm') {
        return await AutoModelForVision2Seq.from_pretrained(modelId, options);
    }
    return await AutoModel.from_pretrained(modelId, options);
}

async function disposeModel() {
    if (state.model?.dispose) {
        try {
            await state.model.dispose();
        } catch {
            /* ignore disposal errors */
        }
    }
    state.model = null;
    state.processor = null;
    state.tokenizer = null;
    state.device = null;
    state.modelKey = null;
    state.modelId = null;
}

function decodeGeneratedTokens(tokenizer, inputs, outputs) {
    const promptLen = inputs?.input_ids?.dims?.at(-1) ?? 0;
    const outLen = outputs?.dims?.at(-1) ?? 0;
    if (promptLen > 0 && outLen > promptLen && typeof outputs?.slice === 'function') {
        try {
            const sliced = outputs.slice(0, [promptLen, null]);
            return tokenizer.decode(sliced, { skip_special_tokens: true }).trim();
        } catch {
            /* fall back to prompt prefix removal */
        }
    }
    const full = tokenizer.decode(outputs[0], { skip_special_tokens: true });
    const prompt = promptLen > 0 ? tokenizer.decode(inputs.input_ids[0], { skip_special_tokens: true }) : '';
    if (prompt && full.startsWith(prompt)) {
        return full.slice(prompt.length).trim();
    }
    return (prompt ? full.replace(prompt, '') : full).trim();
}

async function runSmolVLM(image) {
    const messages = [{
        role: 'user',
        content: [
            { type: 'image' },
            { type: 'text', text: 'Extract all text from this image exactly as written, preserving all diacritical marks and special characters.' },
        ],
    }];
    const useProcessor = typeof state.processor.apply_chat_template === 'function';
    const applyTemplate = state.processor.apply_chat_template ?? state.tokenizer?.apply_chat_template;
    if (!applyTemplate) throw new Error('No apply_chat_template found');
    const textInputs = applyTemplate.call(
        useProcessor ? state.processor : state.tokenizer,
        messages,
        { render_bos_token: false },
    );
    const inputs = await state.processor(textInputs, [image]);
    const outputs = await state.model.generate({ ...inputs, max_new_tokens: 1024, do_sample: false, repetition_penalty: 1.1 });
    return decodeGeneratedTokens(state.tokenizer, inputs, outputs).replace(/^A:\s*/, '').trim();
}


async function runLFM2VL(image) {
    const messages = [
        { role: 'system', content: 'You are a helpful multimodal assistant.' },
        {
            role: 'user',
            content: [
                { type: 'image' },
                { type: 'text', text: 'Extract all text from this image exactly as written, preserving all diacritical marks, special characters, and line breaks. Output only the extracted text.' },
            ],
        },
    ];
    const chatPrompt = state.processor.apply_chat_template(messages, { add_generation_prompt: true });
    const inputs = await state.processor(chatPrompt, [image]);
    const outputs = await state.model.generate({ ...inputs, max_new_tokens: 1024, do_sample: false });
    return decodeGeneratedTokens(state.processor.tokenizer, inputs, outputs);
}

async function runFlorence2(image) {
    const inputs = await state.processor(image, '<OCR>');
    const outputs = await state.model.generate({ ...inputs, max_new_tokens: 1024, do_sample: false, repetition_penalty: 1.1 });
    return state.tokenizer
        .batch_decode(outputs, { skip_special_tokens: false })[0]
        .replaceAll('<s>', '')
        .replaceAll('</s>', '')
        .replace('<OCR>', '')
        .trim();
}

const RUNNERS = {
    smolvlm: runSmolVLM,
    lfm2vl: runLFM2VL,
    florence2: runFlorence2,
};

async function handleInit({ modelKey, modelId, device }) {
    await disposeModel();

    self.postMessage({ type: 'progress', title: 'Loading Processor', message: 'Preparing inputs...', percent: 0 });
    state.processor = await AutoProcessor.from_pretrained(modelId);

    if (modelKey !== 'lfm2vl') {
        self.postMessage({ type: 'progress', title: 'Loading Tokenizer', message: 'Preparing text handler...', percent: 0 });
        state.tokenizer = await AutoTokenizer.from_pretrained(modelId);
    }

    const progressCallback = createProgressTracker('Loading Model Weights');
    let actualDevice = device;
    try {
        state.model = await loadWeights(modelKey, modelId, actualDevice, progressCallback);
    } catch (err) {
        if (actualDevice === 'webgpu') {
            self.postMessage({
                type: 'progress',
                title: 'WebGPU Failed',
                message: 'Switching to CPU/WASM fallback...',
                percent: 0,
            });
            actualDevice = 'wasm';
            state.model = await loadWeights(modelKey, modelId, actualDevice, progressCallback);
        } else {
            throw err;
        }
    }

    state.modelKey = modelKey;
    state.modelId = modelId;
    state.device = actualDevice;
    self.postMessage({ type: 'init_done', modelKey, device: actualDevice });
}

async function handleRun({ modelKey, imageUrl }) {
    const runner = RUNNERS[modelKey];
    if (!runner || !state.model || !state.processor || state.modelKey !== modelKey) {
        throw new Error('Model is not initialized in worker.');
    }
    const image = await RawImage.fromURL(imageUrl);
    const text = await runner(image);
    self.postMessage({ type: 'ocr_done', modelKey, device: state.device, text });
}

self.onmessage = async (event) => {
    const msg = event.data;
    if (!msg) return;

    if (msg.type === 'init') {
        try {
            await handleInit(msg);
        } catch (err) {
            await disposeModel();
            self.postMessage({
                type: 'init_error',
                modelKey: msg.modelKey,
                device: msg.device,
                message: err?.message || String(err),
            });
        }
    } else if (msg.type === 'run') {
        try {
            await handleRun(msg);
        } catch (err) {
            self.postMessage({
                type: 'ocr_error',
                modelKey: msg.modelKey,
                device: state.device,
                message: err?.message || String(err),
                isDeviceLost: err instanceof DOMException,
            });
        }
    } else if (msg.type === 'dispose') {
        await disposeModel();
    }
};
