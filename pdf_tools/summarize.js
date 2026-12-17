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
    cancelBtn: document.getElementById('cancel-btn'),
    progressContainer: document.getElementById('progress-container'),
    progressBar: document.getElementById('progress-bar'),
    status: document.getElementById('status-text'),
    ocrHint: document.getElementById('ocr-hint'),
    result: document.getElementById('result-text'),
    copyBtn: document.getElementById('copy-btn'),
    downloadBtn: document.getElementById('download-btn'),
    clearCacheBtn: document.getElementById('clear-cache-btn'),
    clearCacheConfirm: document.getElementById('clear-cache-confirm'),
    confirmClearCacheBtn: document.getElementById('confirm-clear-cache-btn'),
    cancelClearCacheBtn: document.getElementById('cancel-clear-cache-btn'),
    webgpuBadge: document.getElementById('webgpu-badge'),
};

const state = {
    currentModelId: 'Xenova/distilbart-cnn-6-6',
    isProcessing: false,
    pdfText: '',
};

let webgpuPromise = null;
let worker = null;

// ── UI Helpers ────────────────────────────────────────────────────────────────

function setStatus(text, percent) {
    els.status.textContent = text;
    if (percent !== undefined) els.progressBar.style.width = `${percent}%`;
}

function setProcessingState(processing) {
    state.isProcessing = processing;
    els.summarizeBtn.disabled = processing;
    els.modelSelect.disabled = processing;
    els.lengthSelect.disabled = processing;
    els.removeFileBtn.disabled = processing;
    els.dropZone.classList.toggle('pointer-events-none', processing);
    els.dropZone.classList.toggle('opacity-60', processing);
    els.cancelBtn.classList.toggle('hidden', !processing);
    if (!processing) {
        els.progressBar.classList.remove('pulse');
    }
}

