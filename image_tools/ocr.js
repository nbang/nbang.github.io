// Element Refs
const els = {
    modelSelect: document.getElementById('model-select'),
    languageSelect: document.getElementById('language-select'),
    languageContainer: document.getElementById('language-container'),
    loadModelBtn: document.getElementById('load-model-btn'),
    loadModelLabel: document.getElementById('load-model-label'),
    rerunBtn: document.getElementById('rerun-btn'),
    downloadBtn: document.getElementById('download-btn'),
    copyBtn: document.getElementById('copy-btn'),
    cancelBtn: document.getElementById('cancel-btn'),
    modelDesc: document.getElementById('model-desc'),
    clearCacheBtn: document.getElementById('clear-cache-btn'),
    clearCacheLabel: document.getElementById('clear-cache-label'),
    dropZone: document.getElementById('drop-zone'),
    fileInput: document.getElementById('file-input'),
    preview: document.getElementById('image-preview'),
    result: document.getElementById('result-text'),
    status: document.getElementById('status-text'),
    timer: document.getElementById('timer'),
    loadingOverlay: document.getElementById('loading-overlay'),
    progressOverlay: document.getElementById('progress-bar-overlay'),
    progressBar: document.getElementById('progress-bar'),
    loadingTitle: document.getElementById('loading-title'),
    loadingMessage: document.getElementById('loading-message'),
    webgpuBadge: document.getElementById('webgpu-badge'),
};

// Models
const MODELS = {
    tesseract: 'tesseract',
    ppocrv5: 'ppocrv5',
    florence2: 'onnx-community/Florence-2-base-ft',
    smolvlm: 'HuggingFaceTB/SmolVLM-256M-Instruct',
    lfm2vl: 'onnx-community/LFM2-VL-450M-ONNX',
};

const MODEL_NAMES = {
    tesseract: 'Tesseract.js',
    ppocrv5: 'PP-OCRv5',
    florence2: 'Florence-2',
    smolvlm: 'SmolVLM',
    lfm2vl: 'LFM2-VL',
};

const MODEL_DESCS = {
    tesseract: 'Classic WASM OCR — fast, reliable, supports 11 languages.',
    ppocrv5: 'PaddleOCR v5 (ONNX) · ~15–25 MB. Fast, accurate OCR for docs, photos & CJK. (Vietnamese uses Latin model.)',
    florence2: 'Florence-2 Base · ~198 MB via WebGPU. Best for structured document OCR.',
    smolvlm: 'SmolVLM 256M · ~189 MB via WebGPU. Compact vision-language model.',
    lfm2vl: 'LFM2-VL 450M (LiquidAI) · ~548 MB via WebGPU. Hybrid Mamba+attention VLM, 32K context.',
};

// Tesseract Languages
const TESS_LANGS = [
    { code: 'eng', name: 'English' },
    { code: 'vie', name: 'Vietnamese' },
    { code: 'chi_sim', name: 'Chinese (Simplified)' },
    { code: 'jpn', name: 'Japanese' },
    { code: 'kor', name: 'Korean' },
    { code: 'fra', name: 'French' },
    { code: 'deu', name: 'German' },
    { code: 'spa', name: 'Spanish' },
    { code: 'rus', name: 'Russian' },
    { code: 'hin', name: 'Hindi' },
    { code: 'ara', name: 'Arabic' },
];

// PP-OCRv5 Languages
const PPOCR_LANGS = [
    { code: 'en', name: 'English' },
    { code: 'vi', name: 'Vietnamese (Latin model)' },
    { code: 'ch', name: 'Chinese / Japanese / English' },
    { code: 'ko', name: 'Korean' },
    { code: 'fr', name: 'French (Latin)' },
    { code: 'de', name: 'German (Latin)' },
    { code: 'es', name: 'Spanish (Latin)' },
    { code: 'it', name: 'Italian (Latin)' },
    { code: 'pt', name: 'Portuguese (Latin)' },
    { code: 'ru', name: 'Russian (Cyrillic)' },
    { code: 'hi', name: 'Hindi (Devanagari)' },
    { code: 'ar', name: 'Arabic' },
    { code: 'th', name: 'Thai' },
];

