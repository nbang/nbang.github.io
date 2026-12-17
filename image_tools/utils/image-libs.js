/**
 * Image Tools Shared Libraries Manager
 * Thin wrapper around /js/utils/common.js — loads CDN dependencies for image manipulation.
 */

const IMAGE_LIBS = {
    fabric:     'https://cdn.jsdelivr.net/npm/fabric@7.2.0/dist/index.min.js',
    cropperJs:  'https://cdn.jsdelivr.net/npm/cropperjs@1.6.2/dist/cropper.min.js',
    cropperCss: 'https://cdn.jsdelivr.net/npm/cropperjs@1.6.2/dist/cropper.min.css',
    jszip:      'https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js',
    pako:       'https://cdn.jsdelivr.net/npm/pako@2.1.0/dist/pako.min.js',
    upng:       'https://cdn.jsdelivr.net/npm/upng-js@2.1.0/UPNG.js',
    exifr:      'https://cdn.jsdelivr.net/npm/exifr@7.1.3/dist/full.umd.js',
    heic2any:   'https://cdn.jsdelivr.net/npm/heic2any@0.0.4/dist/heic2any.min.js',
};

const ImageGlobals = {
    loadScript:     (src)  => window.BangUtils.loadScript(src),
    loadStylesheet: (href) => window.BangUtils.loadStylesheet(href),

    loadFabric: async () => {
        try {
            await ImageGlobals.loadScript(IMAGE_LIBS.fabric);
            if (typeof window.fabric === 'undefined') {
                throw new Error('Fabric global unavailable after script load.');
            }
            return true;
        } catch (error) {
            console.error('Failed to load Fabric.js:', error);
            window.BangUtils?.UIManager?.showToast('Failed to load canvas library. Please check your internet connection.', 'error');
            return false;
        }
    },

    loadCropper: async () => {
        try {
            await Promise.all([
                ImageGlobals.loadScript(IMAGE_LIBS.cropperJs),
                ImageGlobals.loadStylesheet(IMAGE_LIBS.cropperCss).catch(() => {
                    console.warn('Cropper.js CSS failed to load.');
                }),
            ]);
            if (typeof Cropper !== 'undefined' && Cropper.default) {
                window.Cropper = Cropper.default;
            }
            return true;
        } catch (error) {
            console.error('Failed to load Cropper.js:', error);
            window.BangUtils?.UIManager?.showToast('Failed to load cropping library. Please check your internet connection.', 'error');
            return false;
        }
    },

    loadZipLib: async () => {
        try {
            await ImageGlobals.loadScript(IMAGE_LIBS.jszip);
            return true;
        } catch (error) {
            console.error('Failed to load JSZip:', error);
            window.BangUtils?.UIManager?.showToast('Failed to load ZIP library. Please check your internet connection.', 'error');
            return false;
        }
    },

    loadUpng: async () => {
        try {
            await ImageGlobals.loadScript(IMAGE_LIBS.pako);
            await ImageGlobals.loadScript(IMAGE_LIBS.upng);
            return typeof window.UPNG !== 'undefined';
        } catch (error) {
            console.error('Failed to load UPNG.js:', error);
            window.BangUtils?.UIManager?.showToast('Failed to load PNG compression library.', 'error');
            return false;
        }
    },

    loadExifr: async () => {
        try {
            await ImageGlobals.loadScript(IMAGE_LIBS.exifr);
            return typeof window.exifr !== 'undefined';
        } catch (error) {
            console.error('Failed to load exifr:', error);
            window.BangUtils?.UIManager?.showToast('Failed to load EXIF parser.', 'error');
            return false;
        }
    },

    loadHeic2Any: async () => {
        try {
            await ImageGlobals.loadScript(IMAGE_LIBS.heic2any);
            return typeof window.heic2any !== 'undefined';
        } catch (error) {
            console.error('Failed to load heic2any:', error);
            window.BangUtils?.UIManager?.showToast('Failed to load HEIC converter.', 'error');
            return false;
        }
    },

    formatBytes: (bytes, decimals = 2) => window.BangUtils.formatBytes(bytes, decimals),
};

window.ImageGlobals = ImageGlobals;
