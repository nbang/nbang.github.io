const fileInput = document.getElementById("fileInput");
const uploadView = document.getElementById("uploadView");
const workspaceView = document.getElementById("workspaceView");
const panelContent = document.getElementById("panelContent");
const btnSave = document.getElementById("btnSave");
const downloadLink = document.getElementById("downloadLink");
const btnReset = document.getElementById("btnReset");

const cropperContainer = document.getElementById("cropperContainer");
const cropperImage = document.getElementById("cropperImage");

let canvas;
let originalFile = null;
let currentMode = "filter";
let cropper = null;
let exportWidth = 0;
let exportHeight = 0;

function markDirty() {
    if (!downloadLink || !btnSave) return;
    downloadLink.classList.add("hidden");
    btnSave.classList.remove("hidden");
}

function getPreviewFitScale(w, h) {
    const container = document.getElementById("canvasContainer");
    const maxWidth = Math.max(200, (container?.clientWidth || 600) - 40);
    const maxHeight = Math.max(200, window.innerHeight * 0.7);
    if (!w || !h) return 1;
    return Math.min(1, maxWidth / w, maxHeight / h);
}

function getOutputFormat() {
    if (originalFile && (originalFile.type === "image/png" || originalFile.type === "image/webp" || originalFile.type === "image/gif")) {
        return { format: "png", ext: ".png" };
    }
    return { format: "jpeg", ext: ".jpg" };
}

function buildDownloadName(prefix, fileName, ext) {
    const base = (fileName || "image").replace(/\.[^.]+$/, "");
    return `${prefix}${base}${ext}`;
}

// --- Templates ---
const filtersHTML = `
    <h3 class="font-bold text-gray-900 mb-4 flex items-center gap-2"><i class="fa-solid fa-wand-magic-sparkles text-purple-600"></i> Filters</h3>
    <div class="space-y-3">
        <button onclick="applyFilter('grayscale')" class="w-full py-2 px-4 rounded-lg border border-gray-200 bg-white hover:border-purple-500 text-left text-sm font-medium transition-all">Grayscale</button>
        <button onclick="applyFilter('sepia')" class="w-full py-2 px-4 rounded-lg border border-gray-200 bg-white hover:border-purple-500 text-left text-sm font-medium transition-all">Sepia</button>
        <button onclick="applyFilter('invert')" class="w-full py-2 px-4 rounded-lg border border-gray-200 bg-white hover:border-purple-500 text-left text-sm font-medium transition-all">Invert</button>
        <button onclick="applyFilter('none')" class="w-full py-2 px-4 rounded-lg bg-gray-100 text-gray-600 hover:bg-gray-200 text-left text-sm font-medium transition-all">Remove Filters</button>
    </div>
`;

const cropHTML = `
    <h3 class="font-bold text-gray-900 mb-4 flex items-center gap-2"><i class="fa-solid fa-crop-simple text-purple-600"></i> Crop</h3>
    <div class="space-y-4">
            <div class="grid grid-cols-2 gap-2">
            <button onclick="setCropRatio(16/9)" class="py-2 px-3 bg-white border border-gray-200 rounded-lg text-sm hover:border-purple-500 hover:text-purple-600">16:9</button>
            <button onclick="setCropRatio(4/3)" class="py-2 px-3 bg-white border border-gray-200 rounded-lg text-sm hover:border-purple-500 hover:text-purple-600">4:3</button>
            <button onclick="setCropRatio(1)" class="py-2 px-3 bg-white border border-gray-200 rounded-lg text-sm hover:border-purple-500 hover:text-purple-600">1:1</button>
            <button onclick="setCropRatio(NaN)" class="py-2 px-3 bg-white border border-gray-200 rounded-lg text-sm hover:border-purple-500 hover:text-purple-600">Free</button>
        </div>
        <button onclick="applyCrop()" class="w-full py-2 bg-purple-600 text-white rounded-lg font-bold hover:bg-purple-700 transition-colors shadow-lg shadow-purple-500/30">Apply Crop</button>
        <button onclick="cancelCrop()" class="w-full py-2 border border-gray-300 text-gray-600 rounded-lg font-medium hover:bg-gray-50">Cancel</button>
    </div>
`;