const LANG_MAP_TO_PPOCR = {
    eng: 'en', vie: 'vi', chi_sim: 'ch', jpn: 'ch', kor: 'ko',
    fra: 'fr', deu: 'de', spa: 'es', rus: 'ru', hin: 'hi', ara: 'ar',
};
const LANG_MAP_TO_TESS = {
    en: 'eng', vi: 'vie', ch: 'chi_sim', ko: 'kor', fr: 'fra',
    de: 'deu', es: 'spa', it: 'eng', pt: 'eng', ru: 'rus', hi: 'hin', ar: 'ara', th: 'eng',
};

const state = {
    currentModelId: 'tesseract',
    currentDevice: null,
    isProcessing: false,
    isLoadingModel: false,
    isModelLoaded: false,
    loadedModelKey: null,
    loadedLang: null,
    tesseractWorker: null,
    ppocrWorker: null,
    vlmWorker: null,
    currentImageUrl: null,
    webgpuSupported: false,
};

let loadToken = 0;
let timerInterval = null;
let timerStart = 0;
let clearConfirmTimer = null;
let clearConfirmPending = false;
let pendingWorkerRequest = null;

// ── UI Helpers ────────────────────────────────────────────────────────────────

function notify(message, type = 'info') {
    window.BangUtils?.UIManager?.showToast?.(message, type);
}

function setStatus(message, iconClass = '') {
    els.status.textContent = '';
    if (iconClass) {
        const icon = document.createElement('i');
        icon.className = iconClass;
        els.status.appendChild(icon);
        els.status.appendChild(document.createTextNode(' '));
    }
    els.status.appendChild(document.createTextNode(String(message ?? '')));
    els.status.classList.remove('hidden');
}

function showLoading(show, title = 'Loading...', message = '') {
    if (show) {
        els.loadingOverlay.classList.remove('hidden');
        els.loadingTitle.textContent = title;
        els.loadingMessage.textContent = message;
    } else {
        els.loadingOverlay.classList.add('hidden');
        els.progressOverlay.style.width = '0%';
        els.progressBar.style.width = '0%';
    }
}

function updateProgress(pct) {
    const clamped = Math.max(0, Math.min(100, Number(pct) || 0));
    els.progressOverlay.style.width = `${clamped}%`;
    els.progressBar.style.width = `${clamped}%`;
}

function startTimer() {
    stopTimer(false);
    timerStart = performance.now();
    els.timer.textContent = '0.0s';
    els.timer.classList.remove('hidden');
    timerInterval = setInterval(() => {
        const elapsed = (performance.now() - timerStart) / 1000;
        els.timer.textContent = `${elapsed.toFixed(1)}s`;
    }, 100);
}

function stopTimer(keepFinal = true) {
    if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
    }
    if (keepFinal && timerStart > 0) {
        const elapsed = (performance.now() - timerStart) / 1000;
        els.timer.textContent = `${elapsed.toFixed(1)}s`;
    } else if (!keepFinal) {
        els.timer.classList.add('hidden');
        els.timer.textContent = '0.0s';
    }
}

function isSelectedModelReady() {
    if (!state.isModelLoaded || state.loadedModelKey !== state.currentModelId) return false;
    if (state.currentModelId === 'tesseract') {
        return !!state.tesseractWorker && state.loadedLang === els.languageSelect.value;
    }
    if (state.currentModelId === 'ppocrv5') {
        return !!state.ppocrWorker && state.loadedLang === els.languageSelect.value;
    }
    return !!state.vlmWorker;
}

function syncActionButtons() {
    const busy = state.isProcessing || state.isLoadingModel;
    const ready = isSelectedModelReady();

    els.modelSelect.disabled = busy;
    els.languageSelect.disabled = busy;
    els.rerunBtn.disabled = busy || !state.currentImageUrl;
    els.downloadBtn.disabled = !els.result.value.trim();

    els.loadModelBtn.disabled = busy || ready;
    els.loadModelLabel.textContent = ready ? 'Model Loaded' : 'Load Model';
}

