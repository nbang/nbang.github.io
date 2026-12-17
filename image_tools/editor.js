const fileInput = document.getElementById("fileInput");
const uploadView = document.getElementById("uploadView");
const workspaceView = document.getElementById("workspaceView");
const panelContent = document.getElementById("panelContent");
const btnSave = document.getElementById("btnSave");
const downloadLink = document.getElementById("downloadLink");
const btnReset = document.getElementById("btnReset");
const btnUndo = document.getElementById("btnUndo");
const btnRedo = document.getElementById("btnRedo");
const exportFormatSelect = document.getElementById("exportFormat");

const cropperContainer = document.getElementById("cropperContainer");
const cropperImage = document.getElementById("cropperImage");

const MAX_HISTORY = 30;
const IMAGE_EXT_RE = /\.(jpe?g|png|gif|webp|bmp|svg|avif|ico|tiff?)$/i;

let canvas = null;
let originalFile = null;
let currentMode = "filter";
let cropper = null;
let exportWidth = 0;
let exportHeight = 0;

let historyStack = [];
let historyIndex = -1;
let isRestoringHistory = false;

let filterState = { preset: "none", brightness: 0, contrast: 0, saturation: 0 };
let frameState = { width: 0, color: "#ffffff", radius: 0 };
let textDefaults = { color: "#000000", fontSize: 32, fontFamily: "Inter, sans-serif" };

function isValidImageFile(file) {
    if (!file) return false;
    return (file.type && file.type.startsWith("image/")) || IMAGE_EXT_RE.test(file.name || "");
}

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
    const selected = exportFormatSelect?.value || "auto";
    if (selected === "png") return { format: "png", ext: ".png" };
    if (selected === "jpeg") return { format: "jpeg", ext: ".jpg" };
    if (selected === "webp") return { format: "webp", ext: ".webp" };

    const type = originalFile?.type || "";
    const name = originalFile?.name || "";
    if (type === "image/webp" || /\.webp$/i.test(name)) {
        return { format: "webp", ext: ".webp" };
    }
    if (type === "image/png" || type === "image/gif" || /\.(png|gif)$/i.test(name)) {
        return { format: "png", ext: ".png" };
    }
    return { format: "jpeg", ext: ".jpg" };
}

function buildDownloadName(prefix, fileName, ext) {
    const base = (fileName || "image").replace(/\.[^.]+$/, "");
    return `${prefix}${base}${ext}`;
}

// --- History (Undo / Redo) ---
function updateHistoryButtons() {
    if (btnUndo) btnUndo.disabled = historyIndex <= 0;
    if (btnRedo) btnRedo.disabled = historyIndex >= historyStack.length - 1;
}

function resetHistory() {
    historyStack = [];
    historyIndex = -1;
    pushHistory();
}

function pushHistory() {
    if (isRestoringHistory || !canvas) return;
    const snap = {
        json: canvas.toJSON(),
        width: canvas.width,
        height: canvas.height,
        exportWidth,
        exportHeight,
        filterState: { ...filterState },
        frameState: { ...frameState },
    };
    const serialized = JSON.stringify(snap);
    if (historyIndex >= 0 && historyStack[historyIndex]?.serialized === serialized) {
        return;
    }
    historyStack = historyStack.slice(0, historyIndex + 1);
    historyStack.push({ snap, serialized });
    if (historyStack.length > MAX_HISTORY) {
        historyStack.shift();
    }
    historyIndex = historyStack.length - 1;
    updateHistoryButtons();
}

async function restoreSnapshot(entry) {
    if (!canvas || !entry) return;
    isRestoringHistory = true;
    try {
        const { snap } = entry;
        exportWidth = snap.exportWidth;
        exportHeight = snap.exportHeight;
        filterState = { ...snap.filterState };
        frameState = { ...snap.frameState };

        canvas.setDimensions({ width: snap.width, height: snap.height });
        await canvas.loadFromJSON(snap.json);
        applyFrameOverlay(false);
        canvas.requestRenderAll();
        markDirty();
        syncCurrentModeUI();
    } catch (err) {
        console.error("Failed to restore history state:", err);
    } finally {
        isRestoringHistory = false;
        updateHistoryButtons();
    }
}

async function undo() {
    if (historyIndex <= 0 || isRestoringHistory) return;
    historyIndex -= 1;
    await restoreSnapshot(historyStack[historyIndex]);
}

async function redo() {
    if (historyIndex >= historyStack.length - 1 || isRestoringHistory) return;
    historyIndex += 1;
    await restoreSnapshot(historyStack[historyIndex]);
}