const rotateHTML = `
    <h3 class="font-bold text-gray-900 mb-4 flex items-center gap-2"><i class="fa-solid fa-rotate-right text-purple-600"></i> Rotate</h3>
        <div class="grid grid-cols-2 gap-3">
        <button onclick="rotateCanvas(-90)" class="py-3 bg-white border border-gray-200 rounded-xl hover:border-purple-500 hover:text-purple-600 flex flex-col items-center justify-center gap-1">
            <i class="fa-solid fa-rotate-left"></i> <span class="text-xs">Left</span>
        </button>
        <button onclick="rotateCanvas(90)" class="py-3 bg-white border border-gray-200 rounded-xl hover:border-purple-500 hover:text-purple-600 flex flex-col items-center justify-center gap-1">
            <i class="fa-solid fa-rotate-right"></i> <span class="text-xs">Right</span>
        </button>
        <button onclick="flipCanvas('X')" class="py-3 bg-white border border-gray-200 rounded-xl hover:border-purple-500 hover:text-purple-600 flex flex-col items-center justify-center gap-1">
            <i class="fa-solid fa-arrows-left-right"></i> <span class="text-xs">Flip H</span>
        </button>
        <button onclick="flipCanvas('Y')" class="py-3 bg-white border border-gray-200 rounded-xl hover:border-purple-500 hover:text-purple-600 flex flex-col items-center justify-center gap-1">
            <i class="fa-solid fa-arrows-up-down"></i> <span class="text-xs">Flip V</span>
        </button>
    </div>
`;

const resizeHTML = `
    <h3 class="font-bold text-gray-900 mb-4 flex items-center gap-2"><i class="fa-solid fa-expand text-purple-600"></i> Resize</h3>
    <div class="space-y-4">
        <div class="flex gap-2">
                <div class="flex-1">
                <label class="text-xs font-semibold text-gray-500 uppercase">Width</label>
                <input type="number" id="resizeWidth" min="1" class="w-full p-2 border border-gray-200 rounded text-sm" oninput="onResizeInput('w')">
            </div>
                <div class="flex-1">
                <label class="text-xs font-semibold text-gray-500 uppercase">Height</label>
                <input type="number" id="resizeHeight" min="1" class="w-full p-2 border border-gray-200 rounded text-sm" oninput="onResizeInput('h')">
            </div>
        </div>
        <div class="flex items-center gap-2">
            <input type="checkbox" id="resizeLock" checked class="text-purple-600 focus:ring-purple-500 rounded">
            <label for="resizeLock" class="text-sm text-gray-600">Maintain Aspect Ratio</label>
        </div>
            <button onclick="applyResize()" class="w-full py-2 bg-purple-600 text-white rounded-lg font-bold hover:bg-purple-700 transition-colors shadow-lg shadow-purple-500/30">Apply Resize</button>
    </div>
`;

const drawHTML = `
    <h3 class="font-bold text-gray-900 mb-4 flex items-center gap-2"><i class="fa-solid fa-paintbrush text-purple-600"></i> Drawing</h3>
    <div class="space-y-4">
            <div>
            <label class="block text-xs font-semibold text-gray-500 uppercase mb-1">Brush Color</label>
            <input type="color" id="brushColor" value="#9333ea" class="w-full h-10 rounded cursor-pointer" onchange="updateBrush()">
        </div>
            <div>
            <label class="block text-xs font-semibold text-gray-500 uppercase mb-1">Brush Size</label>
            <input type="range" id="brushSize" min="1" max="50" value="5" class="w-full accent-purple-600" oninput="updateBrush()">
        </div>
        <div class="flex items-center gap-2 mt-4">
                <input type="checkbox" id="drawingModeToggle" class="w-5 h-5 text-purple-600 rounded focus:ring-purple-500 border-gray-300" onchange="toggleDrawing(this.checked)">
                <label for="drawingModeToggle" class="font-medium text-gray-700">Enable Drawing</label>
        </div>
    </div>
`;