async function checkWebGPU() {
    const badge = els.webgpuBadge;
    if (!badge) return false;

    badge.className = 'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-500';
    badge.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin text-xs"></i> Checking WebGPU...';
    badge.classList.remove('hidden');

    if (!navigator.gpu) {
        badge.className = 'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-amber-50 text-amber-700 border border-amber-200';
        badge.innerHTML = '<i class="fa-solid fa-microchip text-xs"></i> WebGPU unavailable — CPU/WASM only';
        return false;
    }

    try {
        const adapter = await navigator.gpu.requestAdapter();
        if (adapter) {
            badge.className = 'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-green-50 text-green-700 border border-green-200';
            badge.innerHTML = '<i class="fa-solid fa-bolt text-xs"></i> WebGPU available';
            return true;
        }
    } catch (e) {
        console.warn('WebGPU adapter request failed:', e);
    }

    badge.className = 'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-amber-50 text-amber-700 border border-amber-200';
    badge.innerHTML = '<i class="fa-solid fa-microchip text-xs"></i> WebGPU unavailable — CPU/WASM only';
    return false;
}

function initLanguageSelect(modelKey = state.currentModelId, preferredCode = null) {
    const isPpocr = modelKey === 'ppocrv5';
    const langs = isPpocr ? PPOCR_LANGS : TESS_LANGS;
    const defaultCode = isPpocr ? 'en' : 'eng';
    const targetCode = preferredCode && langs.some((l) => l.code === preferredCode) ? preferredCode : defaultCode;

    els.languageSelect.innerHTML = '';
    langs.forEach((lang) => {
        const option = document.createElement('option');
        option.value = lang.code;
        option.textContent = lang.name;
        if (lang.code === targetCode) option.selected = true;
        els.languageSelect.appendChild(option);
    });
}

// ── Worker Lifecycle ──────────────────────────────────────────────────────────

async function disposeActiveWorkers() {
    if (pendingWorkerRequest) {
        pendingWorkerRequest.reject(new Error('Operation cancelled'));
        pendingWorkerRequest = null;
    }
    if (state.tesseractWorker) {
        const tw = state.tesseractWorker;
        state.tesseractWorker = null;
        try {
            await tw.terminate();
        } catch {
            /* ignore */
        }
    }
    if (state.ppocrWorker) {
        state.ppocrWorker.terminate();
        state.ppocrWorker = null;
    }
    if (state.vlmWorker) {
        state.vlmWorker.terminate();
        state.vlmWorker = null;
    }
    state.isModelLoaded = false;
    state.loadedModelKey = null;
    state.loadedLang = null;
    state.currentDevice = null;
}

function attachWorkerHandlers(worker) {
    worker.onmessage = (event) => {
        const msg = event.data;
        if (!msg) return;

        if (msg.type === 'progress') {
            if (msg.title) els.loadingTitle.textContent = msg.title;
            if (msg.message) els.loadingMessage.textContent = msg.message;
            if (typeof msg.percent === 'number') updateProgress(msg.percent);
            return;
        }

        if (pendingWorkerRequest && msg.type === pendingWorkerRequest.doneType) {
            const req = pendingWorkerRequest;
            pendingWorkerRequest = null;
            req.resolve(msg);
        } else if (pendingWorkerRequest && msg.type === pendingWorkerRequest.errorType) {
            const req = pendingWorkerRequest;
            pendingWorkerRequest = null;
            const err = new Error(msg.message || 'Worker error');
            err.isDeviceLost = !!msg.isDeviceLost;
            req.reject(err);
        }
    };
    worker.onerror = (event) => {
        if (pendingWorkerRequest) {
            const req = pendingWorkerRequest;
            pendingWorkerRequest = null;
            req.reject(new Error(event.message || 'OCR worker failed'));
        }
    };
}

