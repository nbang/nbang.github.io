/**
 * Shared utilities for all Bang's Tools pages.
 * Consolidates duplicated helpers from pdf-libs.js and image-libs.js.
 */

(function () {
// ─── Script / Stylesheet loader ──────────────────────────────────────────────

const _scriptPromises = new Map();
const _stylePromises = new Map();

function loadScript(src, type = 'text/javascript') {
    if (_scriptPromises.has(src)) {
        return _scriptPromises.get(src);
    }
    if (Array.from(document.scripts).some(s => s.getAttribute('src') === src)) {
        return Promise.resolve();
    }
    const promise = new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.src = src;
        if (type !== 'text/javascript') {
            script.type = type;
        }
        script.onload = () => resolve();
        script.onerror = () => {
            script.remove();
            _scriptPromises.delete(src);
            reject(new Error(`Failed to load script: ${src}`));
        };
        document.head.appendChild(script);
    });
    _scriptPromises.set(src, promise);
    return promise;
}

function loadStylesheet(href) {
    if (_stylePromises.has(href)) {
        return _stylePromises.get(href);
    }
    if (Array.from(document.querySelectorAll('link[rel="stylesheet"]')).some(l => l.getAttribute('href') === href)) {
        return Promise.resolve();
    }
    const promise = new Promise((resolve, reject) => {
        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = href;
        link.onload = () => resolve();
        link.onerror = () => {
            link.remove();
            _stylePromises.delete(href);
            reject(new Error(`Failed to load stylesheet: ${href}`));
        };
        document.head.appendChild(link);
    });
    _stylePromises.set(href, promise);
    return promise;
}

// ─── Formatting & Security helpers ────────────────────────────────────────────

function formatBytes(bytes, decimals = 2) {
    const num = Number(bytes);
    if (!Number.isFinite(num) || num <= 0) return '0 Bytes';
    const k = 1024;
    const dm = decimals < 0 ? 0 : decimals;
    const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
    const i = Math.min(Math.max(0, Math.floor(Math.log(num) / Math.log(k))), sizes.length - 1);
    return `${parseFloat((num / Math.pow(k, i)).toFixed(dm))} ${sizes[i]}`;
}