const textHTML = `
    <h3 class="font-bold text-gray-900 mb-4 flex items-center gap-2"><i class="fa-solid fa-font text-purple-600"></i> Add Text</h3>
        <div class="space-y-4">
        <input type="text" id="newTextVal" placeholder="Text Content" class="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:border-purple-500 outline-none">
        <button onclick="addNewText()" class="w-full py-2 bg-purple-100 text-purple-600 rounded-lg text-sm font-medium hover:bg-purple-200">Add to Canvas</button>
    </div>
`;

// Init
fileInput.addEventListener("change", initCanvas);
btnReset.addEventListener("click", () => location.reload());
btnSave.addEventListener("click", saveImage);

// Drag Drop (Main)
const dropZone = document.querySelector('label[for="fileInput"]');
dropZone.addEventListener("dragover", (e) => {
    e.preventDefault();
    dropZone.classList.add("border-purple-500", "bg-purple-50/50");
});
dropZone.addEventListener("dragleave", (e) => {
    e.preventDefault();
    dropZone.classList.remove("border-purple-500", "bg-purple-50/50");
});
dropZone.addEventListener("drop", (e) => {
    e.preventDefault();
    dropZone.classList.remove("border-purple-500", "bg-purple-50/50");
    if (e.dataTransfer.files.length) {
        fileInput.files = e.dataTransfer.files;
        initCanvas({ target: fileInput });
    }
});

async function initCanvas(e) {
    const file = e.target.files[0];
    if (!file) return;
    originalFile = file;
    fileInput.value = "";

    const [fabricOk] = await Promise.all([
        ImageGlobals.loadFabric(),
        ImageGlobals.loadCropper(),
    ]);
    if (!fabricOk) return;

    const reader = new FileReader();
    reader.onerror = () => {
        window.BangUtils?.UIManager?.showToast("Failed to read image file.", "error");
    };
    reader.onload = async (f) => {
        try {
            const img = await fabric.FabricImage.fromURL(f.target.result);
            uploadView.classList.add("hidden");
            workspaceView.classList.remove("hidden");

            exportWidth = img.width;
            exportHeight = img.height;
            const scale = getPreviewFitScale(exportWidth, exportHeight);

            // Create canvas
            if (canvas) canvas.dispose();
            canvas = new fabric.Canvas("canvas");
            canvas.setDimensions({
                width: Math.max(1, Math.round(exportWidth * scale)),
                height: Math.max(1, Math.round(exportHeight * scale)),
            });

            img.set({
                left: 0,
                top: 0,
                originX: "left",
                originY: "top",
                scaleX: scale,
                scaleY: scale,
            });
            canvas.backgroundImage = img;
            canvas.on("object:added", markDirty);
            canvas.on("object:modified", markDirty);
            canvas.on("object:removed", markDirty);
            canvas.on("path:created", markDirty);
            canvas.requestRenderAll();

            markDirty();
            setMode("filter"); // Default mode
        } catch (err) {
            console.error("Failed to load image into editor:", err);
            window.BangUtils?.UIManager?.showToast("Failed to decode image.", "error");
        }
    };
    reader.readAsDataURL(file);
}

