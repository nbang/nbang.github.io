import {
    PaddleOcrService,
    V5_MOBILE_MODEL,
    V5_EN_MOBILE_MODEL,
    V5_LATIN_MOBILE_MODEL,
    V5_KOREAN_MOBILE_MODEL,
    V5_CYRILLIC_MOBILE_MODEL,
    V5_DEVANAGARI_MOBILE_MODEL,
    V5_ARABIC_MOBILE_MODEL,
    V5_THAI_MOBILE_MODEL,
    V5_GREEK_MOBILE_MODEL,
    isWebGpuAvailable,
} from 'https://cdn.jsdelivr.net/npm/ppu-paddle-ocr@6.12.0/web/+esm';

const MODEL_PRESETS = {
    en: V5_EN_MOBILE_MODEL,
    vi: V5_LATIN_MOBILE_MODEL,
    latin: V5_LATIN_MOBILE_MODEL,
    fr: V5_LATIN_MOBILE_MODEL,
    de: V5_LATIN_MOBILE_MODEL,
    es: V5_LATIN_MOBILE_MODEL,
    it: V5_LATIN_MOBILE_MODEL,
    pt: V5_LATIN_MOBILE_MODEL,
    ch: V5_MOBILE_MODEL,
    cjk: V5_MOBILE_MODEL,
    ja: V5_MOBILE_MODEL,
    zh: V5_MOBILE_MODEL,
    ko: V5_KOREAN_MOBILE_MODEL,
    ru: V5_CYRILLIC_MOBILE_MODEL,
    hi: V5_DEVANAGARI_MOBILE_MODEL,
    ar: V5_ARABIC_MOBILE_MODEL,
    th: V5_THAI_MOBILE_MODEL,
    el: V5_GREEK_MOBILE_MODEL,
};

let service = null;
let currentLang = null;
let actualDevice = 'wasm';

async function disposeService() {
    if (service) {
        const s = service;
        service = null;
        try {
            await s.destroy();
        } catch {
            /* ignore */
        }
    }
    currentLang = null;
}

async function handleInit({ lang = 'en', device = 'wasm' }) {
    await disposeService();

    const preset = MODEL_PRESETS[lang] || V5_MOBILE_MODEL;
    self.postMessage({
        type: 'progress',
        title: 'Loading PP-OCRv5',
        message: `Downloading ONNX detection & recognition models (${lang.toUpperCase()})…`,
        percent: 25,
    });

    const gpuOk = device === 'webgpu' && (await isWebGpuAvailable());
    const providersList = gpuOk ? [['webgpu', 'wasm'], ['wasm']] : [['wasm']];

    let lastError = null;
    for (const executionProviders of providersList) {
        let candidate = null;
        try {
            candidate = new PaddleOcrService({
                model: { ...preset },
                session: { executionProviders },
            });
            await candidate.initialize();
            service = candidate;
            actualDevice = executionProviders[0];
            currentLang = lang;
            break;
        } catch (err) {
            lastError = err;
            if (candidate) {
                try { await candidate.destroy(); } catch { /* ignore */ }
            }
            if (executionProviders[0] === 'webgpu') {
                self.postMessage({
                    type: 'progress',
                    title: 'WebGPU Failed',
                    message: 'Switching PP-OCRv5 to CPU/WASM fallback…',
                    percent: 50,
                });
            }
        }
    }

    if (!service) {
        throw lastError || new Error('Failed to initialize PP-OCRv5.');
    }

    self.postMessage({
        type: 'progress',
        title: 'PP-OCRv5 Ready',
        message: `Initialized (${actualDevice.toUpperCase()})`,
        percent: 100,
    });
    self.postMessage({ type: 'init_done', lang: currentLang, device: actualDevice });
}

async function handleRun({ imageBuffer, imageUrl }) {
    if (!service) {
        throw new Error('PP-OCRv5 is not initialized.');
    }

    let buffer = imageBuffer;
    if (!buffer && imageUrl) {
        const res = await fetch(imageUrl);
        if (!res.ok) throw new Error('Failed to read image data.');
        buffer = await res.arrayBuffer();
    }
    if (!(buffer instanceof ArrayBuffer)) {
        throw new Error('Invalid image input for PP-OCRv5.');
    }

    const res = await service.recognize(buffer, { flatten: true });
    const text = (res?.text || '').trim();
    const items = (res?.results || []).map((r) => ({
        text: r?.text || '',
        confidence: r?.confidence ?? 0,
        bbox: {
            x0: r?.box?.x ?? 0,
            y0: r?.box?.y ?? 0,
            x1: (r?.box?.x ?? 0) + (r?.box?.width ?? 0),
            y1: (r?.box?.y ?? 0) + (r?.box?.height ?? 0),
        },
    }));

    self.postMessage({ type: 'ocr_done', text, items, device: actualDevice });
}

self.onmessage = async (event) => {
    const msg = event.data;
    if (!msg) return;

    if (msg.type === 'init') {
        try {
            await handleInit(msg);
        } catch (err) {
            await disposeService();
            self.postMessage({
                type: 'init_error',
                message: err?.message || String(err),
            });
        }
    } else if (msg.type === 'run') {
        try {
            await handleRun(msg);
        } catch (err) {
            self.postMessage({
                type: 'ocr_error',
                message: err?.message || String(err),
            });
        }
    } else if (msg.type === 'dispose') {
        await disposeService();
    }
};
