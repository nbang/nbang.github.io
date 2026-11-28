/**
 * Image Tools Shared Libraries Manager
 * Thin wrapper around /js/utils/common.js — loads CDN dependencies for image manipulation.
 */

const IMAGE_LIBS = {
    fabric:     'https://cdn.jsdelivr.net/npm/fabric@7.2.0/dist/index.min.js',
    cropperJs:  'https://cdn.jsdelivr.net/npm/cropperjs@1.6.2/dist/cropper.min.js',
    cropperCss: 'https://cdn.jsdelivr.net/npm/cropperjs@1.6.2/dist/cropper.min.css',
};

const ImageGlobals = {
    loadScript:     (src)  => window.BangUtils.loadScript(src),
    loadStylesheet: (href) => window.BangUtils.loadStylesheet(href),

    loadFabric: async () => {
        try {
            await ImageGlobals.loadScript(IMAGE_LIBS.fabric);
            return true;
        } catch (error) {
            console.error('Failed to load Fabric.js:', error);
            window.BangUtils?.UIManager?.showToast('Failed to load canvas library. Please check your internet connection.', 'error');
            return false;
        }
    },

    loadCropper: async () => {
        try {
            await ImageGlobals.loadScript(IMAGE_LIBS.cropperJs);
            ImageGlobals.loadStylesheet(IMAGE_LIBS.cropperCss).catch(() => {
                console.warn('Cropper.js CSS failed to load.');
            });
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

    formatBytes: (bytes, decimals = 2) => window.BangUtils.formatBytes(bytes, decimals),
};

window.ImageGlobals = ImageGlobals;
