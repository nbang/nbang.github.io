(function () {
    "use strict";

    const DATA = window.HERCULES_DATA;
    if (!DATA || !Array.isArray(DATA.scenes)) return;

    const params = new URLSearchParams(window.location.search);
    const isScreenshot = params.get("screenshot") === "1";
    const paramP = params.get("p");
    const forceReducedMotion =
        params.get("reducedMotion") === "1" ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;

    const scenesRoot = document.getElementById("scenes-root");
    const wipeLayer = document.getElementById("wipe-layer");
    const storyCopy = document.getElementById("story-copy");
    const siteHeader = document.getElementById("site-header");
    const stageLoader = document.getElementById("stage-loader");
    const brandHome = document.getElementById("brand-home");
    const openLaborsBtn = document.getElementById("open-labors");
    const openGuideBtn = document.getElementById("open-guide");
    const laborsDialog = document.getElementById("labors-dialog");
    const guideDialog = document.getElementById("guide-dialog");
    const sceneJumpGrid = document.getElementById("scene-jump-grid");
    const laborsGrid = document.getElementById("labors-grid");
    const guideGrid = document.getElementById("guide-grid");

    const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
    const lerp = (a, b, t) => a + (b - a) * t;
    const smoothstep = (edge0, edge1, x) => {
        const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
        return t * t * (3 - 2 * t);
    };

    // ── Build Scene DOM & Copy DOM ───────────────────────────────────────────
    const sceneEntries = DATA.scenes.map((sc, idx) => {
        const el = document.createElement("section");
        el.className = `scene scene-${sc.id}`;
        el.dataset.sceneId = sc.id;
        el.setAttribute("aria-label", sc.label);

        const imgScene = document.createElement("img");
        imgScene.className = "layer-img layer-scene";
        imgScene.src = sc.layers.scene;
        imgScene.alt = sc.label;
        el.appendChild(imgScene);

        let coverTitleLayer = null;
        let coverTitleEl = null;
        if (idx === 0) {
            coverTitleLayer = document.createElement("div");
            coverTitleLayer.className = "cover-title-layer";
            coverTitleEl = document.createElement("h1");
            coverTitleEl.className = "cover-title";
            coverTitleEl.textContent = "HERCULES";
            coverTitleLayer.appendChild(coverTitleEl);
            el.appendChild(coverTitleLayer);
        }

        const imgMid = document.createElement("img");
        imgMid.className = "layer-img layer-mid";
        imgMid.src = sc.layers.mid;
        imgMid.alt = "";
        imgMid.setAttribute("aria-hidden", "true");
        el.appendChild(imgMid);

        const imgNear = document.createElement("img");
        imgNear.className = "layer-img layer-near";
        imgNear.src = sc.layers.near;
        imgNear.alt = "";
        imgNear.setAttribute("aria-hidden", "true");
        el.appendChild(imgNear);

        scenesRoot.appendChild(el);

        const copyEl = document.createElement("article");
        copyEl.className = `beat-copy align-${sc.align} theme-${sc.theme}`;
        copyEl.dataset.scene = sc.id;

        const h2 = document.createElement("h2");
        h2.textContent = sc.headline;
        copyEl.appendChild(h2);

        const pEl = document.createElement("p");
        pEl.textContent = sc.body;
        copyEl.appendChild(pEl);

        if (idx === DATA.scenes.length - 1) {
            const actions = document.createElement("div");
            actions.className = "finale-actions";

            const exploreBtn = document.createElement("button");
            exploreBtn.type = "button";
            exploreBtn.className = "beat-btn beat-btn-primary";
            exploreBtn.textContent = "Explore Twelve Labors";
            exploreBtn.addEventListener("click", () => laborsDialog.showModal());

            const replayBtn = document.createElement("button");
            replayBtn.type = "button";
            replayBtn.className = "beat-btn beat-btn-secondary";
            replayBtn.textContent = "Replay Adventure";
            replayBtn.addEventListener("click", () => jumpToProgress(0));

            actions.appendChild(exploreBtn);
            actions.appendChild(replayBtn);
            copyEl.appendChild(actions);
        }

        storyCopy.appendChild(copyEl);

        return {
            data: sc,
            idx,
            el,
            imgScene,
            imgMid,
            imgNear,
            coverTitleLayer,
            coverTitleEl,
            copyEl
        };
    });

    // ── Build Transition Wipe Elements ───────────────────────────────────────
    const wipeUrls = new Set();
    DATA.scenes.forEach((sc) => {
        if (!sc.transition) return;
        if (sc.transition.wipe) wipeUrls.add(sc.transition.wipe);
        if (sc.transition.left) wipeUrls.add(sc.transition.left);
        if (sc.transition.right) wipeUrls.add(sc.transition.right);
    });

    const wipeMap = new Map();
    for (const url of wipeUrls) {
        const img = document.createElement("img");
        img.className = "wipe-img";
        img.src = url;
        img.alt = "";
        wipeLayer.appendChild(img);
        wipeMap.set(url, img);
    }

    // ── Populate Dialogs ─────────────────────────────────────────────────────
    DATA.scenes.forEach((sc, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "jump-card";
        btn.textContent = sc.label;
        btn.addEventListener("click", () => {
            laborsDialog.close();
            const targetP = idx === 0 ? 0.045 : sc.restP;
            jumpToProgress(targetP);
        });
        sceneJumpGrid.appendChild(btn);
    });

    DATA.labors.forEach((labor) => {
        const card = document.createElement("div");
        card.className = `labor-card${labor.status === "available" ? " is-active" : ""}`;

        const title = document.createElement("h3");
        title.textContent = labor.title;
        card.appendChild(title);

        const meta = document.createElement("div");
        meta.className = "labor-meta";
        meta.textContent = `${labor.location} | ${labor.beast}`;
        card.appendChild(meta);

        const sum = document.createElement("p");
        sum.textContent = labor.summary;
        card.appendChild(sum);

        const status = document.createElement("span");
        status.className = "labor-status";
        status.textContent = labor.status === "available" ? "Playing Now" : "Coming Soon";
        card.appendChild(status);

        laborsGrid.appendChild(card);
    });

    DATA.fieldGuide.forEach((item) => {
        const card = document.createElement("div");
        card.className = "guide-card";
        const h3 = document.createElement("h3");
        h3.textContent = item.title;
        const pEl = document.createElement("p");
        pEl.textContent = item.text;
        card.appendChild(h3);
        card.appendChild(pEl);
        guideGrid.appendChild(card);
    });

    // ── Dialog & Navigation Controls ─────────────────────────────────────────
    openLaborsBtn.addEventListener("click", () => laborsDialog.showModal());
    openGuideBtn.addEventListener("click", () => guideDialog.showModal());
    brandHome.addEventListener("click", () => jumpToProgress(0));

    // Light-dismiss fallback for browsers without native dialog closedby support
    if (!("closedBy" in HTMLDialogElement.prototype)) {
        const isOutsideDialog = (e, dialog) => {
            const r = dialog.getBoundingClientRect();
            return (
                e.clientX < r.left ||
                e.clientX > r.right ||
                e.clientY < r.top ||
                e.clientY > r.bottom
            );
        };
        for (const dlg of document.querySelectorAll('dialog[closedby="any"]')) {
            let pressedOutside = false;
            dlg.addEventListener("pointerdown", (e) => {
                pressedOutside = isOutsideDialog(e, dlg);
            });
            dlg.addEventListener("pointerup", (e) => {
                if (pressedOutside && isOutsideDialog(e, dlg)) dlg.close();
            });
        }
    }

    function getMaxScroll() {
        return Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    }

    function getScrollProgress() {
        if (paramP !== null && !Number.isNaN(Number(paramP))) {
            return clamp(Number(paramP), 0, 1);
        }
        return clamp(window.scrollY / getMaxScroll(), 0, 1);
    }

    function jumpToProgress(targetP) {
        const y = clamp(targetP, 0, 1) * getMaxScroll();
        window.scrollTo({
            top: y,
            behavior: forceReducedMotion || isScreenshot ? "auto" : "smooth"
        });
    }

    // Keyboard stepping between scenes (ignored when any dialog is open)
    window.addEventListener("keydown", (e) => {
        if (laborsDialog.open || guideDialog.open) return;
        const stops = [0, 0.045, ...DATA.scenes.slice(1).map((s) => s.restP)];
        const cur = getScrollProgress();

        if (e.key === "ArrowDown" || e.key === "PageDown" || e.key === " ") {
            e.preventDefault();
            const next = stops.find((s) => s > cur + 0.015);
            jumpToProgress(next !== undefined ? next : stops[stops.length - 1]);
        } else if (e.key === "ArrowUp" || e.key === "PageUp") {
            e.preventDefault();
            const prev = [...stops].reverse().find((s) => s < cur - 0.015);
            jumpToProgress(prev !== undefined ? prev : 0);
        } else if (e.key === "Home") {
            e.preventDefault();
            jumpToProgress(0);
        } else if (e.key === "End") {
            e.preventDefault();
            jumpToProgress(stops[stops.length - 1]);
        }
    });

    // ── Pointer Parallax State ───────────────────────────────────────────────
    let targetPx = 0;
    let targetPy = 0;
    let pointerX = 0;
    let pointerY = 0;

    if (!isCoarsePointer && !forceReducedMotion && !isScreenshot) {
        window.addEventListener(
            "pointermove",
            (e) => {
                targetPx = (e.clientX / window.innerWidth - 0.5) * 2;
                targetPy = (e.clientY / window.innerHeight - 0.5) * 2;
            },
            { passive: true }
        );
    }

    // ── Scene Window & Rendering Helpers ─────────────────────────────────────
    function getSceneWindow(idx) {
        const start = idx === 0 ? 0 : DATA.scenes[idx - 1].transition.start;
        const end = idx === DATA.scenes.length - 1 ? 1 : DATA.scenes[idx].transition.end;
        return { start, end };
    }

    function applyLayerMotion(entry, localProgress, px, py) {
        const rm = forceReducedMotion ? 0 : 1;
        const drift = (localProgress - 0.5) * rm;

        const bgScale = 1.025 + Math.abs(drift) * 0.03;
        const bgTx = -drift * 1.4 - px * 0.35 * rm;
        const bgTy = -drift * 0.6 - py * 0.25 * rm;
        entry.imgScene.style.transform = `translate3d(${bgTx.toFixed(3)}%, ${bgTy.toFixed(3)}%, 0) scale(${bgScale.toFixed(4)})`;

        // Midground moves ~1.8x faster; outward-safe bottom/side tuck
        const midTx = -drift * 2.5 + px * 0.65 * rm;
        const midTy = Math.max(-0.4, -drift * 1.1) + Math.max(0, py * 0.4 * rm);
        entry.imgMid.style.transform = `translate3d(${midTx.toFixed(3)}%, ${midTy.toFixed(3)}%, 0) scale(1.03)`;

        // Near-lens frame moves ~2.8x faster with opposing pointer parallax
        const nearTx = -drift * 3.8 + px * 1.25 * rm;
        const nearTy = -drift * 1.6 + py * 0.85 * rm;
        entry.imgNear.style.transform = `translate3d(${nearTx.toFixed(3)}%, ${nearTy.toFixed(3)}%, 0) scale(1.05)`;
    }

    function hideScene(entry) {
        entry.el.style.visibility = "hidden";
        entry.el.style.opacity = "0";
        entry.el.style.clipPath = "none";
        entry.el.style.zIndex = "1";
        entry.imgScene.style.filter = "none";
        entry.imgMid.style.filter = "none";
        entry.imgNear.style.filter = "none";
        entry.copyEl.style.visibility = "hidden";
        entry.copyEl.style.opacity = "0";
        entry.copyEl.style.pointerEvents = "none";
    }

    function updateCopyVisibility(entry, p) {
        const sc = entry.data;
        const idx = entry.idx;
        let op = 0;

        if (idx === 0) {
            // S1: Cover title visible at p=0; fades before beat copy arrives at 0.032..0.074
            const titleOp = 1 - smoothstep(0.018, 0.038, p);
            if (entry.coverTitleLayer) {
                const titleShift = forceReducedMotion ? 0 : smoothstep(0, 0.04, p) * -28;
                entry.coverTitleLayer.style.opacity = titleOp.toFixed(3);
                entry.coverTitleLayer.style.visibility = titleOp > 0.01 ? "visible" : "hidden";
                entry.coverTitleLayer.style.transform = `translate3d(0, ${titleShift.toFixed(1)}px, 0)`;
            }
            op = smoothstep(0.026, 0.040, p) * (1 - smoothstep(0.068, 0.082, p));
        } else if (idx === DATA.scenes.length - 1) {
            const win = getSceneWindow(idx);
            op = smoothstep(win.start + 0.018, win.start + 0.042, p);
        } else {
            const prevEnd = DATA.scenes[idx - 1].transition.end;
            const transStart = sc.transition.start;
            op = smoothstep(prevEnd - 0.006, prevEnd + 0.016, p) *
                (1 - smoothstep(transStart - 0.014, transStart + 0.002, p));
        }

        if (op > 0.01) {
            entry.copyEl.style.visibility = "visible";
            entry.copyEl.style.opacity = op.toFixed(3);
            entry.copyEl.style.pointerEvents = idx === DATA.scenes.length - 1 && op > 0.6 ? "auto" : "none";
        } else {
            entry.copyEl.style.visibility = "hidden";
            entry.copyEl.style.opacity = "0";
            entry.copyEl.style.pointerEvents = "none";
        }
    }

    function render(p) {
        // Reset all wipe layers first
        for (const wImg of wipeMap.values()) {
            wImg.style.visibility = "hidden";
            wImg.style.transform = "none";
        }

        // Determine active scene for header ink theme & chrome reveal
        const showChrome = p > 0.032;
        if (showChrome) {
            siteHeader.classList.remove("header-hidden");
            siteHeader.classList.add("header-visible");
            siteHeader.removeAttribute("inert");
        } else {
            siteHeader.classList.add("header-hidden");
            siteHeader.classList.remove("header-visible");
            siteHeader.setAttribute("inert", "");
        }

        // Check if currently inside a transition window [trans.start, trans.end]
        let activeTransIdx = -1;
        for (let i = 0; i < DATA.scenes.length - 1; i++) {
            const tr = DATA.scenes[i].transition;
            if (p >= tr.start && p <= tr.end) {
                activeTransIdx = i;
                break;
            }
        }

        // Track dominant scene for header dark/light ink
        let dominantIdx = DATA.scenes.length - 1;
        for (let i = 0; i < DATA.scenes.length - 1; i++) {
            const tr = DATA.scenes[i].transition;
            if (p < tr.end) {
                dominantIdx = p >= (tr.start + tr.end) / 2 ? i + 1 : i;
                break;
            }
        }
        if (DATA.scenes[dominantIdx].theme === "dark") {
            siteHeader.classList.add("header-dark-ink");
        } else {
            siteHeader.classList.remove("header-dark-ink");
        }

        // Hide scenes outside their active window
        for (const entry of sceneEntries) {
            const win = getSceneWindow(entry.idx);
            if (p < win.start || p > win.end) {
                hideScene(entry);
            }
        }

        if (activeTransIdx === -1) {
            // Pure rest window for single scene
            let restIdx = DATA.scenes.length - 1;
            for (let i = 0; i < DATA.scenes.length - 1; i++) {
                if (p < DATA.scenes[i].transition.start) {
                    restIdx = i;
                    break;
                }
            }
            const entry = sceneEntries[restIdx];
            const win = getSceneWindow(restIdx);
            const localT = clamp((p - win.start) / Math.max(0.001, win.end - win.start), 0, 1);

            entry.el.style.visibility = "visible";
            entry.el.style.opacity = "1";
            entry.el.style.clipPath = "none";
            entry.el.style.zIndex = "2";
            entry.imgScene.style.filter = "none";
            entry.imgMid.style.filter = "none";
            entry.imgNear.style.filter = "none";

            applyLayerMotion(entry, localT, pointerX, pointerY);
            updateCopyVisibility(entry, p);
            return;
        }

        // ── Active Transition [trans.start .. trans.end] ──────────────────────
        const outEntry = sceneEntries[activeTransIdx];
        const inEntry = sceneEntries[activeTransIdx + 1];
        const tr = outEntry.data.transition;
        const t = clamp((p - tr.start) / (tr.end - tr.start), 0, 1);

        updateCopyVisibility(outEntry, p);
        updateCopyVisibility(inEntry, p);

        if (tr.type === "zoom-forward") {
            outEntry.el.style.visibility = "visible";
            outEntry.el.style.opacity = "1";
            outEntry.el.style.clipPath = "none";
            outEntry.el.style.zIndex = "1";

            inEntry.el.style.visibility = "visible";
            inEntry.el.style.clipPath = "none";
            inEntry.el.style.zIndex = "2";

            const inOpacity = smoothstep(0.18, 0.85, t);
            inEntry.el.style.opacity = inOpacity.toFixed(3);

            if (!forceReducedMotion) {
                const zoomNear = 1.05 + t * 0.42;
                const zoomMid = 1.03 + t * 0.22;
                const blurPx = Math.sin(Math.PI * t) * 5.0;
                outEntry.imgNear.style.transform = `scale(${zoomNear.toFixed(4)})`;
                outEntry.imgMid.style.transform = `scale(${zoomMid.toFixed(4)})`;
                outEntry.imgNear.style.filter = blurPx > 0.35 ? `blur(${blurPx.toFixed(2)}px)` : "none";
                inEntry.imgScene.style.transform = `scale(${lerp(1.08, 1.025, t).toFixed(4)})`;
                inEntry.imgMid.style.transform = "scale(1.03)";
                inEntry.imgNear.style.transform = "scale(1.05)";
            } else {
                applyLayerMotion(outEntry, 1, 0, 0);
                applyLayerMotion(inEntry, 0, 0, 0);
            }
            return;
        }

        if (tr.type === "wipe-rl") {
            // Solid vertical spine moves right->left: center from 118% to -18%
            const tx = lerp(68, -68, t);
            const seamX = clamp(50 + tx, 0, 100);

            outEntry.el.style.visibility = "visible";
            outEntry.el.style.opacity = "1";
            outEntry.el.style.clipPath = "none";
            outEntry.el.style.zIndex = "1";
            applyLayerMotion(outEntry, 1, pointerX, pointerY);

            inEntry.el.style.visibility = "visible";
            inEntry.el.style.opacity = "1";
            inEntry.el.style.zIndex = "2";
            inEntry.el.style.clipPath = `inset(0 0 0 ${seamX.toFixed(2)}%)`;
            applyLayerMotion(inEntry, 0, pointerX, pointerY);

            const wImg = wipeMap.get(tr.wipe);
            if (wImg) {
                wImg.style.visibility = "visible";
                wImg.style.transform = `translate3d(${tx.toFixed(2)}%, 0, 0)`;
            }
            return;
        }

        if (tr.type === "wipe-lr") {
            // Solid vertical trunk moves left->right: center from -18% to 118%
            const tx = lerp(-68, 68, t);
            const rightClip = clamp(100 - (50 + tx), 0, 100);

            outEntry.el.style.visibility = "visible";
            outEntry.el.style.opacity = "1";
            outEntry.el.style.clipPath = "none";
            outEntry.el.style.zIndex = "1";
            applyLayerMotion(outEntry, 1, pointerX, pointerY);

            inEntry.el.style.visibility = "visible";
            inEntry.el.style.opacity = "1";
            inEntry.el.style.zIndex = "2";
            inEntry.el.style.clipPath = `inset(0 ${rightClip.toFixed(2)}% 0 0)`;
            applyLayerMotion(inEntry, 0, pointerX, pointerY);

            const wImg = wipeMap.get(tr.wipe);
            if (wImg) {
                wImg.style.visibility = "visible";
                wImg.style.transform = `translate3d(${tx.toFixed(2)}%, 0, 0)`;
            }
            return;
        }

        if (tr.type === "wipe-bt") {
            // Solid horizontal ledge moves bottom->top: center from 119% to -19%
            const ty = lerp(69, -69, t);
            const seamY = clamp(50 + ty, 0, 100);

            outEntry.el.style.visibility = "visible";
            outEntry.el.style.opacity = "1";
            outEntry.el.style.clipPath = "none";
            outEntry.el.style.zIndex = "1";
            applyLayerMotion(outEntry, 1, pointerX, pointerY);

            inEntry.el.style.visibility = "visible";
            inEntry.el.style.opacity = "1";
            inEntry.el.style.zIndex = "2";
            inEntry.el.style.clipPath = `inset(${seamY.toFixed(2)}% 0 0 0)`;
            applyLayerMotion(inEntry, 0, pointerX, pointerY);

            const wImg = wipeMap.get(tr.wipe);
            if (wImg) {
                wImg.style.visibility = "visible";
                wImg.style.transform = `translate3d(0, ${ty.toFixed(2)}%, 0)`;
            }
            return;
        }

        if (tr.type === "doors") {
            // Close doors (0..0.42), hold closed with 1% overlap & swap at 0.50 (0.42..0.58), open (0.58..1)
            let doorOffset = 0;
            if (t < 0.42) {
                doorOffset = lerp(52, 0, smoothstep(0, 0.42, t));
            } else if (t <= 0.58) {
                doorOffset = -0.5;
            } else {
                doorOffset = lerp(0, 52, smoothstep(0.58, 1, t));
            }

            if (t < 0.5) {
                outEntry.el.style.visibility = "visible";
                outEntry.el.style.opacity = "1";
                outEntry.el.style.clipPath = "none";
                outEntry.el.style.zIndex = "2";
                applyLayerMotion(outEntry, 1, pointerX, pointerY);
                inEntry.el.style.visibility = "hidden";
            } else {
                outEntry.el.style.visibility = "hidden";
                inEntry.el.style.visibility = "visible";
                inEntry.el.style.opacity = "1";
                inEntry.el.style.clipPath = "none";
                inEntry.el.style.zIndex = "2";
                applyLayerMotion(inEntry, 0, pointerX, pointerY);
            }

            const leftDoor = wipeMap.get(tr.left);
            const rightDoor = wipeMap.get(tr.right);
            if (leftDoor && rightDoor) {
                leftDoor.style.visibility = "visible";
                rightDoor.style.visibility = "visible";
                leftDoor.style.transform = `translate3d(${(-doorOffset).toFixed(2)}%, 0, 0)`;
                rightDoor.style.transform = `translate3d(${doorOffset.toFixed(2)}%, 0, 0)`;
            }
        }
    }

    // ── QA Text Box Collector ────────────────────────────────────────────────
    function populateQaBoxes() {
        const vw = window.innerWidth;
        const vh = window.innerHeight;
        const boxes = [];

        const effectiveOpacity = (el) => {
            let cur = el;
            let op = 1;
            while (cur && cur.nodeType === 1) {
                const cs = getComputedStyle(cur);
                if (cs.display === "none" || cs.visibility === "hidden") return 0;
                op *= parseFloat(cs.opacity || "1");
                if (op <= 0) return 0;
                cur = cur.parentElement;
            }
            return op;
        };

        const canvas = document.createElement("canvas");
        canvas.width = 1;
        canvas.height = 1;
        const ctx = canvas.getContext("2d", { willReadFrequently: true });
        const resolveColor = (raw, extraOp) => {
            ctx.clearRect(0, 0, 1, 1);
            ctx.fillStyle = raw;
            ctx.fillRect(0, 0, 1, 1);
            const [r, g, b, aByte] = ctx.getImageData(0, 0, 1, 1).data;
            const a = clamp((aByte / 255) * extraOp, 0, 1);
            return a >= 0.999 ? `rgb(${r}, ${g}, ${b})` : `rgba(${r}, ${g}, ${b}, ${Number(a.toFixed(4))})`;
        };

        const els = document.querySelectorAll(".cover-title, .brand-mark, .nav-cta, .beat-copy h2, .beat-copy p, .beat-btn");
        for (const el of els) {
            const effOp = effectiveOpacity(el);
            if (effOp < 0.25) continue;
            const r = el.getBoundingClientRect();
            if (r.width < 4 || r.height < 4 || r.right <= 0 || r.left >= vw || r.bottom <= 0 || r.top >= vh) {
                continue;
            }
            const cs = getComputedStyle(el);
            const text = (el.innerText || el.textContent || "").trim().replace(/\s+/g, " ").slice(0, 34);
            const isCoverTitle = el.classList.contains("cover-title");
            boxes.push({
                label: `${el.tagName.toLowerCase()}: ${text}`,
                color: resolveColor(cs.color, effOp),
                fontSize: parseFloat(cs.fontSize || "16"),
                fontWeight: parseInt(cs.fontWeight || "400", 10) || 400,
                x0: Math.max(0, Math.round(r.left)),
                y0: Math.max(0, Math.round(r.top)),
                x1: Math.min(vw, Math.round(r.right)),
                y1: Math.min(vh, Math.round(r.bottom)),
                allowBusyBg: isCoverTitle
            });
        }
        window.__QA_TEXT_BOXES__ = boxes;
    }

    // ── Boot, Warm Decode & Render Loop ──────────────────────────────────────
    function waitForImages(imgs, timeoutMs = 4000) {
        return new Promise((resolve) => {
            let done = false;
            const finish = () => {
                if (done) return;
                done = true;
                resolve();
            };
            const timer = setTimeout(finish, timeoutMs);
            const check = () => {
                if (imgs.every((img) => img.complete && img.naturalWidth > 0)) {
                    clearTimeout(timer);
                    finish();
                }
            };
            imgs.forEach((img) => {
                if (!img.complete) {
                    img.addEventListener("load", check, { once: true });
                    img.addEventListener("error", check, { once: true });
                }
            });
            check();
        });
    }

    async function warmDecodeOffscreen() {
        const restImgs = [];
        sceneEntries.slice(1).forEach((entry) => {
            restImgs.push(entry.imgScene, entry.imgMid, entry.imgNear);
        });
        wipeMap.forEach((img) => restImgs.push(img));
        for (const img of restImgs) {
            if (img.decode) {
                try {
                    await img.decode();
                } catch {
                    // Ignore decode interruptions on background warm-up
                }
            }
        }
    }

    async function boot() {
        const initialP = getScrollProgress();
        render(initialP);

        const visibleImgs = [];
        for (const entry of sceneEntries) {
            const win = getSceneWindow(entry.idx);
            if (initialP >= win.start && initialP <= win.end) {
                visibleImgs.push(entry.imgScene, entry.imgMid, entry.imgNear);
            }
        }
        for (const wImg of wipeMap.values()) {
            if (wImg.style.visibility === "visible") visibleImgs.push(wImg);
        }

        await waitForImages(visibleImgs.length ? visibleImgs : [sceneEntries[0].imgScene, sceneEntries[0].imgMid, sceneEntries[0].imgNear]);

        if (isScreenshot) {
            stageLoader.style.display = "none";
            if (document.fonts && document.fonts.ready) {
                await document.fonts.ready;
            }
            render(initialP);
            requestAnimationFrame(() => {
                requestAnimationFrame(() => {
                    populateQaBoxes();
                    document.body.id = "screenshot-ready";
                });
            });
            return;
        }

        stageLoader.classList.add("is-ready");
        warmDecodeOffscreen();

        let rafScheduled = false;
        const tick = () => {
            rafScheduled = false;
            pointerX += (targetPx - pointerX) * 0.12;
            pointerY += (targetPy - pointerY) * 0.12;
            render(getScrollProgress());
            if (Math.abs(targetPx - pointerX) > 0.002 || Math.abs(targetPy - pointerY) > 0.002) {
                requestTick();
            }
        };
        const requestTick = () => {
            if (!rafScheduled) {
                rafScheduled = true;
                requestAnimationFrame(tick);
            }
        };

        window.addEventListener("scroll", requestTick, { passive: true });
        window.addEventListener("resize", requestTick, { passive: true });
        if (!isCoarsePointer && !forceReducedMotion) {
            window.addEventListener("pointermove", requestTick, { passive: true });
        }
    }

    boot();
})();
