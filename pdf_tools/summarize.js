
import { pipeline, env, LogLevel } from 'https://cdn.jsdelivr.net/npm/@huggingface/transformers@4';

// Configuration
env.allowLocalModels = false;
env.useBrowserCache = true;
env.logLevel = LogLevel.WARNING;

// Element Refs
const els = {
    modelSelect: document.getElementById('model-select'),
    lengthSelect: document.getElementById('length-select'),
    fileInput: document.getElementById('file-input'),
    dropZone: document.getElementById('drop-zone'),
    uploadContent: document.querySelector('.upload-content'),
    fileInfo: document.getElementById('file-info'),
    uploadedFilename: document.getElementById('uploaded-filename'),
    uploadedFilesize: document.getElementById('uploaded-filesize'),
    removeFileBtn: document.getElementById('remove-file-btn'),
    actionSection: document.getElementById('action-section'),
    summarizeBtn: document.getElementById('summarize-btn'),
    progressContainer: document.getElementById('progress-container'),
    progressBar: document.getElementById('progress-bar'),
    status: document.getElementById('status-text'),
    result: document.getElementById('result-text'),
    copyBtn: document.getElementById('copy-btn'),
    downloadBtn: document.getElementById('download-btn'),
    clearCacheBtn: document.getElementById('clear-cache-btn'),
    webgpuBadge: document.getElementById('webgpu-badge'),
};

// Models
const MODEL_CONFIGS = {
    'Xenova/distilbart-cnn-6-6':                       { task: 'summarization',   dtype: 'q8',    device: 'wasm'   },
    'onnx-community/LFM2.5-350M-ONNX':                 { task: 'text-generation', dtype: 'q4',    device: 'webgpu' },
    'HuggingFaceTB/SmolLM2-360M-Instruct':             { task: 'text-generation', dtype: 'q4f16', device: 'webgpu' },
    'onnx-community/Falcon-H1-Tiny-90M-Instruct-ONNX': { task: 'text-generation', dtype: 'q4f16', device: 'webgpu' },
    'onnx-community/Bonsai-1.7B-ONNX':                 { task: 'text-generation', dtype: 'q1',    device: 'webgpu' },
    'Xenova/LaMini-Flan-T5-248M':                      { task: 'text2text-generation', dtype: 'q8',    device: 'wasm'   },
};

const DEFAULT_MODEL_CONFIG = { task: 'summarization', dtype: 'q8', device: 'wasm' };

// Summary length presets (new tokens generated per summary)
const LENGTH_PRESETS = {
    short:  { max: 100, min: 20 },
    medium: { max: 200, min: 50 },
    long:   { max: 500, min: 150 },
};

let state = {
    currentModelId: 'Xenova/distilbart-cnn-6-6', // Default matches select
    summarizer: null,
    isProcessing: false,
    pdfText: '',
};
let webgpuPromise = null;

// ── UI Helpers ────────────────────────────────────────────────────────────────

function setStatus(text, percent) {
    els.status.textContent = text;
    if (percent !== undefined) els.progressBar.style.width = `${percent}%`;
}