// --- Sticker Definitions (Local Inline SVGs) ---
const STICKERS = [
    {
        id: "star",
        label: "Star",
        svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><polygon points="50,6 63,36 95,39 70,61 78,93 50,76 22,93 30,61 5,39 37,36" fill="#facc15" stroke="#ca8a04" stroke-width="4" stroke-linejoin="round"/></svg>',
    },
    {
        id: "heart",
        label: "Heart",
        svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><path d="M50 88 C20 68 8 49 8 32 A22 22 0 0 1 50 22 A22 22 0 0 1 92 32 C92 49 80 68 50 88 Z" fill="#ef4444" stroke="#b91c1c" stroke-width="4"/></svg>',
    },
    {
        id: "sparkle",
        label: "Sparkle",
        svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><path d="M50 6 L59 41 L94 50 L59 59 L50 94 L41 59 L6 50 L41 41 Z" fill="#a855f7" stroke="#6b21a8" stroke-width="3" stroke-linejoin="round"/></svg>',
    },
    {
        id: "fire",
        label: "Fire",
        svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><path d="M54 8 C66 26 82 38 82 60 A32 32 0 1 1 18 60 C18 44 28 32 36 26 C35 38 42 42 46 38 C44 26 48 16 54 8 Z" fill="#f97316" stroke="#c2410c" stroke-width="4"/><path d="M50 86 A16 16 0 0 1 34 70 C34 58 44 52 50 44 C56 52 66 58 66 70 A16 16 0 0 1 50 86 Z" fill="#fde047"/></svg>',
    },
    {
        id: "crown",
        label: "Crown",
        svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><path d="M12 76 L18 30 L38 50 L50 22 L62 50 L82 30 L88 76 Z" fill="#fbbf24" stroke="#b45309" stroke-width="4" stroke-linejoin="round"/><rect x="12" y="76" width="76" height="10" rx="3" fill="#f59e0b" stroke="#b45309" stroke-width="3"/></svg>',
    },
    {
        id: "check",
        label: "Verified",
        svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="50" cy="50" r="42" fill="#22c55e" stroke="#15803d" stroke-width="4"/><polyline points="30,52 45,66 72,36" fill="none" stroke="#ffffff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    },
    {
        id: "bolt",
        label: "Bolt",
        svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><polygon points="58,6 20,56 48,56 40,94 80,44 52,44" fill="#eab308" stroke="#a16207" stroke-width="4" stroke-linejoin="round"/></svg>',
    },
    {
        id: "bubble",
        label: "Speech",
        svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><path d="M14 20 H86 A8 8 0 0 1 94 28 V64 A8 8 0 0 1 86 72 H42 L22 88 V72 H14 A8 8 0 0 1 6 64 V28 A8 8 0 0 1 14 20 Z" fill="#ffffff" stroke="#1f2937" stroke-width="5" stroke-linejoin="round"/></svg>',
    },
    {
        id: "smile",
        label: "Happy",
        svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="50" cy="50" r="42" fill="#fde047" stroke="#ca8a04" stroke-width="4"/><circle cx="36" cy="40" r="5" fill="#1f2937"/><circle cx="64" cy="40" r="5" fill="#1f2937"/><path d="M32 58 Q50 76 68 58" fill="none" stroke="#1f2937" stroke-width="6" stroke-linecap="round"/></svg>',
    },
    {
        id: "cool",
        label: "Cool",
        svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="50" cy="50" r="42" fill="#fde047" stroke="#ca8a04" stroke-width="4"/><rect x="20" y="34" width="26" height="16" rx="4" fill="#111827"/><rect x="54" y="34" width="26" height="16" rx="4" fill="#111827"/><line x1="46" y1="40" x2="54" y2="40" stroke="#111827" stroke-width="4"/><path d="M34 64 Q50 74 66 64" fill="none" stroke="#1f2937" stroke-width="5" stroke-linecap="round"/></svg>',
    },
    {
        id: "ribbon",
        label: "100% Badge",
        svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="50" cy="50" r="42" fill="#6366f1" stroke="#3730a3" stroke-width="4"/><text x="50" y="59" text-anchor="middle" font-family="Arial,sans-serif" font-weight="bold" font-size="28" fill="#ffffff">100%</text></svg>',
    },
    {
        id: "arrow",
        label: "Arrow",
        svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><polygon points="10,38 56,38 56,18 92,50 56,82 56,62 10,62" fill="#ec4899" stroke="#9d174d" stroke-width="4" stroke-linejoin="round"/></svg>',
    },
];

// --- Panel Templates ---
const filtersHTML = `
    <h3 class="font-bold text-gray-900 mb-4 flex items-center gap-2"><i class="fa-solid fa-wand-magic-sparkles text-purple-600"></i> Filters &amp; Adjustments</h3>
    <div class="space-y-4">
        <div class="grid grid-cols-2 gap-2">
            <button onclick="applyFilter('none')" data-filter="none" class="filter-preset-btn py-2 px-3 rounded-lg border border-gray-200 bg-white hover:border-purple-500 text-sm font-medium transition-all">Original</button>
            <button onclick="applyFilter('grayscale')" data-filter="grayscale" class="filter-preset-btn py-2 px-3 rounded-lg border border-gray-200 bg-white hover:border-purple-500 text-sm font-medium transition-all">Grayscale</button>
            <button onclick="applyFilter('sepia')" data-filter="sepia" class="filter-preset-btn py-2 px-3 rounded-lg border border-gray-200 bg-white hover:border-purple-500 text-sm font-medium transition-all">Sepia</button>
            <button onclick="applyFilter('invert')" data-filter="invert" class="filter-preset-btn py-2 px-3 rounded-lg border border-gray-200 bg-white hover:border-purple-500 text-sm font-medium transition-all">Invert</button>
        </div>
        <hr class="border-gray-200" />
        <div class="space-y-3">
            <div>
                <div class="flex justify-between text-xs mb-1">
                    <label for="filterBrightness" class="font-semibold text-gray-500 uppercase">Brightness</label>
                    <span id="brightnessVal" class="text-purple-600 font-bold">0</span>
                </div>
                <input type="range" id="filterBrightness" min="-1" max="1" step="0.05" value="0" class="w-full accent-purple-600" oninput="onAdjustmentInput('brightness', this.value)" onchange="pushHistory()" />
            </div>
            <div>
                <div class="flex justify-between text-xs mb-1">
                    <label for="filterContrast" class="font-semibold text-gray-500 uppercase">Contrast</label>
                    <span id="contrastVal" class="text-purple-600 font-bold">0</span>
                </div>
                <input type="range" id="filterContrast" min="-1" max="1" step="0.05" value="0" class="w-full accent-purple-600" oninput="onAdjustmentInput('contrast', this.value)" onchange="pushHistory()" />
            </div>
            <div>
                <div class="flex justify-between text-xs mb-1">
                    <label for="filterSaturation" class="font-semibold text-gray-500 uppercase">Saturation</label>
                    <span id="saturationVal" class="text-purple-600 font-bold">0</span>
                </div>
                <input type="range" id="filterSaturation" min="-1" max="1" step="0.05" value="0" class="w-full accent-purple-600" oninput="onAdjustmentInput('saturation', this.value)" onchange="pushHistory()" />
            </div>
        </div>
        <button onclick="resetAdjustments()" class="w-full py-2 px-4 rounded-lg bg-gray-100 text-gray-600 hover:bg-gray-200 text-sm font-medium transition-all">Reset All Filters</button>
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
    <h3 class="font-bold text-gray-900 mb-4 flex items-center gap-2"><i class="fa-solid fa-rotate-right text-purple-600"></i> Rotate &amp; Flip</h3>
    <div class="grid grid-cols-2 gap-3">
        <button onclick="rotateCanvas(-90)" class="py-3 bg-white border border-gray-200 rounded-xl hover:border-purple-500 hover:text-purple-600 flex flex-col items-center justify-center gap-1">
            <i class="fa-solid fa-rotate-left"></i> <span class="text-xs">Left 90&deg;</span>
        </button>
        <button onclick="rotateCanvas(90)" class="py-3 bg-white border border-gray-200 rounded-xl hover:border-purple-500 hover:text-purple-600 flex flex-col items-center justify-center gap-1">
            <i class="fa-solid fa-rotate-right"></i> <span class="text-xs">Right 90&deg;</span>
        </button>
        <button onclick="rotateCanvas(180)" class="col-span-2 py-2.5 bg-white border border-gray-200 rounded-xl hover:border-purple-500 hover:text-purple-600 flex items-center justify-center gap-2 text-xs font-medium">
            <i class="fa-solid fa-arrows-rotate"></i> Rotate 180&deg;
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
                <label for="resizeWidth" class="text-xs font-semibold text-gray-500 uppercase">Width</label>
                <input type="number" id="resizeWidth" min="1" class="w-full p-2 border border-gray-200 rounded text-sm" oninput="onResizeInput('w')" />
            </div>
            <div class="flex-1">
                <label for="resizeHeight" class="text-xs font-semibold text-gray-500 uppercase">Height</label>
                <input type="number" id="resizeHeight" min="1" class="w-full p-2 border border-gray-200 rounded text-sm" oninput="onResizeInput('h')" />
            </div>
        </div>
        <div class="flex items-center gap-2">
            <input type="checkbox" id="resizeLock" checked class="text-purple-600 focus:ring-purple-500 rounded" />
            <label for="resizeLock" class="text-sm text-gray-600">Maintain Aspect Ratio</label>
        </div>
        <button onclick="applyResize()" class="w-full py-2 bg-purple-600 text-white rounded-lg font-bold hover:bg-purple-700 transition-colors shadow-lg shadow-purple-500/30">Apply Resize</button>
    </div>
`;

const drawHTML = `
    <h3 class="font-bold text-gray-900 mb-4 flex items-center gap-2"><i class="fa-solid fa-paintbrush text-purple-600"></i> Drawing</h3>
    <div class="space-y-4">
        <div>
            <label for="brushColor" class="block text-xs font-semibold text-gray-500 uppercase mb-1">Brush Color</label>
            <input type="color" id="brushColor" value="#9333ea" class="w-full h-10 rounded cursor-pointer" onchange="updateBrush()" />
        </div>
        <div>
            <div class="flex justify-between text-xs mb-1">
                <label for="brushSize" class="font-semibold text-gray-500 uppercase">Brush Size</label>
                <span id="brushSizeVal" class="text-purple-600 font-bold">5px</span>
            </div>
            <input type="range" id="brushSize" min="1" max="50" value="5" class="w-full accent-purple-600" oninput="updateBrush()" />
        </div>
        <div class="flex items-center gap-2 mt-4">
            <input type="checkbox" id="drawingModeToggle" class="w-5 h-5 text-purple-600 rounded focus:ring-purple-500 border-gray-300" onchange="toggleDrawing(this.checked)" />
            <label for="drawingModeToggle" class="font-medium text-gray-700">Enable Drawing</label>
        </div>
    </div>
`;

const textHTML = `
    <h3 class="font-bold text-gray-900 mb-4 flex items-center gap-2"><i class="fa-solid fa-font text-purple-600"></i> Text</h3>
    <div class="space-y-4">
        <div>
            <label for="newTextVal" class="block text-xs font-semibold text-gray-500 uppercase mb-1">Text Content</label>
            <input type="text" id="newTextVal" placeholder="Enter text..." class="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:border-purple-500 outline-none" />
        </div>
        <div class="flex gap-3">
            <div class="flex-1">
                <label for="textColorInput" class="block text-xs font-semibold text-gray-500 uppercase mb-1">Color</label>
                <input type="color" id="textColorInput" value="#000000" class="w-full h-9 rounded cursor-pointer" oninput="onTextStyleChange('fill', this.value)" onchange="pushHistory()" />
            </div>
            <div class="flex-1">
                <label for="textSizeInput" class="block text-xs font-semibold text-gray-500 uppercase mb-1">Size (<span id="textSizeVal">32</span>px)</label>
                <input type="range" id="textSizeInput" min="12" max="120" value="32" class="w-full accent-purple-600 mt-2" oninput="onTextStyleChange('fontSize', parseInt(this.value, 10))" onchange="pushHistory()" />
            </div>
        </div>
        <div>
            <label for="textFontSelect" class="block text-xs font-semibold text-gray-500 uppercase mb-1">Font Family</label>
            <select id="textFontSelect" class="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:border-purple-500 outline-none" onchange="onTextStyleChange('fontFamily', this.value); pushHistory();">
                <option value="Inter, sans-serif">Inter</option>
                <option value="Outfit, sans-serif">Outfit</option>
                <option value="Arial, sans-serif">Arial</option>
                <option value="Georgia, serif">Georgia</option>
                <option value="Impact, sans-serif">Impact</option>
                <option value="'Courier New', monospace">Courier New</option>
            </select>
        </div>
        <button onclick="addNewText()" class="w-full py-2 bg-purple-600 text-white rounded-lg text-sm font-semibold hover:bg-purple-700 transition-colors">Add Text to Canvas</button>
    </div>
`;

const frameHTML = `
    <h3 class="font-bold text-gray-900 mb-4 flex items-center gap-2"><i class="fa-regular fa-square text-purple-600"></i> Frames</h3>
    <div class="space-y-4">
        <div class="grid grid-cols-2 gap-2">
            <button onclick="applyFramePreset(0, '#ffffff', 0)" class="py-2 px-3 bg-white border border-gray-200 rounded-lg text-xs font-medium hover:border-purple-500">None</button>
            <button onclick="applyFramePreset(16, '#ffffff', 0)" class="py-2 px-3 bg-white border border-gray-200 rounded-lg text-xs font-medium hover:border-purple-500">Classic White</button>
            <button onclick="applyFramePreset(16, '#111827', 0)" class="py-2 px-3 bg-white border border-gray-200 rounded-lg text-xs font-medium hover:border-purple-500">Classic Black</button>
            <button onclick="applyFramePreset(14, '#ffffff', 28)" class="py-2 px-3 bg-white border border-gray-200 rounded-lg text-xs font-medium hover:border-purple-500">Rounded</button>
        </div>
        <div>
            <div class="flex justify-between text-xs mb-1">
                <label for="frameWidth" class="font-semibold text-gray-500 uppercase">Border Width</label>
                <span id="frameWidthVal" class="text-purple-600 font-bold">0px</span>
            </div>
            <input type="range" id="frameWidth" min="0" max="50" step="1" value="0" class="w-full accent-purple-600" oninput="onFrameInput('width', parseInt(this.value, 10))" onchange="pushHistory()" />
        </div>
        <div>
            <label for="frameColor" class="block text-xs font-semibold text-gray-500 uppercase mb-1">Border Color</label>
            <input type="color" id="frameColor" value="#ffffff" class="w-full h-9 rounded cursor-pointer" oninput="onFrameInput('color', this.value)" onchange="pushHistory()" />
        </div>
        <div>
            <div class="flex justify-between text-xs mb-1">
                <label for="frameRadius" class="font-semibold text-gray-500 uppercase">Corner Radius</label>
                <span id="frameRadiusVal" class="text-purple-600 font-bold">0px</span>
            </div>
            <input type="range" id="frameRadius" min="0" max="60" step="2" value="0" class="w-full accent-purple-600" oninput="onFrameInput('radius', parseInt(this.value, 10))" onchange="pushHistory()" />
        </div>
    </div>
`;

const stickerHTML = `
    <h3 class="font-bold text-gray-900 mb-4 flex items-center gap-2"><i class="fa-regular fa-face-smile text-purple-600"></i> Stickers</h3>
    <p class="text-xs text-gray-500 mb-3">Click a sticker to add it to your photo. Drag corners to resize or rotate.</p>
    <div id="stickerGrid" class="grid grid-cols-3 gap-2"></div>
`;

// --- Init & Events ---
fileInput.addEventListener("change", (e) => {
    if (e.target.files?.length) handleImageFile(e.target.files[0]);
});
btnReset.addEventListener("click", resetEditor);
btnSave.addEventListener("click", saveImage);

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
    if (e.dataTransfer.files?.length) {
        handleImageFile(e.dataTransfer.files[0]);
    }
});