function escapeHtml(str) {
    return String(str ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function isSafeUrl(value) {
    const cleaned = Array.from(String(value ?? ''))
        .filter(ch => {
            const code = ch.charCodeAt(0);
            return code > 0x20 && code !== 0x7F;
        })
        .join('');
    if (/^(javascript|vbscript):/i.test(cleaned)) return false;
    if (/^data:image\/svg\+xml/i.test(cleaned)) return false;
    if (/^data:/i.test(cleaned) && !/^data:image\/(png|jpeg|jpg|gif|webp|avif);/i.test(cleaned)) return false;
    return true;
}

function isSafeSvgAttr(name, value) {
    const attrName = String(name ?? '').trim().toLowerCase();
    if (!attrName) return false;
    if (attrName.startsWith('on') || attrName === 'srcdoc') return false;
    const valStr = String(value ?? '');
    const urlAttrs = new Set(['href', 'xlink:href', 'src', 'action', 'formaction', 'poster', 'background']);
    if (urlAttrs.has(attrName) && !isSafeUrl(valStr)) return false;
    const cssRefAttrs = new Set(['filter', 'clip-path', 'mask', 'marker-start', 'marker-mid', 'marker-end', 'fill', 'stroke', 'style']);
    if (cssRefAttrs.has(attrName)) {
        const urlMatches = valStr.matchAll(/url\(\s*['"]?([^)'"]+)['"]?\s*\)/gi);
        for (const m of urlMatches) {
            const ref = (m[1] || '').trim();
            if (ref && !ref.startsWith('#')) return false;
        }
        if (/expression\s*\(/i.test(valStr)) return false;
    }
    return true;
}

function stripInvalidXmlChars(str) {
    let out = '';
    const s = String(str ?? '');
    for (let i = 0; i < s.length; i++) {
        const code = s.charCodeAt(i);
        if (code >= 0xD800 && code <= 0xDBFF) {
            const next = i + 1 < s.length ? s.charCodeAt(i + 1) : 0;
            if (next >= 0xDC00 && next <= 0xDFFF) {
                out += s[i] + s[i + 1];
                i++;
            }
            continue;
        }
        if (code >= 0xDC00 && code <= 0xDFFF) continue;
        if (code === 0x09 || code === 0x0A || code === 0x0D || (code >= 0x20 && code <= 0xFFFD)) {
            out += s[i];
        }
    }
    return out;
}

function stripDangerousAttrs(el) {
    for (const attr of Array.from(el.attributes)) {
        if (!isSafeSvgAttr(attr.name, attr.value)) {
            el.removeAttribute(attr.name);
        }
    }
}

function sanitizeHtml(html, options = {}) {
    const allowStyle = options.allowStyle === true;
    const doc = new DOMParser().parseFromString(String(html ?? ''), 'text/html');
    const blockedTags = ['script', 'iframe', 'object', 'embed', 'applet', 'base', 'meta', 'link'];
    if (!allowStyle) blockedTags.push('style');

    const sanitizeStyleEl = styleEl => {
        styleEl.textContent = styleEl.textContent
            .replace(/@import\b[^;]*(;|$)/gi, '')
            .replace(/expression\s*\(/gi, 'blocked(')
            .replace(/url\s*\([^)]*\)/gi, 'none');
        stripDangerousAttrs(styleEl);
    };

    const headStyles = [];
    if (allowStyle) {
        doc.head.querySelectorAll('style').forEach(styleEl => {
            sanitizeStyleEl(styleEl);
            headStyles.push(styleEl.outerHTML);
        });
    }

    doc.body.querySelectorAll(blockedTags.join(',')).forEach(el => el.remove());
    doc.body.querySelectorAll('*').forEach(el => {
        if (allowStyle && el.tagName.toLowerCase() === 'style') {
            sanitizeStyleEl(el);
        } else {
            stripDangerousAttrs(el);
        }
    });

    return headStyles.join('') + doc.body.innerHTML;
}

function sanitizeSvg(svgEl) {
    if (!svgEl || typeof svgEl.querySelectorAll !== 'function') return svgEl;
    svgEl.querySelectorAll('script, iframe, object, embed, applet, link, meta, base, foreignObject, use, animate, set, animateTransform, animateMotion, feImage, style').forEach(el => el.remove());
    [svgEl, ...svgEl.querySelectorAll('*')].forEach(stripDangerousAttrs);
    return svgEl;
}

function downloadBlob(data, filename, mimeType = 'application/octet-stream') {
    const blob = data instanceof Blob ? data : new Blob([data], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 30000);
}

// ─── UI Manager ───────────────────────────────────────────────────────────────

const UIManager = {
    // Wires up click-to-browse, drag-and-drop, and file input change on a drop zone.
    // accentColor: Tailwind color name (e.g. 'red', 'pink') — controls drag-over highlight.
    setupDropZone(dropZoneId, fileInputId, onFileSelect, accentColor = 'indigo') {
        const dropZone = document.getElementById(dropZoneId);
        const fileInput = document.getElementById(fileInputId);
        if (!dropZone || !fileInput) return;

        dropZone.addEventListener('click', e => {
            if (e.target === fileInput) return;
            if (e.target.tagName !== 'BUTTON' && !e.target.closest('button')) {
                fileInput.click();
            }
        });

        const button = dropZone.querySelector('button');
        if (button) {
            button.addEventListener('click', e => {
                e.stopPropagation();
                fileInput.click();
            });
        }

        dropZone.addEventListener('dragover', e => {
            e.preventDefault();
            dropZone.classList.add(`border-${accentColor}-500`, `bg-${accentColor}-50/50`);
        });

        dropZone.addEventListener('dragleave', e => {
            if (e.relatedTarget && dropZone.contains(e.relatedTarget)) return;
            dropZone.classList.remove(`border-${accentColor}-500`, `bg-${accentColor}-50/50`);
        });

        dropZone.addEventListener('drop', e => {
            e.preventDefault();
            dropZone.classList.remove(`border-${accentColor}-500`, `bg-${accentColor}-50/50`);
            if (e.dataTransfer.files.length) onFileSelect(e.dataTransfer.files);
        });

        fileInput.addEventListener('change', () => {
            if (fileInput.files.length) {
                const files = Array.from(fileInput.files);
                fileInput.value = '';
                onFileSelect(files);
            }
        });
    },

    // Full-screen loading spinner. Re-uses the same element on repeat calls.
    showLoading(message = 'Processing...', accentColor = 'indigo') {
        if (!this._previousFocus && document.activeElement instanceof HTMLElement) {
            this._previousFocus = document.activeElement;
        }
        let loader = document.getElementById('tool-loader');
        if (!loader) {
            loader = document.createElement('div');
            loader.id = 'tool-loader';
            loader.setAttribute('role', 'dialog');
            loader.setAttribute('aria-modal', 'true');
            loader.setAttribute('aria-busy', 'true');
            loader.setAttribute('aria-labelledby', 'tool-loader-text');
            loader.tabIndex = -1;
            loader.className = 'fixed inset-0 z-50 bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm flex flex-col items-center justify-center';
            loader.innerHTML = `
                <div class="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-${accentColor}-600 mb-4"></div>
                <p class="text-xl font-semibold text-gray-700 dark:text-gray-200" id="tool-loader-text"></p>
            `;
            document.body.appendChild(loader);
        } else {
            loader.setAttribute('aria-busy', 'true');
            loader.classList.remove('hidden');
        }
        document.getElementById('tool-loader-text').textContent = message;
        document.querySelectorAll('main, nav').forEach(el => {
            if (!el.contains(loader)) el.setAttribute('inert', '');
        });
        loader.focus({ preventScroll: true });
    },

    hideLoading() {
        const loader = document.getElementById('tool-loader');
        if (loader) {
            loader.setAttribute('aria-busy', 'false');
            loader.classList.add('hidden');
        }
        document.querySelectorAll('main[inert], nav[inert]').forEach(el => el.removeAttribute('inert'));
        if (this._previousFocus && typeof this._previousFocus.focus === 'function') {
            this._previousFocus.focus({ preventScroll: true });
        }
        this._previousFocus = null;
    },

    // Toast notification (success | error | info | warning)
    showToast(message, type = 'info') {
        const colors = {
            success: 'bg-green-600',
            error:   'bg-red-600',
            warning: 'bg-amber-500',
            info:    'bg-blue-600',
        };
        let container = document.getElementById('bang-toast-container');
        if (!container) {
            container = document.createElement('div');
            container.id = 'bang-toast-container';
            container.setAttribute('aria-live', 'polite');
            container.setAttribute('role', 'status');
            container.className = 'fixed bottom-5 left-1/2 -translate-x-1/2 z-50 flex flex-col items-center gap-2 pointer-events-none max-w-[92vw]';
            document.body.appendChild(container);
        }
        const toast = document.createElement('div');
        if (type === 'error') {
            toast.setAttribute('role', 'alert');
        }
        toast.className = `${colors[type] ?? colors.info} text-white px-6 py-3 rounded-full shadow-lg pointer-events-auto transition-all duration-300 translate-y-4 opacity-0 text-sm font-medium text-center`;
        toast.textContent = message;
        container.appendChild(toast);

        requestAnimationFrame(() => toast.classList.remove('translate-y-4', 'opacity-0'));
        setTimeout(() => {
            toast.classList.add('translate-y-4', 'opacity-0');
            setTimeout(() => toast.remove(), 300);
        }, 3500);
    },

    // Global Ctrl+V / Cmd+V image paste listener
    setupPasteImage(onFiles) {
        if (typeof onFiles !== 'function') return;
        document.addEventListener('paste', e => {
            const target = e.target;
            if (target instanceof HTMLElement && (
                target.tagName === 'INPUT' ||
                target.tagName === 'TEXTAREA' ||
                target.isContentEditable
            )) {
                return;
            }
            const items = e.clipboardData?.items;
            if (!items) return;
            const files = [];
            for (const item of items) {
                if (item.kind === 'file' && item.type.startsWith('image/')) {
                    const file = item.getAsFile();
                    if (file) files.push(file);
                }
            }
            if (files.length) {
                e.preventDefault();
                onFiles(files);
            }
        });
    },

    // Renders a list of file pills below a drop zone.
    // iconClass: FA icon class (e.g. 'fa-solid fa-file-pdf'), iconColor: Tailwind text color class.
    renderFilePreview(files, container, iconClass = 'fa-solid fa-file', iconColor = 'text-indigo-500') {
        container.textContent = '';
        Array.from(files).forEach(file => {
            const item = document.createElement('div');
            item.className = 'bg-white p-3 rounded-lg shadow border border-gray-100 flex items-center justify-between mb-2';

            const row = document.createElement('div');
            row.className = 'flex items-center';

            const icon = document.createElement('i');
            icon.className = `${iconClass} ${iconColor} mr-3 text-xl`;

            const info = document.createElement('div');

            const nameEl = document.createElement('p');
            nameEl.className = 'text-sm font-medium text-gray-700 truncate max-w-[200px]';
            nameEl.textContent = file.name;

            const sizeEl = document.createElement('p');
            sizeEl.className = 'text-xs text-gray-400';
            sizeEl.textContent = formatBytes(file.size);

            info.appendChild(nameEl);
            info.appendChild(sizeEl);
            row.appendChild(icon);
            row.appendChild(info);
            item.appendChild(row);
            container.appendChild(item);
        });
    },
};

// ─── Caching and Fetching ────────────────────────────────────────────────────

/**
 * Fetches JSON with automatic Cache API support and update-awareness.
 * Immediately returns cached data if available, then runs a background check (HEAD or conditional GET)
 * to verify if the server's version has changed. If changed, updates cache and triggers callback.
 * 
 * @param {string} url - The URL of the JSON file to fetch.
 * @param {object} options - Options object
 * @param {string} options.cacheName - Name of the Cache container (defaults to 'bang-tools-data-v1')
 * @param {function} options.onUpdate - Callback invoked when a newer version is fetched and parsed.
 * @returns {Promise<any>} The cached or newly fetched data.
 */
async function fetchJSONWithCache(url, options = {}) {
    const cacheName = options.cacheName || 'bang-tools-data-v1';
    
    try {
        const cache = await caches.open(cacheName);
        const cachedResponse = await cache.match(url);
        
        let cachedData = null;
        if (cachedResponse) {
            try {
                // Parse cloned cached response so the response body stream is preserved in cache
                cachedData = await cachedResponse.clone().json();
            } catch (e) {
                console.warn(`[Cache] Failed parsing cached JSON for ${url}, clearing cache entry`, e);
                await cache.delete(url);
            }
        }

        // Trigger a background checking function that runs after returning cached data
        const checkBackgroundUpdate = async () => {
            try {
                // If there's no cached response, we need to fetch the file anyway
                if (!cachedResponse) {
                    const freshRes = await fetch(url, { cache: 'no-cache' });
                    if (freshRes.ok) {
                        await cache.put(url, freshRes.clone());
                        const freshData = await freshRes.json();
                        if (options.onUpdate) options.onUpdate(freshData);
                    }
                    return;
                }

                // If cached response exists, do a quick validation
                // We use a HEAD request first to save bandwidth
                let needsUpdate = false;
                let etagServer = null;
                let lmServer = null;
                
                try {
                    const headRes = await fetch(url, { method: 'HEAD', cache: 'no-cache' });
                    if (headRes.ok) {
                        etagServer = headRes.headers.get('etag');
                        lmServer = headRes.headers.get('last-modified');
                        
                        const etagCached = cachedResponse.headers.get('etag');
                        const lmCached = cachedResponse.headers.get('last-modified');
                        
                        if (etagServer && etagCached && etagServer !== etagCached) {
                            needsUpdate = true;
                        } else if (lmServer && lmCached && lmServer !== lmCached) {
                            needsUpdate = true;
                        } else if (!etagServer && !lmServer) {
                            // Fallback if no validation headers found in HEAD response: 
                            // check Content-Length as a basic heuristic
                            const lenServer = headRes.headers.get('content-length');
                            const lenCached = cachedResponse.headers.get('content-length');
                            if (lenServer && lenCached && lenServer !== lenCached) {
                                needsUpdate = true;
                            }
                        }
                    } else {
                        // If HEAD failed or is not 200 OK, re-fetch
                        needsUpdate = true;
                    }
                } catch (headErr) {
                    console.warn(`[Cache] HEAD request failed for ${url}, falling back to GET check`, headErr);
                    needsUpdate = true;
                }

                if (needsUpdate) {
                    console.log(`[Cache] Update detected for ${url}. Fetching fresh copy...`);
                    const freshRes = await fetch(url, { cache: 'no-cache' });
                    if (freshRes.ok) {
                        await cache.put(url, freshRes.clone());
                        const freshData = await freshRes.json();
                        if (options.onUpdate) {
                            options.onUpdate(freshData);
                        }
                    }
                } else {
                    console.log(`[Cache] ${url} is up to date.`);
                }
            } catch (err) {
                console.warn(`[Cache] Background update check failed for ${url}:`, err);
            }
        };

        if (cachedData) {
            // Return cached data immediately, check for updates asynchronously
            setTimeout(checkBackgroundUpdate, 100);
            return cachedData;
        } else {
            // Cache miss: Fetch synchronously
            const response = await fetch(url, { cache: 'no-cache' });
            if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
            await cache.put(url, response.clone());
            const data = await response.json();
            return data;
        }
    } catch (error) {
        console.warn(`[Cache] Cache system failed, falling back to network-only for ${url}`, error);
        const res = await fetch(url);
        return await res.json();
    }
}

// ─── Exports (global) ────────────────────────────────────────────────────────

window.BangUtils = {
    loadScript,
    loadStylesheet,
    formatBytes,
    escapeHtml,
    isSafeSvgAttr,
    stripInvalidXmlChars,
    sanitizeHtml,
    sanitizeSvg,
    downloadBlob,
    UIManager,
    fetchJSONWithCache,
};
})();