function resetUI() {
    els.dropZone.classList.remove('hidden');
    els.fileInfo.classList.add('hidden');
    els.fileInfo.classList.remove('flex');
    els.actionSection.classList.add('hidden');
    els.ocrHint.classList.add('hidden');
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

const shortName = f => f
    ? f.split('/').pop()
        .replace(/[_-]?(q4f16|q4|fp16|fp32|int8|quantized)(\.(onnx_data|onnx|bin))?$/i, '')
        .replace(/\.(onnx_data|onnx|bin)$/i, '')
    : '';

// ── Worker Management ─────────────────────────────────────────────────────────

function ensureWorker() {
    if (worker) return worker;

    worker = new Worker(new URL('./summarize.worker.js', import.meta.url), { type: 'module' });

    worker.addEventListener('message', (event) => {
        const msg = event.data || {};
        if (!state.isProcessing && msg.type !== 'status') return;

        if (msg.type === 'model_loading') {
            const label = msg.modelId?.split('/')[1] || msg.modelId || 'model';
            setStatus(`Loading model ${label}...`, 35);
            els.progressBar.classList.add('pulse');
        } else if (msg.type === 'model_progress') {
            const data = msg.data || {};
            const name = shortName(data.file);
            if (data.status === 'initiate') {
                setStatus(name ? `Preparing ${name}…` : 'Preparing…', 36);
            } else if (data.status === 'download') {
                setStatus(name ? `Downloading ${name}…` : 'Downloading…', 37);
            } else if (data.status === 'progress') {
                const pct = Math.min(58, 35 + ((data.progress || 0) * 0.23));
                setStatus(
                    name ? `Downloading ${name} (${Math.round(data.progress || 0)}%)` : `Downloading… (${Math.round(data.progress || 0)}%)`,
                    pct
                );
            } else if (data.status === 'done') {
                setStatus(name ? `Loaded ${name}` : 'Model loaded', 58);
            }
        } else if (msg.type === 'status') {
            setStatus(msg.text);
        } else if (msg.type === 'chunk_progress') {
            els.progressBar.classList.add('pulse');
            if (msg.stage === 'single') {
                setStatus('Generating summary...', 75);
            } else if (msg.stage === 'map') {
                const pct = 60 + Math.round((msg.current / Math.max(1, msg.total)) * 28);
                setStatus(`Summarizing chunk ${msg.current} of ${msg.total}...`, pct);
            } else if (msg.stage === 'reduce-pass') {
                setStatus(`Condensing summaries (pass ${msg.pass}: ${msg.current}/${msg.total})...`, 90);
            } else if (msg.stage === 'reduce') {
                setStatus('Synthesizing final summary...', 94);
            }
        } else if (msg.type === 'result') {
            els.result.value = msg.summary || '';
            setStatus('Done!', 100);
            setProcessingState(false);
            window.UIManager?.showToast('Summary generated!', 'success');
        } else if (msg.type === 'error') {
            console.error('Worker error:', msg.message);
            setStatus(`Error: ${msg.message}`);
            els.result.value = '';
            setProcessingState(false);
            window.UIManager?.showToast(`Summarization error: ${msg.message}`, 'error');
        }
    });

    worker.addEventListener('error', (err) => {
        console.error('Worker crashed:', err);
        setStatus(`Error: ${err.message || 'Worker encountered an unexpected error.'}`);
        setProcessingState(false);
        worker = null;
        window.UIManager?.showToast('Summarization worker failed.', 'error');
    });

    return worker;
}

function cancelSummarization() {
    if (!state.isProcessing) return;
    if (worker) {
        worker.terminate();
        worker = null;
    }
    setProcessingState(false);
    setStatus('Summarization cancelled.', state.pdfText ? 30 : 0);
    window.UIManager?.showToast('Summarization cancelled.', 'info');
}

// ── PDF text extraction ───────────────────────────────────────────────────────

async function extractTextFromPDF(file) {
    setStatus('Extracting text from PDF...', 10);
    els.progressContainer.classList.remove('hidden');
    els.ocrHint.classList.add('hidden');

    let pdf = null;
    try {
        const arrayBuffer = await file.arrayBuffer();
        const loadingTask = await window.PDFGlobals.getDocument({ data: arrayBuffer });
        pdf = await loadingTask.promise;

        const pageTexts = [];
        const numPages = pdf.numPages;

        for (let i = 1; i <= numPages; i++) {
            setStatus(`Extracting page ${i} of ${numPages}...`, 10 + Math.round((i / numPages) * 20));
            const page = await pdf.getPage(i);
            const textContent = await page.getTextContent();
            let pageStr = '';
            for (const item of textContent.items) {
                pageStr += item.str + (item.hasEOL ? '\n' : ' ');
            }
            pageTexts.push(pageStr.trim());
            page.cleanup();
        }

        state.pdfText = pageTexts
            .filter(Boolean)
            .join('\n\n')
            .replace(/[ \t]+/g, ' ')
            .replace(/ *\n */g, '\n')
            .replace(/\n{3,}/g, '\n\n')
            .trim();

        setStatus(`Ready to summarize (${numPages} pages, ~${Math.round(state.pdfText.length / 4)} tokens)`, 30);

        if (state.pdfText.length === 0) {
            window.UIManager?.showToast('No text found in PDF. It might be a scanned image.', 'warning');
            els.status.textContent = 'Scanned PDF detected (no selectable text found).';
            els.ocrHint.classList.remove('hidden');
            els.actionSection.classList.add('hidden');
        } else {
            els.actionSection.classList.remove('hidden');
        }
    } catch (error) {
        console.error(error);
        state.pdfText = '';
        els.actionSection.classList.add('hidden');
        const msg = window.PDFGlobals.formatPdfError(error, file.name);
        els.status.textContent = msg;
        window.UIManager?.showToast(msg, 'error');
    } finally {
        if (pdf) await pdf.destroy().catch(() => {});
    }
}

// ── Summarization ─────────────────────────────────────────────────────────────

async function runSummarization() {
    if (!state.pdfText || state.isProcessing) return;

    setProcessingState(true);
    els.result.value = '';
    els.progressContainer.classList.remove('hidden');
    els.progressBar.classList.add('pulse');
    setStatus('Initializing worker...', 32);

    try {
        const hasWebGPU = webgpuPromise ? await webgpuPromise : await checkWebGPU();
        const activeWorker = ensureWorker();
        activeWorker.postMessage({
            type: 'summarize',
            payload: {
                text: state.pdfText,
                modelId: state.currentModelId,
                lengthSetting: els.lengthSelect.value,
                hasWebGPU,
            },
        });
    } catch (error) {
        console.error(error);
        setStatus(`Error: ${error.message}`);
        setProcessingState(false);
        window.UIManager?.showToast(error.message, 'error');
    }
}

// ── File handling ─────────────────────────────────────────────────────────────

async function handleFile(file) {
    if (!file || state.isProcessing) return;
    if (file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) {
        window.UIManager?.showToast('Please upload a PDF file.', 'error');
        return;
    }

    state.pdfText = '';
    els.dropZone.classList.add('hidden');
    els.fileInfo.classList.remove('hidden');
    els.fileInfo.classList.add('flex');
    els.uploadedFilename.textContent = file.name;
    els.uploadedFilesize.textContent = window.PDFGlobals.formatBytes(file.size);
    els.result.value = '';

    await extractTextFromPDF(file);
}

// Event Listeners
els.modelSelect.addEventListener('change', (e) => {
    if (state.isProcessing) return;
    state.currentModelId = e.target.value;
    if (worker) {
        worker.postMessage({ type: 'dispose' });
    }
    setStatus(`Model switched to ${e.target.options[e.target.selectedIndex].text.split('—')[0].trim()}`);
});

els.summarizeBtn.addEventListener('click', runSummarization);
els.cancelBtn.addEventListener('click', cancelSummarization);

// Setup drop zone via shared BangUtils.UIManager (handles dragleave flicker properly)
window.BangUtils.UIManager.setupDropZone('drop-zone', 'file-input', (files) => {
    if (!state.isProcessing && files?.length) {
        handleFile(files[0]);
    }
}, 'teal');

els.removeFileBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    if (state.isProcessing) return;
    els.fileInput.value = '';
    state.pdfText = '';
    resetUI();
});