function setMode(mode) {
    if (currentMode === "crop" && mode !== "crop") {
        cancelCrop(false);
    }

    currentMode = mode;
    // UI Update
    document.querySelectorAll(".tool-btn").forEach((b) => {
        b.classList.remove("text-purple-600", "bg-purple-50", "ring-2", "ring-purple-100");
        b.classList.add("text-gray-500");
    });
    // Highlight active (simple check based on onclick)
    const activeBtn = Array.from(document.querySelectorAll(".tool-btn")).find((b) => b.onclick && b.onclick.toString().includes(mode));
    if (activeBtn) activeBtn.classList.add("text-purple-600", "bg-purple-50", "ring-2", "ring-purple-100");

    // Disable drawing mode on mode switch
    if (canvas) canvas.isDrawingMode = false;

    // Content Update
    if (mode === "filter") panelContent.innerHTML = filtersHTML;
    if (mode === "draw") panelContent.innerHTML = drawHTML;
    if (mode === "text") panelContent.innerHTML = textHTML;
    if (mode === "crop") {
        panelContent.innerHTML = cropHTML;
        startCrop();
    }
    if (mode === "rotate") panelContent.innerHTML = rotateHTML;
    if (mode === "resize") {
        panelContent.innerHTML = resizeHTML;
        setTimeout(() => {
            const wEl = document.getElementById("resizeWidth");
            const hEl = document.getElementById("resizeHeight");
            if (wEl) wEl.value = Math.round(exportWidth);
            if (hEl) hEl.value = Math.round(exportHeight);
        }, 0);
    }
}

// --- Logic ---
function applyFilter(type) {
    const img = canvas.backgroundImage;
    if (!img) return;
    img.filters = []; // clear

    if (type === "grayscale") img.filters.push(new fabric.filters.Grayscale());
    if (type === "sepia") img.filters.push(new fabric.filters.Sepia());
    if (type === "invert") img.filters.push(new fabric.filters.Invert());

    img.applyFilters();
    canvas.requestRenderAll();
    markDirty();
}

function toggleDrawing(enable) {
    if (!canvas) return;
    canvas.isDrawingMode = enable;
    if (enable) updateBrush();
}

function updateBrush() {
    if (!canvas) return;
    if (!(canvas.freeDrawingBrush instanceof fabric.PencilBrush)) {
        canvas.freeDrawingBrush = new fabric.PencilBrush(canvas);
    }
    canvas.freeDrawingBrush.color = document.getElementById("brushColor").value;
    canvas.freeDrawingBrush.width = parseInt(document.getElementById("brushSize").value, 10) || 5;
}

function addNewText() {
    if (!canvas) return;
    const val = document.getElementById("newTextVal").value || "Text";
    const text = new fabric.IText(val, {
        left: canvas.width / 2,
        top: canvas.height / 2,
        originX: "center",
        originY: "center",
        fontSize: 30,
        fill: "#000000",
    });
    canvas.add(text);
    canvas.setActiveObject(text);
    markDirty();
}

function deleteActive() {
    if (!canvas) return;
    const active = canvas.getActiveObjects();
    if (!active.length) return;
    active.forEach((obj) => canvas.remove(obj));
    canvas.discardActiveObject();
    canvas.requestRenderAll();
    markDirty();
}

// --- Cropper Logic ---
function startCrop() {
    if (!canvas) return;
    if (typeof Cropper === "undefined") {
        window.BangUtils?.UIManager?.showToast("Cropping library failed to load.", "error");
        currentMode = "";
        setMode("filter");
        return;
    }

    btnSave.disabled = true;
    const mult = exportWidth && canvas.width ? exportWidth / canvas.width : 1;
    const dataURL = canvas.toDataURL({ multiplier: mult, quality: 1, format: "png" });

    cropperContainer.classList.remove("hidden");
    cropperImage.onload = () => {
        cropperImage.onload = null;
        if (cropper) cropper.destroy();
        cropper = new Cropper(cropperImage, {
            viewMode: 1,
            dragMode: "move",
            autoCropArea: 1,
            background: false,
        });
    };
    cropperImage.src = dataURL;
}

function setCropRatio(ratio) {
    if (cropper) cropper.setAspectRatio(ratio);
}

function cancelCrop(switchToFilter = true) {
    cropperImage.onload = null;
    if (cropper) {
        cropper.destroy();
        cropper = null;
    }
    cropperContainer.classList.add("hidden");
    btnSave.disabled = false;
    if (switchToFilter && currentMode === "crop") {
        currentMode = "";
        setMode("filter");
    }
}