window.BangUtils?.UIManager?.setupPasteImage((files) => {
    if (files.length) handleImageFile(files[0]);
});

document.addEventListener("keydown", (e) => {
    if (workspaceView.classList.contains("hidden")) return;
    const target = e.target;
    const isInput = target instanceof HTMLElement && (
        target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.tagName === "SELECT" ||
        target.isContentEditable
    );
    if (isInput) return;

    const activeObj = canvas?.getActiveObject();
    if (activeObj && activeObj.isEditing) return;

    const mod = e.ctrlKey || e.metaKey;
    if (mod && e.key.toLowerCase() === "z" && !e.shiftKey) {
        e.preventDefault();
        undo();
    } else if (mod && (e.key.toLowerCase() === "y" || (e.key.toLowerCase() === "z" && e.shiftKey))) {
        e.preventDefault();
        redo();
    } else if (e.key === "Delete" || e.key === "Backspace") {
        if (canvas && canvas.getActiveObjects().length) {
            e.preventDefault();
            deleteActive();
        }
    }
});

function handleImageFile(file) {
    if (!isValidImageFile(file)) {
        window.BangUtils?.UIManager?.showToast("Please select a valid image file (JPG, PNG, WebP, or GIF).", "error");
        return;
    }
    initCanvas(file);
}