let copyTimer = null;
const copyIconHTML = '<i class="fa-regular fa-copy text-lg"></i>';
els.copyBtn.addEventListener('click', async () => {
    if (!els.result.value) return;
    try {
        await navigator.clipboard.writeText(els.result.value);
        els.copyBtn.innerHTML = '<i class="fa-solid fa-check text-green-500 text-lg"></i>';
        window.UIManager?.showToast('Summary copied to clipboard!', 'success');
        clearTimeout(copyTimer);
        copyTimer = setTimeout(() => { els.copyBtn.innerHTML = copyIconHTML; }, 2000);
    } catch (err) {
        console.error('Clipboard copy failed:', err);
        window.UIManager?.showToast('Could not copy to clipboard.', 'error');
    }
});

els.downloadBtn.addEventListener('click', () => {
    if (!els.result.value) return;
    window.BangUtils.downloadBlob(els.result.value, 'summary.txt', 'text/plain;charset=utf-8');
});

// Inline two-click confirmation for clearing shared model cache
els.clearCacheBtn.addEventListener('click', () => {
    els.clearCacheConfirm.classList.remove('hidden');
    els.clearCacheConfirm.classList.add('flex');
});

els.cancelClearCacheBtn.addEventListener('click', () => {
    els.clearCacheConfirm.classList.add('hidden');
    els.clearCacheConfirm.classList.remove('flex');
});

els.confirmClearCacheBtn.addEventListener('click', async () => {
    els.clearCacheConfirm.classList.add('hidden');
    els.clearCacheConfirm.classList.remove('flex');
    try {
        const keys = await caches.keys();
        const modelKeys = keys.filter(k =>
            k.includes('transformers') || k.includes('models') || k.includes('huggingface')
        );
        await Promise.all(modelKeys.map(k => caches.delete(k)));
        indexedDB.deleteDatabase('TransformersChunkedCache');
        window.UIManager?.showToast('All cached AI models cleared. Reloading...', 'success');
        setTimeout(() => location.reload(), 900);
    } catch (e) {
        window.UIManager?.showToast('Error clearing cache: ' + e.message, 'error');
    }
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
    } catch (error) {
        console.error('Initialization error:', error);
        els.status.textContent = 'Error initializing libraries.';
    }
});