function ensureWorkerForModel(modelKey) {
    if (modelKey === 'ppocrv5') {
        if (state.ppocrWorker) return state.ppocrWorker;
        const worker = new Worker('/js/utils/ppocr.worker.js', { type: 'module' });
        attachWorkerHandlers(worker);
        state.ppocrWorker = worker;
        return worker;
    }
    if (state.vlmWorker) return state.vlmWorker;
    const worker = new Worker(new URL('./ocr.worker.js', import.meta.url), { type: 'module' });
    attachWorkerHandlers(worker);
    state.vlmWorker = worker;
    return worker;
}

function sendWorkerRequest(modelKey, payload, doneType, errorType) {
    const worker = ensureWorkerForModel(modelKey);
    return new Promise((resolve, reject) => {
        pendingWorkerRequest = { resolve, reject, doneType, errorType };
        worker.postMessage(payload);
    });
}

// ── Service Worker Registration ───────────────────────────────────────────────

async function waitForServiceWorker() {
    if (!('serviceWorker' in navigator)) return;
    try {
        await navigator.serviceWorker.register('/sw.js');
        if (!navigator.serviceWorker.controller) {
            await Promise.race([
                new Promise((r) => navigator.serviceWorker.addEventListener('controllerchange', r, { once: true })),
                new Promise((r) => setTimeout(r, 3000)),
            ]);
        }
    } catch (e) {
        console.warn('Service Worker registration failed:', e);
    }
}

// ── Model Initialization ──────────────────────────────────────────────────────

async function initModel() {
    if (isSelectedModelReady()) return true;

    const myToken = ++loadToken;
    state.isLoadingModel = true;
    syncActionButtons();

    try {
        await disposeActiveWorkers();
        if (myToken !== loadToken) return false;

        if (state.currentModelId === 'tesseract') {
            if (!window.Tesseract) {
                throw new Error('Tesseract.js library is not loaded.');
            }
            const lang = els.languageSelect.value || 'eng';
            showLoading(true, `Initializing Tesseract (${lang})`, 'Loading WASM worker...');
            updateProgress(0);

            const worker = await Tesseract.createWorker(lang, 1, {
                logger: (m) => {
                    if (myToken !== loadToken) return;
                    if (m.status === 'recognizing text') {
                        updateProgress((m.progress * 100).toFixed(1));
                        els.loadingMessage.textContent = `Recognizing... ${Math.round(m.progress * 100)}%`;
                    } else if (m.status && typeof m.progress === 'number') {
                        updateProgress((m.progress * 100).toFixed(1));
                        els.loadingMessage.textContent = `${m.status}...`;
                    }
                },
            });

            if (myToken !== loadToken) {
                try { await worker.terminate(); } catch { /* ignore */ }
                return false;
            }

            state.tesseractWorker = worker;
            state.currentDevice = 'wasm';
            state.isModelLoaded = true;
            state.loadedModelKey = 'tesseract';
            state.loadedLang = lang;
            showLoading(false);
            setStatus(`Ready (${lang.toUpperCase()} · WASM)`, 'fa-solid fa-check text-green-500');
            return true;
        }

        await waitForServiceWorker();
        if (myToken !== loadToken) return false;

        if (state.currentModelId === 'ppocrv5') {
            const lang = els.languageSelect.value || 'en';
            const targetDevice = state.webgpuSupported ? 'webgpu' : 'wasm';
            showLoading(true, `Loading PP-OCRv5 (${lang.toUpperCase()})`, `Initializing on ${targetDevice.toUpperCase()}... (cached after first download)`);
            updateProgress(10);

            const result = await sendWorkerRequest(
                'ppocrv5',
                {
                    type: 'init',
                    lang,
                    device: targetDevice,
                },
                'init_done',
                'init_error',
            );

            if (myToken !== loadToken) return false;

            state.currentDevice = result.device;
            state.isModelLoaded = true;
            state.loadedModelKey = 'ppocrv5';
            state.loadedLang = lang;
            showLoading(false);
            setStatus(`Ready (${lang.toUpperCase()} · ${result.device.toUpperCase()})`, 'fa-solid fa-check text-green-500');
            return true;
        }

        const targetDevice = state.webgpuSupported ? 'webgpu' : 'wasm';
        const modelLabel = MODEL_NAMES[state.currentModelId] || state.currentModelId;
        showLoading(true, `Loading ${modelLabel}`, `Initializing on ${targetDevice.toUpperCase()}... (cached after first download)`);
        updateProgress(0);

        const result = await sendWorkerRequest(
            state.currentModelId,
            {
                type: 'init',
                modelKey: state.currentModelId,
                modelId: MODELS[state.currentModelId],
                device: targetDevice,
            },
            'init_done',
            'init_error',
        );

        if (myToken !== loadToken) return false;

        state.currentDevice = result.device;
        state.isModelLoaded = true;
        state.loadedModelKey = state.currentModelId;
        showLoading(false);
        setStatus(`Ready (${result.device.toUpperCase()})`, 'fa-solid fa-check text-green-500');
        return true;
    } catch (error) {
        if (myToken !== loadToken) return false;
        const errorMessage = error?.message || String(error);
        console.error('Init Error:', error);
        showLoading(false);
        setStatus(`Error: ${errorMessage}`, 'fa-solid fa-triangle-exclamation text-red-500');
        els.result.value = `Error initializing model: ${errorMessage}`;
        notify(`Model load failed: ${errorMessage}`, 'error');
        return false;
    } finally {
        if (myToken === loadToken) {
            state.isLoadingModel = false;
            syncActionButtons();
        }
    }
}