function resetEditor() {
    cancelCrop(false);
    if (canvas) {
        canvas.dispose();
        canvas = null;
    }
    originalFile = null;
    exportWidth = 0;
    exportHeight = 0;
    currentMode = "filter";
    filterState = { preset: "none", brightness: 0, contrast: 0, saturation: 0 };
    frameState = { width: 0, color: "#ffffff", radius: 0 };
    historyStack = [];
    historyIndex = -1;
    updateHistoryButtons();

    fileInput.value = "";
    if (exportFormatSelect) exportFormatSelect.value = "auto";
    if (downloadLink.href && downloadLink.href.startsWith("blob:")) {
        URL.revokeObjectURL(downloadLink.href);
    }
    downloadLink.removeAttribute("href");
    downloadLink.classList.add("hidden");
    btnSave.classList.remove("hidden");
    btnSave.disabled = false;
    btnSave.innerHTML = '<span id="btnText">Save Image</span> <i class="fa-solid fa-floppy-disk"></i>';

    panelContent.innerHTML = "";
    workspaceView.classList.add("hidden");
    uploadView.classList.remove("hidden");
}

async function initCanvas(file) {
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
            filterState = { preset: "none", brightness: 0, contrast: 0, saturation: 0 };
            frameState = { width: 0, color: "#ffffff", radius: 0 };

            const onCanvasMutate = () => {
                markDirty();
                if (!isRestoringHistory) pushHistory();
            };

            canvas.on("object:added", onCanvasMutate);
            canvas.on("object:modified", onCanvasMutate);
            canvas.on("object:removed", onCanvasMutate);
            canvas.on("path:created", onCanvasMutate);
            canvas.on("text:changed", onCanvasMutate);
            canvas.on("selection:created", syncTextControlsFromSelection);
            canvas.on("selection:updated", syncTextControlsFromSelection);

            canvas.requestRenderAll();
            resetHistory();
            markDirty();
            setMode("filter");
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
    document.querySelectorAll(".tool-btn").forEach((b) => {
        b.classList.remove("text-purple-600", "bg-purple-50", "ring-2", "ring-purple-100");
        b.classList.add("text-gray-500");
    });

    const activeBtn = document.querySelector(`.tool-btn[data-mode="${mode}"]`);
    if (activeBtn) {
        activeBtn.classList.remove("text-gray-500");
        activeBtn.classList.add("text-purple-600", "bg-purple-50", "ring-2", "ring-purple-100");
    }

    if (canvas) canvas.isDrawingMode = false;

    if (mode === "filter") panelContent.innerHTML = filtersHTML;
    if (mode === "draw") panelContent.innerHTML = drawHTML;
    if (mode === "text") panelContent.innerHTML = textHTML;
    if (mode === "frame") panelContent.innerHTML = frameHTML;
    if (mode === "sticker") {
        panelContent.innerHTML = stickerHTML;
        renderStickerGrid();
    }
    if (mode === "crop") {
        panelContent.innerHTML = cropHTML;
        startCrop();
    }
    if (mode === "rotate") panelContent.innerHTML = rotateHTML;
    if (mode === "resize") panelContent.innerHTML = resizeHTML;

    syncCurrentModeUI();
}