function resetUI() {
    els.uploadContent.classList.remove('hidden');
    els.fileInfo.classList.add('hidden');
    els.fileInfo.classList.remove('flex');
    els.actionSection.classList.add('hidden');
    els.result.value = '';
    els.progressContainer.classList.add('hidden');
    els.progressBar.style.width = '0%';
    els.status.textContent = 'Ready to summarize';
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

// ── Model loading ─────────────────────────────────────────────────────────────

const shortName = f => f
    ? f.split('/').pop()
        .replace(/[_-]?(q4f16|q4|fp16|fp32|int8|quantized)(\.(onnx_data|onnx|bin))?$/i, '')
        .replace(/\.(onnx_data|onnx|bin)$/i, '')
    : '';

async function initModel() {
    if (state.summarizer && state.summarizer.modelName === state.currentModelId) return state.summarizer;

    if (state.summarizer?.dispose) {
        try { await state.summarizer.dispose(); } catch { /* ignore */ }
    }
    state.summarizer = null;

    const cfg = MODEL_CONFIGS[state.currentModelId] || DEFAULT_MODEL_CONFIG;
    const hasWebGPU = webgpuPromise ? await webgpuPromise : await checkWebGPU();
    const device = cfg.device === 'webgpu' && hasWebGPU ? 'webgpu' : 'wasm';

    setStatus(`Loading model ${state.currentModelId.split('/')[1]}...`, 35);
    els.progressBar.classList.add('pulse');

    const progressCallback = (data) => {
        const name = shortName(data.file);
        if (data.status === 'initiate') {
            setStatus(name ? `Preparing ${name}…` : 'Preparing…', 36);
        } else if (data.status === 'download') {
            setStatus(name ? `Downloading ${name}…` : 'Downloading…', 37);
        } else if (data.status === 'progress') {
            const pct = Math.min(90, 35 + ((data.progress || 0) * 0.55));
            setStatus(name ? `Downloading ${name} (${Math.round(data.progress || 0)}%)` : `Downloading… (${Math.round(data.progress || 0)}%)`, pct);
        } else if (data.status === 'done') {
            setStatus(name ? `Loaded ${name}` : 'Loaded', 90);
        }
    };

    try {
        state.summarizer = await pipeline(cfg.task, state.currentModelId, {
            device,
            dtype: cfg.dtype,
            progress_callback: progressCallback,
        });
    } catch (err) {
        if (device === 'webgpu') {
            console.warn('WebGPU pipeline failed, falling back to WASM:', err);
            state.summarizer = await pipeline(cfg.task, state.currentModelId, {
                device: 'wasm',
                dtype: cfg.dtype,
                progress_callback: progressCallback,
            });
        } else {
            throw err;
        }
    }
    state.summarizer.modelName = state.currentModelId;

    els.progressBar.classList.remove('pulse');
    return state.summarizer;
}

// ── PDF text extraction ───────────────────────────────────────────────────────

async function extractTextFromPDF(file) {
    setStatus('Extracting text from PDF...', 10);
    els.progressContainer.classList.remove('hidden');

    if (!window.pdfjsLib && !(await window.PDFGlobals.loadPdfJsLib())) {
        els.status.textContent = 'Error: PDF extraction library failed to load.';
        return;
    }

    let pdf = null;
    try {
        const arrayBuffer = await file.arrayBuffer();
        pdf = await window.pdfjsLib.getDocument({ data: arrayBuffer }).promise;

        let fullText = '';
        const numPages = pdf.numPages;

        for (let i = 1; i <= numPages; i++) {
            setStatus(`Extracting page ${i} of ${numPages}...`, 10 + Math.round((i / numPages) * 20));
            const page = await pdf.getPage(i);
            const textContent = await page.getTextContent();
            fullText += textContent.items.map(item => item.str).join(' ') + ' ';
            page.cleanup();
        }

        state.pdfText = fullText.replace(/\s+/g, ' ').trim();
        console.log(`Extracted ${state.pdfText.length} chars`);
        setStatus(`Ready to summarize (${numPages} pages, ~${Math.round(state.pdfText.length / 4)} tokens)`, 30);

        if (state.pdfText.length === 0) {
            window.BangUtils?.UIManager?.showToast('No text found in PDF. It might be a scanned image.', 'warning');
            els.status.textContent = 'Error: Scanned PDF detected (no text). Use OCR tool instead.';
            els.actionSection.classList.add('hidden');
        }
    } catch (error) {
        console.error(error);
        state.pdfText = '';
        els.status.textContent = window.PDFGlobals.formatPdfError(error);
    } finally {
        if (pdf) await pdf.destroy().catch(() => {});
    }
}

// ── Summarization ─────────────────────────────────────────────────────────────

async function summarizeChat(text, lengthSetting, maxNewTokens) {
    const messages = [
        { role: 'system', content: 'You are a helpful assistant that summarizes text concisely.' },
        { role: 'user', content: `Summarize the following text in a ${lengthSetting} paragraph:\n\n${text}` },
    ];
    const output = await state.summarizer(messages, {
        max_new_tokens: maxNewTokens,
        do_sample: false,
        repetition_penalty: 1.15,
    });
    const gen = output[0]?.generated_text;
    return Array.isArray(gen) ? (gen.at(-1)?.content || '') : String(gen || '');
}

async function summarizeSeq2Seq(text, maxNewTokens, minNewTokens, task) {
    const inputText = task === 'text2text-generation' ? `Summarize: ${text}` : text;
    const approxTokens = Math.max(10, Math.floor(text.length / 4));
    const safeMin = Math.min(minNewTokens, Math.max(5, Math.floor(approxTokens * 0.4)));
    const output = await state.summarizer(inputText, {
        max_new_tokens: maxNewTokens,
        min_new_tokens: safeMin,
        truncation: true,
        repetition_penalty: 1.15,
    });
    return output[0]?.summary_text ?? output[0]?.generated_text ?? '';
}

async function runSummarization() {
    if (!state.pdfText || state.isProcessing) return;
    state.isProcessing = true;
    els.summarizeBtn.disabled = true;
    els.modelSelect.disabled = true;
    els.result.value = '';

    const lengthSetting = els.lengthSelect.value;
    const { max: maxNewTokens, min: minNewTokens } = LENGTH_PRESETS[lengthSetting] || LENGTH_PRESETS.medium;

    const cfg = MODEL_CONFIGS[state.currentModelId] || DEFAULT_MODEL_CONFIG;
    const isChatModel = cfg.task === 'text-generation';

    try {
        await initModel();

        setStatus('Generating summary...', 90);
        els.progressBar.classList.add('pulse');

        const MAX_CHARS = isChatModel ? 12000 : 3500;
        const truncated = state.pdfText.length > MAX_CHARS;
        const textToProcess = truncated ? state.pdfText.substring(0, MAX_CHARS) : state.pdfText;

        let summary = isChatModel
            ? await summarizeChat(textToProcess, lengthSetting, maxNewTokens)
            : await summarizeSeq2Seq(textToProcess, maxNewTokens, minNewTokens, cfg.task);

        if (truncated) {
            summary += `\n\n(Note: The document was too long, so this summary is based on the first ~${Math.round(MAX_CHARS / 4)} tokens.)`;
        }

        els.result.value = summary;
        setStatus('Done!', 100);
    } catch (error) {
        console.error(error);
        els.status.textContent = 'Error: ' + error.message;
        els.result.value = 'An error occurred during summarization. Please check console.';
    } finally {
        state.isProcessing = false;
        els.summarizeBtn.disabled = false;
        els.modelSelect.disabled = false;
        els.progressBar.classList.remove('pulse');
    }
}

// ── File handling ─────────────────────────────────────────────────────────────

async function handleFile(file) {
    if (!file) return;
    if (file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) {
        window.BangUtils?.UIManager?.showToast('Please upload a PDF file.', 'error');
        return;
    }

    state.pdfText = '';
    els.uploadContent.classList.add('hidden');
    els.fileInfo.classList.remove('hidden');
    els.fileInfo.classList.add('flex');
    els.uploadedFilename.textContent = file.name;
    els.uploadedFilesize.textContent = window.PDFGlobals.formatBytes(file.size);

    els.actionSection.classList.remove('hidden');
    els.result.value = '';

    await extractTextFromPDF(file);
}

// Event Listeners
els.modelSelect.addEventListener('change', async (e) => {
    if (state.isProcessing) return;
    state.currentModelId = e.target.value;
    if (state.summarizer?.dispose) {
        try { await state.summarizer.dispose(); } catch { /* ignore */ }
    }
    state.summarizer = null;
    setStatus(`Model switched to ${e.target.options[e.target.selectedIndex].text.split('(')[0]}`);
});

els.summarizeBtn.addEventListener('click', runSummarization);

// Drag & Drop / File Input
els.dropZone.addEventListener('click', (e) => {
    if (!e.target.closest('button')) els.fileInput.click();
});

els.dropZone.addEventListener('dragover', (e) => {
    e.preventDefault();
    els.dropZone.querySelector('.upload-area')?.classList.add('border-red-500', 'bg-red-50');
});

els.dropZone.addEventListener('dragleave', () => {
    els.dropZone.querySelector('.upload-area')?.classList.remove('border-red-500', 'bg-red-50');
});

els.dropZone.addEventListener('drop', (e) => {
    e.preventDefault();
    els.dropZone.querySelector('.upload-area')?.classList.remove('border-red-500', 'bg-red-50');
    handleFile(e.dataTransfer.files[0]);
});

els.fileInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    els.fileInput.value = '';
    handleFile(file);
});