// ── OCR Execution ─────────────────────────────────────────────────────────────

async function performOCR(imageUrl) {
    if (!imageUrl || state.isProcessing || state.isLoadingModel) return;

    if (!isSelectedModelReady()) {
        const ok = await initModel();
        if (!ok) return;
    }

    const myToken = loadToken;
    state.isProcessing = true;
    syncActionButtons();
    showLoading(true, 'Processing Image', 'Extracting text...');
    els.result.value = '';
    updateProgress(0);
    startTimer();

    try {
        let extractedText = '';
        if (state.currentModelId === 'tesseract') {
            const result = await state.tesseractWorker.recognize(imageUrl);
            if (myToken !== loadToken) return;
            extractedText = result.data.text;
        } else {
            const result = await sendWorkerRequest(
                state.currentModelId,
                {
                    type: 'run',
                    modelKey: state.currentModelId,
                    imageUrl,
                },
                'ocr_done',
                'ocr_error',
            );
            if (myToken !== loadToken) return;
            extractedText = result.text;
        }

        stopTimer(true);
        els.result.value = extractedText;
        showLoading(false);
        setStatus(`Completed (${(state.currentDevice || 'wasm').toUpperCase()})`, 'fa-solid fa-check text-green-500');
    } catch (error) {
        if (myToken !== loadToken) return;
        console.error('OCR Error:', error);
        stopTimer(true);
        showLoading(false);

        if (error?.isDeviceLost && state.currentDevice === 'webgpu') {
            await disposeActiveWorkers();
            setStatus('GPU context lost, reloading model…', 'fa-solid fa-rotate-right text-amber-500');
            notify('WebGPU context lost. Reloading model…', 'warning');
            const reloaded = await initModel();
            if (reloaded) {
                state.isProcessing = false;
                syncActionButtons();
                await performOCR(imageUrl);
                return;
            }
        } else {
            setStatus('Processing Error', 'fa-solid fa-triangle-exclamation text-red-500');
            els.result.value = `Error: ${error?.message || error}`;
            notify(`OCR failed: ${error?.message || error}`, 'error');
        }
    } finally {
        if (myToken === loadToken) {
            state.isProcessing = false;
            syncActionButtons();
        }
    }
}

// ── Event Listeners ───────────────────────────────────────────────────────────