function syncCurrentModeUI() {
    if (currentMode === "filter") {
        document.querySelectorAll(".filter-preset-btn").forEach((btn) => {
            const active = btn.dataset.filter === filterState.preset;
            btn.classList.toggle("border-purple-500", active);
            btn.classList.toggle("bg-purple-50", active);
            btn.classList.toggle("text-purple-700", active);
        });
        const bEl = document.getElementById("filterBrightness");
        const cEl = document.getElementById("filterContrast");
        const sEl = document.getElementById("filterSaturation");
        if (bEl) {
            bEl.value = filterState.brightness;
            document.getElementById("brightnessVal").textContent = Math.round(filterState.brightness * 100);
        }
        if (cEl) {
            cEl.value = filterState.contrast;
            document.getElementById("contrastVal").textContent = Math.round(filterState.contrast * 100);
        }
        if (sEl) {
            sEl.value = filterState.saturation;
            document.getElementById("saturationVal").textContent = Math.round(filterState.saturation * 100);
        }
    } else if (currentMode === "resize") {
        const wEl = document.getElementById("resizeWidth");
        const hEl = document.getElementById("resizeHeight");
        if (wEl) wEl.value = Math.round(exportWidth);
        if (hEl) hEl.value = Math.round(exportHeight);
    } else if (currentMode === "frame") {
        const wEl = document.getElementById("frameWidth");
        const cEl = document.getElementById("frameColor");
        const rEl = document.getElementById("frameRadius");
        if (wEl) {
            wEl.value = frameState.width;
            document.getElementById("frameWidthVal").textContent = `${frameState.width}px`;
        }
        if (cEl) cEl.value = frameState.color;
        if (rEl) {
            rEl.value = frameState.radius;
            document.getElementById("frameRadiusVal").textContent = `${frameState.radius}px`;
        }
    } else if (currentMode === "text") {
        syncTextControlsFromSelection();
    }
}