els.removeFileBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    els.fileInput.value = '';
    state.pdfText = '';
    resetUI();
});

let copyTimer = null;
const copyIconHTML = '<i class="fa-regular fa-copy"></i>';
els.copyBtn.addEventListener('click', async () => {
    if (!els.result.value) return;
    try {
        await navigator.clipboard.writeText(els.result.value);
        els.copyBtn.innerHTML = '<i class="fa-solid fa-check text-green-500 text-lg"></i>';
        clearTimeout(copyTimer);
        copyTimer = setTimeout(() => { els.copyBtn.innerHTML = copyIconHTML; }, 2000);
    } catch (err) {
        console.error('Clipboard copy failed:', err);
    }
});

els.downloadBtn.addEventListener('click', () => {
    if (!els.result.value) return;
    window.BangUtils.downloadBlob(els.result.value, 'summary.txt', 'text/plain;charset=utf-8');
});

els.clearCacheBtn.addEventListener('click', async () => {
    if (!confirm('Clear AI model cache? You will need to download models again.')) return;
    try {
        const keys = await caches.keys();
        const modelKeys = keys.filter(k =>
            k.includes('transformers') || k.includes('models') || k.includes('huggingface')
        );
        await Promise.all(modelKeys.map(k => caches.delete(k)));
        indexedDB.deleteDatabase('TransformersChunkedCache');
        alert('Model cache cleared. Reloading...');
        location.reload();
    } catch (e) { alert('Error clearing cache: ' + e.message); }
});

// Wait for Service Worker to control the page before loading models,
// so the first download is also cached.
async function waitForServiceWorker() {
    if (!('serviceWorker' in navigator)) return;
    try {
        await navigator.serviceWorker.register('/sw.js');
        if (!navigator.serviceWorker.controller) {
            await Promise.race([
                new Promise(r => navigator.serviceWorker.addEventListener('controllerchange', r, { once: true })),
                new Promise(r => setTimeout(r, 3000)),
            ]);
        }
    } catch (e) {
        console.warn('Service Worker registration failed:', e);
    }
}

// Initialize on load
window.addEventListener('load', async () => {
    try {
        state.currentModelId = els.modelSelect.value;
        webgpuPromise = checkWebGPU();
        await waitForServiceWorker();
        await window.PDFGlobals.loadPdfJsLib();
        console.log('Summarizer Initialized');
    } catch (error) {
        console.error('Initialization error:', error);
        els.status.textContent = 'Error initializing libraries.';
    }
});