els.modelSelect.addEventListener('change', async (e) => {
    const prevModel = state.currentModelId;
    const prevLang = els.languageSelect.value;
    state.currentModelId = e.target.value;
    els.modelDesc.textContent = MODEL_DESCS[state.currentModelId] || '';
    const usesLang = state.currentModelId === 'tesseract' || state.currentModelId === 'ppocrv5';
    els.languageContainer.classList.toggle('hidden', !usesLang);

    if (usesLang) {
        let mapped = prevLang;
        if (prevModel === 'tesseract' && state.currentModelId === 'ppocrv5') {
            mapped = LANG_MAP_TO_PPOCR[prevLang] || 'en';
        } else if (prevModel === 'ppocrv5' && state.currentModelId === 'tesseract') {
            mapped = LANG_MAP_TO_TESS[prevLang] || 'eng';
        }
        initLanguageSelect(state.currentModelId, mapped);
    }

    await disposeActiveWorkers();
    setStatus(
        state.currentImageUrl
            ? 'Model changed — click Re-run OCR or Load Model'
            : 'Model loads on first OCR run',
        'fa-solid fa-circle-info text-sky-500',
    );
    syncActionButtons();
});

els.languageSelect.addEventListener('change', async () => {
    if (state.currentModelId !== 'tesseract' && state.currentModelId !== 'ppocrv5') return;
    const langName = els.languageSelect.options[els.languageSelect.selectedIndex]?.text || els.languageSelect.value;
    await disposeActiveWorkers();
    setStatus(
        state.currentImageUrl
            ? `Language set to ${langName} — click Re-run OCR or Load Model`
            : `Language set to ${langName} (loads on first OCR run)`,
        'fa-solid fa-circle-info text-sky-500',
    );
    syncActionButtons();
});

els.loadModelBtn.addEventListener('click', () => {
    initModel();
});

els.rerunBtn.addEventListener('click', () => {
    if (state.currentImageUrl) {
        performOCR(state.currentImageUrl);
    }
});

els.cancelBtn.addEventListener('click', async () => {
    loadToken += 1;
    state.isLoadingModel = false;
    state.isProcessing = false;
    stopTimer(false);
    await disposeActiveWorkers();
    showLoading(false);
    setStatus('Cancelled', 'fa-solid fa-ban text-amber-500');
    syncActionButtons();
    notify('Operation cancelled', 'info');
});

// Drag & Drop / File Input / Keyboard / Paste
els.dropZone.addEventListener('click', () => {
    if (!state.isProcessing && !state.isLoadingModel) {
        els.fileInput.click();
    }
});

els.dropZone.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        if (!state.isProcessing && !state.isLoadingModel) {
            els.fileInput.click();
        }
    }
});

els.dropZone.addEventListener('dragover', (e) => {
    e.preventDefault();
    els.dropZone.classList.add('border-sky-400', 'bg-sky-50/60');
});

els.dropZone.addEventListener('dragleave', (e) => {
    if (e.relatedTarget && els.dropZone.contains(e.relatedTarget)) return;
    els.dropZone.classList.remove('border-sky-400', 'bg-sky-50/60');
});

els.dropZone.addEventListener('drop', (e) => {
    e.preventDefault();
    els.dropZone.classList.remove('border-sky-400', 'bg-sky-50/60');
    if (e.dataTransfer.files.length) {
        handleFile(e.dataTransfer.files[0]);
    }
});

els.fileInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    els.fileInput.value = '';
    handleFile(file);
});

function handleFile(file) {
    if (!file || !file.type.startsWith('image/')) {
        if (file) notify('Please select a valid image file.', 'warning');
        return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
        const dataUrl = e.target.result;
        state.currentImageUrl = dataUrl;
        els.preview.src = dataUrl;
        els.preview.classList.remove('hidden');
        document.querySelector('.upload-content')?.classList.add('opacity-0');
        syncActionButtons();
        performOCR(dataUrl);
    };
    reader.readAsDataURL(file);
}

els.copyBtn.addEventListener('click', async () => {
    if (!els.result.value) return;
    try {
        await navigator.clipboard.writeText(els.result.value);
        els.copyBtn.innerHTML = '<i class="fa-solid fa-check text-green-500"></i>';
        notify('Copied extracted text to clipboard', 'success');
        setTimeout(() => {
            els.copyBtn.innerHTML = '<i class="fa-regular fa-copy"></i>';
        }, 2000);
    } catch (err) {
        console.error('Clipboard copy failed:', err);
        notify('Failed to copy text to clipboard.', 'error');
    }
});