// --- Filters & Adjustments ---
function rebuildFilters() {
    const img = canvas?.backgroundImage;
    if (!img) return;
    img.filters = [];
    if (filterState.preset === "grayscale") img.filters.push(new fabric.filters.Grayscale());
    if (filterState.preset === "sepia") img.filters.push(new fabric.filters.Sepia());
    if (filterState.preset === "invert") img.filters.push(new fabric.filters.Invert());
    if (filterState.brightness !== 0) img.filters.push(new fabric.filters.Brightness({ brightness: filterState.brightness }));
    if (filterState.contrast !== 0) img.filters.push(new fabric.filters.Contrast({ contrast: filterState.contrast }));
    if (filterState.saturation !== 0) img.filters.push(new fabric.filters.Saturation({ saturation: filterState.saturation }));
    img.applyFilters();
    canvas.requestRenderAll();
    markDirty();
}

function applyFilter(type) {
    filterState.preset = type;
    rebuildFilters();
    syncCurrentModeUI();
    pushHistory();
}

function onAdjustmentInput(key, value) {
    filterState[key] = parseFloat(value) || 0;
    rebuildFilters();
    syncCurrentModeUI();
}

function resetAdjustments() {
    filterState = { preset: "none", brightness: 0, contrast: 0, saturation: 0 };
    rebuildFilters();
    syncCurrentModeUI();
    pushHistory();
}

// --- Drawing ---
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
    const colorEl = document.getElementById("brushColor");
    const sizeEl = document.getElementById("brushSize");
    const sizeValEl = document.getElementById("brushSizeVal");
    const size = parseInt(sizeEl?.value, 10) || 5;
    if (sizeValEl) sizeValEl.textContent = `${size}px`;
    canvas.freeDrawingBrush.color = colorEl?.value || "#9333ea";
    canvas.freeDrawingBrush.width = size;
}

// --- Text ---
function syncTextControlsFromSelection() {
    const obj = canvas?.getActiveObject();
    const isText = obj && (obj.type === "i-text" || obj.type === "textbox" || obj.type === "text");
    if (isText) {
        textDefaults = {
            color: typeof obj.fill === "string" ? obj.fill : textDefaults.color,
            fontSize: obj.fontSize || textDefaults.fontSize,
            fontFamily: obj.fontFamily || textDefaults.fontFamily,
        };
    }
    const cEl = document.getElementById("textColorInput");
    const sEl = document.getElementById("textSizeInput");
    const svEl = document.getElementById("textSizeVal");
    const fEl = document.getElementById("textFontSelect");
    if (cEl) cEl.value = textDefaults.color;
    if (sEl) sEl.value = textDefaults.fontSize;
    if (svEl) svEl.textContent = textDefaults.fontSize;
    if (fEl) fEl.value = textDefaults.fontFamily;
}

