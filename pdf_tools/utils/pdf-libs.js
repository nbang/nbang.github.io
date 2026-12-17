/**
 * PDF Tools Shared Libraries Manager
 * Thin wrapper around /js/utils/common.js — loads CDN dependencies for PDF manipulation.
 */

const PDF_LIBS = {
    pdfLib:           'https://cdn.jsdelivr.net/npm/@cantoo/pdf-lib@2.11.1/dist/pdf-lib.min.js',
    jszip:            'https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js',
    pdfjsMain:        'https://cdn.jsdelivr.net/npm/pdfjs-dist@5.5.207/build/pdf.min.mjs',
    pdfjsWorker:      'https://cdn.jsdelivr.net/npm/pdfjs-dist@5.5.207/build/pdf.worker.min.mjs',
    pdfjsCmapUrl:     'https://cdn.jsdelivr.net/npm/pdfjs-dist@5.5.207/cmaps/',
    pdfjsStdFontsUrl: 'https://cdn.jsdelivr.net/npm/pdfjs-dist@5.5.207/standard_fonts/',
};

let _pdfjsPromise = null;

const PDFGlobals = {
    // Delegates to shared loader in common.js
    loadScript: (src) => window.BangUtils.loadScript(src),

    loadStandardLib: async () => {
        try {
            await PDFGlobals.loadScript(PDF_LIBS.pdfLib);
            return true;
        } catch (error) {
            console.error('Failed to load PDF libraries:', error);
            window.BangUtils?.UIManager?.showToast('Failed to load necessary libraries. Please check your internet connection.', 'error');
            return false;
        }
    },

    loadZipLib: async () => {
        try {
            await PDFGlobals.loadScript(PDF_LIBS.jszip);
            return true;
        } catch (error) {
            console.error('Failed to load JSZip:', error);
            window.BangUtils?.UIManager?.showToast('Failed to load ZIP library. Please check your internet connection.', 'error');
            return false;
        }
    },

    // Load PDF.js v5.x as ES module
    loadPdfJsLib: async () => {
        if (window.pdfjsLib) return true;
        if (_pdfjsPromise) return _pdfjsPromise;
        _pdfjsPromise = (async () => {
            try {
                const pdfjs = await import(PDF_LIBS.pdfjsMain);
                window.pdfjsLib = pdfjs;
                pdfjs.GlobalWorkerOptions.workerSrc = PDF_LIBS.pdfjsWorker;
                return true;
            } catch (error) {
                _pdfjsPromise = null;
                console.error('Failed to load PDF.js:', error);
                window.BangUtils?.UIManager?.showToast('Failed to load PDF extraction libraries.', 'error');
                return false;
            }
        })();
        return _pdfjsPromise;
    },

    // Convenience wrapper that ensures pdf.js is loaded and configures CMap + standard font URLs
    getDocument: async (src) => {
        const loaded = await PDFGlobals.loadPdfJsLib();
        if (!loaded || !window.pdfjsLib) {
            throw new Error('PDF.js failed to load.');
        }
        let params;
        if (typeof src === 'string') {
            params = { url: src };
        } else if (src instanceof ArrayBuffer || ArrayBuffer.isView(src)) {
            params = { data: src };
        } else {
            params = { ...src };
        }
        return window.pdfjsLib.getDocument({
            cMapUrl: PDF_LIBS.pdfjsCmapUrl,
            cMapPacked: true,
            standardFontDataUrl: PDF_LIBS.pdfjsStdFontsUrl,
            ...params,
        });
    },

    formatBytes: (bytes, decimals = 2) => window.BangUtils.formatBytes(bytes, decimals),

    formatPdfError: (error, filename = '') => {
        const prefix = filename ? `${filename}: ` : '';
        const msg = error?.message || String(error || 'Unknown error');
        if (/encrypt|password|decrypt/i.test(msg)) {
            return `${prefix}This PDF is password-protected. Please unlock it first using Unlock PDF.`;
        }
        return `${prefix}${msg}`;
    },

    getVisibleBox: (page) => {
        const box = typeof page.getCropBox === 'function' ? page.getCropBox() : page.getMediaBox();
        const rawRot = typeof page.getRotation === 'function' ? page.getRotation().angle : 0;
        const rotation = ((rawRot % 360) + 360) % 360;
        return { x: box.x || 0, y: box.y || 0, width: box.width, height: box.height, rotation };
    },
};

window.PDFGlobals = PDFGlobals;