els.downloadBtn.addEventListener('click', () => {
    const text = els.result.value;
    if (!text) return;
    window.BangUtils?.downloadBlob?.(text, 'ocr-result.txt', 'text/plain;charset=utf-8');
});

// Inline two-click cache reset (SW model cache + Tesseract IndexedDB)
function resetClearCacheButton() {
    clearConfirmPending = false;
    if (clearConfirmTimer) {
        clearTimeout(clearConfirmTimer);
        clearConfirmTimer = null;
    }
    els.clearCacheLabel.textContent = 'Reset Browser Cache';
    els.clearCacheBtn.classList.remove('text-red-600', 'bg-red-50', 'border-red-200');
}

function deleteIndexedDb(name) {
    return new Promise((resolve) => {
        try {
            const req = indexedDB.deleteDatabase(name);
            const timer = setTimeout(resolve, 1500);
            req.onsuccess = () => { clearTimeout(timer); resolve(); };
            req.onerror = () => { clearTimeout(timer); resolve(); };
            req.onblocked = () => { clearTimeout(timer); resolve(); };
        } catch {
            resolve();
        }
    });
}

async function clearTesseractIndexedDb() {
    if (typeof indexedDB === 'undefined') return;
    const names = new Set(['keyval-store', 'Tesseract.js', 'tesseract']);
    if (typeof indexedDB.databases === 'function') {
        try {
            const dbs = await indexedDB.databases();
            for (const db of dbs) {
                if (db.name && (/tesseract/i.test(db.name) || db.name === 'keyval-store')) {
                    names.add(db.name);
                }
            }
        } catch {
            /* ignore if databases() is restricted */
        }
    }
    await Promise.all(Array.from(names).map(deleteIndexedDb));
}

els.clearCacheBtn.addEventListener('click', async () => {
    if (!clearConfirmPending) {
        clearConfirmPending = true;
        els.clearCacheLabel.textContent = 'Click again to confirm (also clears Summarize PDF models)';
        els.clearCacheBtn.classList.add('text-red-600', 'bg-red-50', 'border-red-200');
        clearConfirmTimer = setTimeout(resetClearCacheButton, 5000);
        return;
    }

    resetClearCacheButton();
    try {
        await disposeActiveWorkers();
        if ('caches' in window) {
            const keys = await caches.keys();
            const ocrKeys = keys.filter((k) =>
                k === 'bang-tools-models-v1'
                || k.includes('transformers')
                || k.includes('models')
                || k.includes('tesseract')
                || k.includes('huggingface'),
            );
            await Promise.all(ocrKeys.map((k) => caches.delete(k)));
        }
        await clearTesseractIndexedDb();
        notify('Model cache cleared. Reloading…', 'success');
        setTimeout(() => location.reload(), 900);
    } catch (e) {
        notify(`Error clearing cache: ${e.message}`, 'error');
    }
});

window.addEventListener('pagehide', () => {
    state.tesseractWorker?.terminate?.();
    state.ppocrWorker?.terminate?.();
    state.vlmWorker?.terminate?.();
});

// Initialize on load (lazy — does NOT download any model until user triggers OCR or clicks Load Model)
window.addEventListener('load', async () => {
    state.currentModelId = els.modelSelect.value;
    els.modelDesc.textContent = MODEL_DESCS[state.currentModelId] || '';
    const usesLang = state.currentModelId === 'tesseract' || state.currentModelId === 'ppocrv5';
    els.languageContainer.classList.toggle('hidden', !usesLang);
    initLanguageSelect(state.currentModelId);
    window.BangUtils?.UIManager?.setupPasteImage?.((files) => {
        if (files[0] && !state.isProcessing && !state.isLoadingModel) {
            handleFile(files[0]);
        }
    });
    syncActionButtons();
    state.webgpuSupported = await checkWebGPU();
});