function onTextStyleChange(prop, value) {
    if (prop === "fill") textDefaults.color = value;
    if (prop === "fontSize") {
        textDefaults.fontSize = value;
        const svEl = document.getElementById("textSizeVal");
        if (svEl) svEl.textContent = value;
    }
    if (prop === "fontFamily") textDefaults.fontFamily = value;

    const obj = canvas?.getActiveObject();
    if (obj && (obj.type === "i-text" || obj.type === "textbox" || obj.type === "text")) {
        obj.set(prop, value);
        obj.setCoords();
        canvas.requestRenderAll();
        markDirty();
    }
}

function addNewText() {
    if (!canvas) return;
    const val = document.getElementById("newTextVal")?.value || "Text";
    const color = document.getElementById("textColorInput")?.value || textDefaults.color;
    const fontSize = parseInt(document.getElementById("textSizeInput")?.value, 10) || textDefaults.fontSize;
    const fontFamily = document.getElementById("textFontSelect")?.value || textDefaults.fontFamily;

    const text = new fabric.IText(val, {
        left: canvas.width / 2,
        top: canvas.height / 2,
        originX: "center",
        originY: "center",
        fontSize,
        fill: color,
        fontFamily,
    });
    canvas.add(text);
    canvas.setActiveObject(text);
    canvas.requestRenderAll();
    markDirty();
}

function deleteActive() {
    if (!canvas) return;
    const active = canvas.getActiveObjects().filter((o) => !isFrameObject(o));
    if (!active.length) return;
    isRestoringHistory = true;
    active.forEach((obj) => canvas.remove(obj));
    canvas.discardActiveObject();
    canvas.requestRenderAll();
    isRestoringHistory = false;
    markDirty();
    pushHistory();
}

// --- Frames ---
function isFrameObject(obj) {
    return Boolean(obj && obj.type === "rect" && obj.selectable === false && obj.evented === false && obj.fill === "transparent");
}

function applyFrameOverlay(recordHistory = false) {
    if (!canvas) return;
    const prevRestoring = isRestoringHistory;
    isRestoringHistory = true;
    try {
        canvas.getObjects().filter(isFrameObject).forEach((o) => canvas.remove(o));

        if (frameState.radius > 0) {
            canvas.clipPath = new fabric.Rect({
                left: 0,
                top: 0,
                width: canvas.width,
                height: canvas.height,
                rx: frameState.radius,
                ry: frameState.radius,
                originX: "left",
                originY: "top",
            });
        } else {
            canvas.clipPath = null;
        }

        if (frameState.width > 0) {
            const bw = Math.min(frameState.width, Math.floor(Math.min(canvas.width, canvas.height) / 3));
            const rect = new fabric.Rect({
                left: bw / 2,
                top: bw / 2,
                width: Math.max(1, canvas.width - bw),
                height: Math.max(1, canvas.height - bw),
                rx: frameState.radius,
                ry: frameState.radius,
                fill: "transparent",
                stroke: frameState.color,
                strokeWidth: bw,
                selectable: false,
                evented: false,
                originX: "left",
                originY: "top",
            });
            canvas.add(rect);
            canvas.bringObjectToFront(rect);
        }

        canvas.requestRenderAll();
        markDirty();
    } finally {
        isRestoringHistory = prevRestoring;
    }
    if (recordHistory) pushHistory();
}

function onFrameInput(prop, value) {
    frameState[prop] = value;
    syncCurrentModeUI();
    applyFrameOverlay(false);
}

function applyFramePreset(width, color, radius) {
    frameState = { width, color, radius };
    syncCurrentModeUI();
    applyFrameOverlay(true);
}

// --- Stickers ---
function renderStickerGrid() {
    const grid = document.getElementById("stickerGrid");
    if (!grid) return;
    grid.textContent = "";
    STICKERS.forEach((sticker) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "p-2.5 bg-white border border-gray-200 rounded-xl hover:border-purple-500 hover:bg-purple-50 transition-all flex flex-col items-center justify-center gap-1";
        btn.setAttribute("aria-label", `Add ${sticker.label} sticker`);
        btn.title = sticker.label;

        const img = document.createElement("img");
        img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(sticker.svg)}`;
        img.alt = sticker.label;
        img.className = "w-10 h-10 object-contain pointer-events-none";

        btn.appendChild(img);
        btn.addEventListener("click", () => addSticker(sticker));
        grid.appendChild(btn);
    });
}

async function addSticker(sticker) {
    if (!canvas) return;
    try {
        const dataUrl = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(sticker.svg)}`;
        const img = await fabric.FabricImage.fromURL(dataUrl);
        const targetSize = Math.max(48, Math.round(Math.min(canvas.width, canvas.height) * 0.2));
        img.scaleToWidth(targetSize);
        img.set({
            left: canvas.width / 2,
            top: canvas.height / 2,
            originX: "center",
            originY: "center",
        });
        canvas.add(img);
        if (frameState.width > 0) {
            const frameObj = canvas.getObjects().find(isFrameObject);
            if (frameObj) canvas.bringObjectToFront(frameObj);
        }
        canvas.setActiveObject(img);
        canvas.requestRenderAll();
        markDirty();
    } catch (err) {
        console.error("Failed to add sticker:", err);
        window.BangUtils?.UIManager?.showToast("Failed to add sticker.", "error");
    }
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
    cropperImage.removeAttribute("src");
    cropperContainer.classList.add("hidden");
    btnSave.disabled = false;
    if (switchToFilter && currentMode === "crop") {
        currentMode = "";
        setMode("filter");
    }
}