async function applyCrop() {
    if (!cropper || !canvas) return;
    const croppedCanvas = cropper.getCroppedCanvas();
    if (!croppedCanvas) return;
    const croppedDataURL = croppedCanvas.toDataURL("image/png");

    const img = await fabric.FabricImage.fromURL(croppedDataURL);
    canvas.clear();

    exportWidth = img.width;
    exportHeight = img.height;
    const scale = getPreviewFitScale(exportWidth, exportHeight);

    canvas.setDimensions({
        width: Math.max(1, Math.round(exportWidth * scale)),
        height: Math.max(1, Math.round(exportHeight * scale)),
    });

    img.set({
        left: 0,
        top: 0,
        originX: "left",
        originY: "top",
        scaleX: scale,
        scaleY: scale,
    });
    canvas.backgroundImage = img;
    canvas.requestRenderAll();

    cancelCrop(false);
    setMode("filter");
    markDirty();
}

// --- Rotation Logic ---
function rotateCanvas(angle) {
    const bg = canvas?.backgroundImage;
    if (!bg) return;

    const oldW = canvas.width;
    const oldH = canvas.height;

    const prevExportW = exportWidth;
    exportWidth = exportHeight;
    exportHeight = prevExportW;

    const newScale = getPreviewFitScale(exportWidth, exportHeight);
    const newW = Math.max(1, Math.round(exportWidth * newScale));
    const newH = Math.max(1, Math.round(exportHeight * newScale));
    const s = oldH ? newW / oldH : 1;

    const newBgAngle = ((bg.angle || 0) + angle + 360) % 360;
    bg.set({
        originX: "center",
        originY: "center",
        left: newW / 2,
        top: newH / 2,
        angle: newBgAngle,
        scaleX: (bg.scaleX || 1) * s,
        scaleY: (bg.scaleY || 1) * s,
    });
    bg.setCoords();

    const normAngle = ((angle % 360) + 360) % 360;
    canvas.getObjects().forEach((obj) => {
        const center = obj.getCenterPoint();
        const relX = center.x - oldW / 2;
        const relY = center.y - oldH / 2;
        let nextX = center.x;
        let nextY = center.y;
        if (normAngle === 90) {
            nextX = newW / 2 - relY * s;
            nextY = newH / 2 + relX * s;
        } else if (normAngle === 270) {
            nextX = newW / 2 + relY * s;
            nextY = newH / 2 - relX * s;
        } else if (normAngle === 180) {
            nextX = newW / 2 - relX * s;
            nextY = newH / 2 - relY * s;
        }
        obj.set({
            angle: ((obj.angle || 0) + angle + 360) % 360,
            scaleX: (obj.scaleX || 1) * s,
            scaleY: (obj.scaleY || 1) * s,
        });
        obj.setPositionByOrigin(new fabric.Point(nextX, nextY), "center", "center");
        obj.setCoords();
    });

    canvas.setDimensions({ width: newW, height: newH });
    canvas.requestRenderAll();
    markDirty();
}

function flipCanvas(axis) {
    const bg = canvas?.backgroundImage;
    if (!bg) return;

    if (axis === "X") bg.set("flipX", !bg.flipX);
    if (axis === "Y") bg.set("flipY", !bg.flipY);

    canvas.getObjects().forEach((obj) => {
        const center = obj.getCenterPoint();
        const nextX = axis === "X" ? canvas.width - center.x : center.x;
        const nextY = axis === "Y" ? canvas.height - center.y : center.y;
        if (axis === "X") obj.set("flipX", !obj.flipX);
        if (axis === "Y") obj.set("flipY", !obj.flipY);
        obj.set("angle", -(obj.angle || 0));
        obj.setPositionByOrigin(new fabric.Point(nextX, nextY), "center", "center");
        obj.setCoords();
    });

    canvas.requestRenderAll();
    markDirty();
}

