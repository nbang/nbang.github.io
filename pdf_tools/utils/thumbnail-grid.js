/**
 * Reusable PDF Thumbnail Grid component for Organize, Split, and Rotate PDF tools.
 * Uses IntersectionObserver to lazily render page thumbnails and keep RAM bounded.
 */
(function () {
    function create(container, options = {}) {
        const opts = {
            reorderable: false,
            selectable: false,
            rotatable: false,
            deletable: false,
            duplicatable: false,
            scale: 0.4,
            onChange: null,
            ...options,
        };

        let items = [];
        let nextId = 1;
        let lastSelectedIndex = -1;
        let dragSrcIndex = -1;
        const pdfDocs = new Map();
        const renderQueue = [];
        let isRendering = false;

        container.classList.add('grid', 'grid-cols-2', 'sm:grid-cols-3', 'md:grid-cols-4', 'lg:grid-cols-5', 'gap-4');

        const observer = new IntersectionObserver(entries => {
            for (const entry of entries) {
                if (!entry.isIntersecting) continue;
                const card = entry.target;
                observer.unobserve(card);
                const id = Number(card.dataset.itemId);
                const item = items.find(it => it.id === id);
                if (item && !item.rendered) {
                    enqueueRender(item, card);
                }
            }
        }, { rootMargin: '250px' });

        function notifyChange() {
            if (typeof opts.onChange === 'function') {
                opts.onChange(getItems());
            }
        }

        function enqueueRender(item, card) {
            renderQueue.push({ item, card });
            if (!isRendering) drainQueue();
        }

        async function drainQueue() {
            isRendering = true;
            while (renderQueue.length) {
                const { item, card } = renderQueue.shift();
                if (!card.isConnected || item.rendered) continue;
                await renderCardCanvas(item, card);
            }
            isRendering = false;
        }

        async function renderCardCanvas(item, card) {
            const canvas = card.querySelector('canvas');
            const placeholder = card.querySelector('[data-placeholder]');
            if (!canvas) return;

            if (item.isBlank) {
                canvas.width = 160;
                canvas.height = Math.round(160 * (item.height / item.width));
                const ctx = canvas.getContext('2d');
                ctx.fillStyle = '#ffffff';
                ctx.fillRect(0, 0, canvas.width, canvas.height);
                ctx.fillStyle = '#9ca3af';
                ctx.font = '12px sans-serif';
                ctx.textAlign = 'center';
                ctx.fillText('Blank Page', canvas.width / 2, canvas.height / 2);
                item.rendered = true;
                if (placeholder) placeholder.classList.add('hidden');
                applyRotationStyle(canvas, item.rotation);
                return;
            }

            const pdfDoc = pdfDocs.get(item.sourceIndex);
            if (!pdfDoc) return;

            try {
                const page = await pdfDoc.getPage(item.pageIndex + 1);
                const viewport = page.getViewport({ scale: opts.scale });
                canvas.width = Math.max(1, Math.round(viewport.width));
                canvas.height = Math.max(1, Math.round(viewport.height));
                const ctx = canvas.getContext('2d');
                await page.render({ canvasContext: ctx, viewport }).promise;
                item.rendered = true;
                if (placeholder) placeholder.classList.add('hidden');
                applyRotationStyle(canvas, item.rotation);
            } catch (err) {
                console.warn('Thumbnail render failed:', err);
                if (placeholder) placeholder.textContent = 'Preview unavailable';
            }
        }

        function applyRotationStyle(canvas, rotation) {
            const norm = ((rotation % 360) + 360) % 360;
            canvas.style.transform = norm ? `rotate(${norm}deg)` : '';
            canvas.style.transition = 'transform 0.2s ease';
        }

        function makeIconBtn(iconClass, label, onClick, extraClass = '') {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.setAttribute('aria-label', label);
            btn.title = label;
            btn.className = `p-1.5 rounded-lg text-xs transition-colors ${extraClass}`;
            btn.innerHTML = `<i class="${iconClass}"></i>`;
            btn.addEventListener('click', e => {
                e.stopPropagation();
                onClick();
            });
            return btn;
        }

        function renderDom() {
            observer.disconnect();
            container.textContent = '';

            items.forEach((item, idx) => {
                const card = document.createElement('div');
                card.dataset.itemId = String(item.id);
                card.dataset.index = String(idx);
                card.className = [
                    'group relative bg-white dark:bg-gray-800 rounded-xl border p-2.5 flex flex-col items-center transition-all select-none',
                    item.selected
                        ? 'border-red-500 ring-2 ring-red-400/50 bg-red-50/40 dark:bg-red-950/30'
                        : 'border-gray-200 dark:border-gray-700 hover:border-red-300',
                    opts.selectable ? 'cursor-pointer' : '',
                ].join(' ');

                if (opts.reorderable) {
                    card.draggable = true;
                    card.addEventListener('dragstart', e => {
                        dragSrcIndex = idx;
                        card.classList.add('opacity-50');
                        if (e.dataTransfer) {
                            e.dataTransfer.effectAllowed = 'move';
                            e.dataTransfer.setData('text/plain', String(idx));
                        }
                    });
                    card.addEventListener('dragend', () => {
                        card.classList.remove('opacity-50');
                        dragSrcIndex = -1;
                        container.querySelectorAll('[data-drop-target]').forEach(el => {
                            el.classList.remove('ring-2', 'ring-blue-500');
                            delete el.dataset.dropTarget;
                        });
                    });
                    card.addEventListener('dragover', e => {
                        e.preventDefault();
                        if (dragSrcIndex !== -1 && dragSrcIndex !== idx) {
                            card.dataset.dropTarget = '1';
                            card.classList.add('ring-2', 'ring-blue-500');
                        }
                    });
                    card.addEventListener('dragleave', () => {
                        delete card.dataset.dropTarget;
                        card.classList.remove('ring-2', 'ring-blue-500');
                    });
                    card.addEventListener('drop', e => {
                        e.preventDefault();
                        delete card.dataset.dropTarget;
                        card.classList.remove('ring-2', 'ring-blue-500');
                        if (dragSrcIndex !== -1 && dragSrcIndex !== idx) {
                            const [moved] = items.splice(dragSrcIndex, 1);
                            items.splice(idx, 0, moved);
                            items.forEach(it => { it.rendered = false; });
                            renderDom();
                            notifyChange();
                        }
                    });
                }

                if (opts.selectable) {
                    card.addEventListener('click', e => {
                        if (e.shiftKey && lastSelectedIndex >= 0 && lastSelectedIndex < items.length) {
                            const start = Math.min(lastSelectedIndex, idx);
                            const end = Math.max(lastSelectedIndex, idx);
                            for (let i = start; i <= end; i++) items[i].selected = true;
                        } else {
                            item.selected = !item.selected;
                            lastSelectedIndex = idx;
                        }
                        renderDom();
                        notifyChange();
                    });
                }

                // Canvas wrapper
                const frame = document.createElement('div');
                frame.className = 'w-full aspect-[3/4] bg-gray-100 dark:bg-gray-900 rounded-lg overflow-hidden flex items-center justify-center relative mb-2';

                const canvas = document.createElement('canvas');
                canvas.className = 'max-w-full max-h-full object-contain shadow-sm';
                frame.appendChild(canvas);

                const placeholder = document.createElement('div');
                placeholder.dataset.placeholder = '1';
                placeholder.className = 'absolute inset-0 flex items-center justify-center text-xs text-gray-400';
                placeholder.textContent = item.isBlank ? 'Blank' : `Page ${item.pageIndex + 1}`;
                frame.appendChild(placeholder);

                if (opts.selectable) {
                    const badge = document.createElement('span');
                    badge.className = `absolute top-1.5 left-1.5 w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${item.selected ? 'bg-red-600 text-white' : 'bg-white/80 text-gray-400 border border-gray-300'}`;
                    badge.innerHTML = item.selected ? '<i class="fa-solid fa-check"></i>' : '';
                    frame.appendChild(badge);
                }

                if (item.rotation) {
                    const rotBadge = document.createElement('span');
                    rotBadge.className = 'absolute top-1.5 right-1.5 px-1.5 py-0.5 rounded bg-purple-600 text-white text-[10px] font-semibold';
                    rotBadge.textContent = `${((item.rotation % 360) + 360) % 360}°`;
                    frame.appendChild(rotBadge);
                }

                card.appendChild(frame);

                // Footer row: page label + action buttons
                const footer = document.createElement('div');
                footer.className = 'w-full flex items-center justify-between gap-1 text-xs text-gray-600 dark:text-gray-300';

                const label = document.createElement('span');
                label.className = 'font-medium truncate';
                label.textContent = item.isBlank ? `Blank (#${idx + 1})` : `${idx + 1} (p.${item.pageIndex + 1})`;
                footer.appendChild(label);

                const actions = document.createElement('div');
                actions.className = 'flex items-center gap-0.5';

                if (opts.rotatable) {
                    actions.appendChild(makeIconBtn('fa-solid fa-rotate-left', 'Rotate left 90°', () => {
                        item.rotation = (item.rotation + 270) % 360;
                        item.rendered = false;
                        renderDom();
                        notifyChange();
                    }, 'hover:bg-purple-100 text-purple-600'));
                    actions.appendChild(makeIconBtn('fa-solid fa-rotate-right', 'Rotate right 90°', () => {
                        item.rotation = (item.rotation + 90) % 360;
                        item.rendered = false;
                        renderDom();
                        notifyChange();
                    }, 'hover:bg-purple-100 text-purple-600'));
                }

                if (opts.duplicatable) {
                    actions.appendChild(makeIconBtn('fa-regular fa-clone', 'Duplicate page', () => {
                        const copy = { ...item, id: nextId++, rendered: false };
                        items.splice(idx + 1, 0, copy);
                        items.forEach(it => { it.rendered = false; });
                        renderDom();
                        notifyChange();
                    }, 'hover:bg-blue-100 text-blue-600'));
                }

                if (opts.deletable) {
                    actions.appendChild(makeIconBtn('fa-solid fa-trash', 'Remove page', () => {
                        if (items.length <= 1) {
                            window.BangUtils?.UIManager?.showToast('At least one page must remain.', 'warning');
                            return;
                        }
                        items.splice(idx, 1);
                        items.forEach(it => { it.rendered = false; });
                        renderDom();
                        notifyChange();
                    }, 'hover:bg-red-100 text-red-600'));
                }

                footer.appendChild(actions);
                card.appendChild(footer);
                container.appendChild(card);
                observer.observe(card);
            });
        }

        async function renderPdf(pdfDoc, meta = {}) {
            const sourceIndex = meta.sourceIndex ?? 0;
            pdfDocs.set(sourceIndex, pdfDoc);
            const numPages = pdfDoc.numPages;
            const newItems = [];
            for (let i = 0; i < numPages; i++) {
                newItems.push({
                    id: nextId++,
                    sourceIndex,
                    sourceName: meta.sourceName || '',
                    pageIndex: i,
                    isBlank: false,
                    width: 595.28,
                    height: 841.89,
                    rotation: 0,
                    selected: false,
                    rendered: false,
                });
            }
            if (meta.append) {
                items = items.concat(newItems);
            } else {
                items = newItems;
            }
            renderDom();
            notifyChange();
        }

        function appendBlankPage(width = 595.28, height = 841.89) {
            items.push({
                id: nextId++,
                sourceIndex: -1,
                sourceName: 'Blank',
                pageIndex: -1,
                isBlank: true,
                width,
                height,
                rotation: 0,
                selected: false,
                rendered: false,
            });
            items.forEach(it => { it.rendered = false; });
            renderDom();
            notifyChange();
        }

        function getItems() {
            return items.map(({ id, sourceIndex, pageIndex, isBlank, width, height, rotation, selected }) => ({
                id, sourceIndex, pageIndex, isBlank, width, height, rotation, selected,
            }));
        }

        function setAllRotation(delta) {
            items.forEach(it => {
                it.rotation = ((it.rotation + delta) % 360 + 360) % 360;
                it.rendered = false;
            });
            renderDom();
            notifyChange();
        }

        function setRotationWhere(predicate, delta) {
            items.forEach((it, idx) => {
                if (predicate(it, idx)) {
                    it.rotation = ((it.rotation + delta) % 360 + 360) % 360;
                    it.rendered = false;
                }
            });
            renderDom();
            notifyChange();
        }

        function selectAll() {
            items.forEach(it => { it.selected = true; it.rendered = false; });
            renderDom();
            notifyChange();
        }

        function clearSelection() {
            items.forEach(it => { it.selected = false; it.rendered = false; });
            lastSelectedIndex = -1;
            renderDom();
            notifyChange();
        }

        function selectRange(indices) {
            const set = new Set(indices);
            items.forEach((it, idx) => {
                it.selected = set.has(idx);
                it.rendered = false;
            });
            renderDom();
            notifyChange();
        }

        function getSelected() {
            return getItems().filter(it => it.selected);
        }

        function setOrderFromIndices(zeroBasedIndices) {
            const sourceMap = new Map(items.map((it, idx) => [idx, it]));
            const next = [];
            for (const i of zeroBasedIndices) {
                const base = sourceMap.get(i);
                if (base) {
                    next.push({ ...base, id: nextId++, rendered: false });
                }
            }
            if (next.length) {
                items = next;
                renderDom();
            }
        }

        function clear() {
            observer.disconnect();
            renderQueue.length = 0;
            container.querySelectorAll('canvas').forEach(c => {
                c.width = 0;
                c.height = 0;
            });
            items = [];
            pdfDocs.clear();
            container.textContent = '';
        }

        return {
            renderPdf,
            appendBlankPage,
            getItems,
            setAllRotation,
            setRotationWhere,
            selectAll,
            clearSelection,
            selectRange,
            getSelected,
            setOrderFromIndices,
            clear,
        };
    }

    window.PDFThumbnailGrid = { create };
})();