async function applyCrop() {
    if (!cropper || !canvas) return;
    btnSave.disabled = true;
    isRestoringHistory = true;
    try {
        const croppedCanvas = cropper.getCroppedCanvas();
        if (!croppedCanvas) {
            throw new Error("Could not generate cropped image.");
        }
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
        filterState = { preset: "none", brightness: 0, contrast: 0, saturation: 0 };
        frameState = { width: 0, color: "#ffffff", radius: 0 };
        canvas.clipPath = null;
        canvas.requestRenderAll();

        cancelCrop(false);
        setMode("filter");
        markDirty();
    } catch (err) {
        console.error("Crop failed:", err);
        window.BangUtils?.UIManager?.showToast(err.message || "Failed to apply crop.", "error");
    } finally {
        isRestoringHistory = false;
        btnSave.disabled = false;
        pushHistory();
    }
}

// --- Rotation Logic ---
function rotateCanvas(angle) {
    const bg = canvas?.backgroundImage;
    if (!bg) return;

    const oldW = canvas.width;
    const oldH = canvas.height;
    const normAngle = ((angle % 360) + 360) % 360;
    const isQuarterTurn = normAngle === 90 || normAngle === 270;

    if (isQuarterTurn) {
        const prevExportW = exportWidth;
        exportWidth = exportHeight;
        exportHeight = prevExportW;
    }

    const newScale = getPreviewFitScale(exportWidth, exportHeight);
    const newW = Math.max(1, Math.round(exportWidth * newScale));
    const newH = Math.max(1, Math.round(exportHeight * newScale));
    const s = isQuarterTurn
        ? (oldH ? newW / oldH : 1)
        : (oldW ? newW / oldW : 1);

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

    canvas.getObjects().filter((obj) => !isFrameObject(obj)).forEach((obj) => {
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
    applyFrameOverlay(false);
    canvas.requestRenderAll();
    markDirty();
    pushHistory();
}

function flipCanvas(axis) {
    const bg = canvas?.backgroundImage;
    if (!bg) return;

    if (axis === "X") bg.set("flipX", !bg.flipX);
    if (axis === "Y") bg.set("flipY", !bg.flipY);

    canvas.getObjects().filter((obj) => !isFrameObject(obj)).forEach((obj) => {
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
    pushHistory();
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
    canvas.getObjects().filter((obj) => !isFrameObject(obj)).forEach((obj) => {
        obj.set({
            left: obj.left * rx,
            top: obj.top * ry,
            scaleX: (obj.scaleX || 1) * rx,
            scaleY: (obj.scaleY || 1) * ry,
        });
        obj.setCoords();
    });

    canvas.setDimensions({ width: newCanvasW, height: newCanvasH });
    applyFrameOverlay(false);
    canvas.requestRenderAll();
    markDirty();
    pushHistory();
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

    const prevBgColor = canvas.backgroundColor;
    let appliedWhiteBg = false;
    try {
        const multiplier = exportWidth && canvas.width ? exportWidth / canvas.width : 1;
        const { format, ext } = getOutputFormat();

        if (format === "jpeg") {
            canvas.backgroundColor = "#ffffff";
            canvas.renderAll();
            appliedWhiteBg = true;
        }

        const dataURL = canvas.toDataURL({
            format,
            quality: 0.92,
            multiplier,
        });

        downloadLink.href = dataURL;
        downloadLink.download = buildDownloadName("edited_", originalFile?.name, ext);

        btnSave.classList.add("hidden");
        downloadLink.classList.remove("hidden");
    } catch (err) {
        console.error("Failed to save image:", err);
        window.BangUtils?.UIManager?.showToast(err.message || "Failed to export image.", "error");
    } finally {
        if (appliedWhiteBg) {
            canvas.backgroundColor = prevBgColor || "";
            canvas.renderAll();
        }
        btnSave.disabled = false;
        btnSave.innerHTML = '<span id="btnText">Save Image</span> <i class="fa-solid fa-floppy-disk"></i>';
    }
}

if (exportFormatSelect) {
    exportFormatSelect.addEventListener("change", markDirty);
}

// Expose functions for inline HTML template event handlers
window.setMode = setMode;
window.undo = undo;
window.redo = redo;
window.pushHistory = pushHistory;
window.applyFilter = applyFilter;
window.onAdjustmentInput = onAdjustmentInput;
window.resetAdjustments = resetAdjustments;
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
window.onTextStyleChange = onTextStyleChange;
window.applyFramePreset = applyFramePreset;
window.onFrameInput = onFrameInput;
window.deleteActive = deleteActive;