// --- Resize Logic ---
function onResizeInput(dim) {
    const lock = document.getElementById("resizeLock").checked;
    const wInput = document.getElementById("resizeWidth");
    const hInput = document.getElementById("resizeHeight");
    if (!exportWidth || !exportHeight) return;

    const aspect = exportWidth / exportHeight;
    if (dim === "w" && lock && wInput.value) {
        hInput.value = Math.max(1, Math.round(wInput.value / aspect));
    } else if (dim === "h" && lock && hInput.value) {
        wInput.value = Math.max(1, Math.round(hInput.value * aspect));
    }
}

function applyResize() {
    if (!canvas) return;
    const w = parseInt(document.getElementById("resizeWidth").value, 10);
    const h = parseInt(document.getElementById("resizeHeight").value, 10);

    if (!Number.isFinite(w) || !Number.isFinite(h) || w <= 0 || h <= 0) {
        window.BangUtils?.UIManager?.showToast("Width and height must be positive numbers.", "error");
        return;
    }

    const oldCanvasW = canvas.width;
    const oldCanvasH = canvas.height;
    exportWidth = w;
    exportHeight = h;

    const newScale = getPreviewFitScale(w, h);
    const newCanvasW = Math.max(1, Math.round(w * newScale));
    const newCanvasH = Math.max(1, Math.round(h * newScale));

    const bg = canvas.backgroundImage;
    if (bg) {
        const rot = ((Math.round(bg.angle || 0) % 360) + 360) % 360;
        const isRotated90 = rot === 90 || rot === 270;
        bg.set({
            scaleX: (isRotated90 ? newCanvasH : newCanvasW) / bg.width,
            scaleY: (isRotated90 ? newCanvasW : newCanvasH) / bg.height,
        });
        if (bg.originX === "center") {
            bg.set({ left: newCanvasW / 2, top: newCanvasH / 2 });
        }
        bg.setCoords();
    }

    const rx = oldCanvasW ? newCanvasW / oldCanvasW : 1;
    const ry = oldCanvasH ? newCanvasH / oldCanvasH : 1;
    canvas.getObjects().forEach((obj) => {
        obj.set({
            left: obj.left * rx,
            top: obj.top * ry,
            scaleX: (obj.scaleX || 1) * rx,
            scaleY: (obj.scaleY || 1) * ry,
        });
        obj.setCoords();
    });

    canvas.setDimensions({ width: newCanvasW, height: newCanvasH });
    canvas.requestRenderAll();
    markDirty();
    setMode("filter");
}

function saveImage() {
    if (!canvas) return;
    if (currentMode === "crop") {
        cancelCrop(false);
        setMode("filter");
    }

    btnSave.disabled = true;
    btnSave.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Processing...';

    const multiplier = exportWidth && canvas.width ? exportWidth / canvas.width : 1;
    const { format, ext } = getOutputFormat();
    const prevBgColor = canvas.backgroundColor;

    if (format === "jpeg") {
        canvas.backgroundColor = "#ffffff";
        canvas.renderAll();
    }

    const dataURL = canvas.toDataURL({
        format,
        quality: 0.92,
        multiplier,
    });

    if (format === "jpeg") {
        canvas.backgroundColor = prevBgColor || "";
        canvas.renderAll();
    }

    downloadLink.href = dataURL;
    downloadLink.download = buildDownloadName("edited_", originalFile?.name, ext);

    btnSave.classList.add("hidden");
    downloadLink.classList.remove("hidden");
    btnSave.disabled = false;
    btnSave.innerHTML = 'Save Image <i class="fa-solid fa-floppy-disk"></i>';
}

// Expose functions for inline HTML template event handlers
window.applyFilter = applyFilter;
window.setCropRatio = setCropRatio;
window.applyCrop = applyCrop;
window.cancelCrop = cancelCrop;
window.rotateCanvas = rotateCanvas;
window.flipCanvas = flipCanvas;
window.onResizeInput = onResizeInput;
window.applyResize = applyResize;
window.updateBrush = updateBrush;
window.toggleDrawing = toggleDrawing;
window.addNewText = addNewText;
window.deleteActive = deleteActive;
