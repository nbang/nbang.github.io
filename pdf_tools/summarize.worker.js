import { pipeline, env, LogLevel } from 'https://cdn.jsdelivr.net/npm/@huggingface/transformers@4';

// Configuration
env.allowLocalModels = false;
env.useBrowserCache = true;
env.logLevel = LogLevel.WARNING;

const MODEL_CONFIGS = {
    'Xenova/distilbart-cnn-6-6':                       { task: 'summarization',        dtype: 'q8',    device: 'wasm',   chunkChars: 2800 },
    'onnx-community/LFM2.5-350M-ONNX':                 { task: 'text-generation',      dtype: 'q4',    device: 'webgpu', chunkChars: 8000 },
    'HuggingFaceTB/SmolLM2-360M-Instruct':             { task: 'text-generation',      dtype: 'q4f16', device: 'webgpu', chunkChars: 8000 },
    'onnx-community/Falcon-H1-Tiny-90M-Instruct-ONNX': { task: 'text-generation',      dtype: 'q4f16', device: 'webgpu', chunkChars: 8000 },
    'onnx-community/Bonsai-1.7B-ONNX':                 { task: 'text-generation',      dtype: 'q1',    device: 'webgpu', chunkChars: 8000 },
    'Xenova/LaMini-Flan-T5-248M':                      { task: 'text2text-generation', dtype: 'q8',    device: 'wasm',   chunkChars: 1800 },
};

const DEFAULT_MODEL_CONFIG = { task: 'summarization', dtype: 'q8', device: 'wasm', chunkChars: 2800 };

const LENGTH_PRESETS = {
    short:  { max: 100, min: 20 },
    medium: { max: 200, min: 50 },
    long:   { max: 450, min: 120 },
};

let activeModelId = null;
let summarizer = null;

function splitOversizedSegment(segment, maxChars) {
    const pieces = [];
    const sentences = segment.split(/(?<=[.!?])\s+/);
    let current = '';

    const pushCurrent = () => {
        if (current.trim()) pieces.push(current.trim());
        current = '';
    };

    for (const sentence of sentences) {
        if (sentence.length <= maxChars) {
            if (!current) {
                current = sentence;
            } else if (current.length + 1 + sentence.length <= maxChars) {
                current += ' ' + sentence;
            } else {
                pushCurrent();
                current = sentence;
            }
            continue;
        }

        // Single sentence exceeds maxChars — split on word boundaries
        pushCurrent();
        const words = sentence.split(/\s+/);
        for (const word of words) {
            if (word.length > maxChars) {
                pushCurrent();
                for (let i = 0; i < word.length; i += maxChars) {
                    pieces.push(word.slice(i, i + maxChars));
                }
            } else if (!current) {
                current = word;
            } else if (current.length + 1 + word.length <= maxChars) {
                current += ' ' + word;
            } else {
                pushCurrent();
                current = word;
            }
        }
    }

    pushCurrent();
    return pieces;
}

function splitIntoChunks(text, maxChars) {
    const cleaned = String(text || '').trim();
    if (!cleaned) return [];
    if (cleaned.length <= maxChars) return [cleaned];

    const paragraphs = cleaned.split(/\n+/).map(p => p.trim()).filter(Boolean);
    const chunks = [];
    let current = '';

    for (const para of paragraphs) {
        if (para.length > maxChars) {
            if (current) {
                chunks.push(current);
                current = '';
            }
            const subParts = splitOversizedSegment(para, maxChars);
            chunks.push(...subParts);
            continue;
        }

        if (!current) {
            current = para;
        } else if (current.length + 2 + para.length <= maxChars) {
            current += '\n\n' + para;
        } else {
            chunks.push(current);
            current = para;
        }
    }

    if (current) chunks.push(current);
    return chunks;
}

async function ensureModel(modelId, hasWebGPU) {
    if (summarizer && activeModelId === modelId) return summarizer;

    if (summarizer?.dispose) {
        try { await summarizer.dispose(); } catch { /* ignore */ }
    }
    summarizer = null;
    activeModelId = null;

    const cfg = MODEL_CONFIGS[modelId] || DEFAULT_MODEL_CONFIG;
    const device = cfg.device === 'webgpu' && hasWebGPU ? 'webgpu' : 'wasm';

    self.postMessage({ type: 'model_loading', modelId });

    const progressCallback = (data) => {
        self.postMessage({
            type: 'model_progress',
            data: {
                status: data.status,
                file: data.file,
                progress: data.progress,
            },
        });
    };

    try {
        summarizer = await pipeline(cfg.task, modelId, {
            device,
            dtype: cfg.dtype,
            progress_callback: progressCallback,
        });
    } catch (err) {
        if (device === 'webgpu') {
            self.postMessage({ type: 'status', text: 'WebGPU unavailable for this model, falling back to WASM...' });
            summarizer = await pipeline(cfg.task, modelId, {
                device: 'wasm',
                dtype: cfg.dtype,
                progress_callback: progressCallback,
            });
        } else {
            throw err;
        }
    }

    activeModelId = modelId;
    return summarizer;
}

async function summarizeChat(text, instruction, maxNewTokens) {
    const messages = [
        { role: 'system', content: 'You are a helpful assistant that summarizes documents clearly and concisely.' },
        { role: 'user', content: `${instruction}\n\n${text}` },
    ];
    const output = await summarizer(messages, {
        max_new_tokens: maxNewTokens,
        do_sample: false,
        repetition_penalty: 1.15,
    });
    const gen = output[0]?.generated_text;
    const result = Array.isArray(gen) ? (gen.at(-1)?.content || '') : String(gen || '');
    return result.trim();
}

async function summarizeSeq2Seq(text, maxNewTokens, minNewTokens, task) {
    const inputText = task === 'text2text-generation' ? `Summarize: ${text}` : text;
    const approxTokens = Math.max(10, Math.floor(text.length / 4));
    const safeMin = Math.min(minNewTokens, Math.max(5, Math.floor(approxTokens * 0.4)));
    const output = await summarizer(inputText, {
        max_new_tokens: maxNewTokens,
        min_new_tokens: safeMin,
        truncation: true,
        repetition_penalty: 1.15,
    });
    return String(output[0]?.summary_text ?? output[0]?.generated_text ?? '').trim();
}

async function runSingleSummary(text, cfg, preset, instruction) {
    if (cfg.task === 'text-generation') {
        return summarizeChat(text, instruction, preset.max);
    }
    return summarizeSeq2Seq(text, preset.max, preset.min, cfg.task);
}

async function runMapReduce(text, modelId, lengthSetting, hasWebGPU) {
    const cfg = MODEL_CONFIGS[modelId] || DEFAULT_MODEL_CONFIG;
    await ensureModel(modelId, hasWebGPU);

    const finalPreset = LENGTH_PRESETS[lengthSetting] || LENGTH_PRESETS.medium;
    const mapPreset = LENGTH_PRESETS.short;
    const chunkChars = cfg.chunkChars;
    const chunks = splitIntoChunks(text, chunkChars);

    if (chunks.length === 0) {
        return '';
    }

    if (chunks.length === 1) {
        self.postMessage({ type: 'chunk_progress', stage: 'single', current: 1, total: 1 });
        return runSingleSummary(
            chunks[0],
            cfg,
            finalPreset,
            `Summarize the following text in a ${lengthSetting} summary:`
        );
    }

    // Map phase: summarize each chunk individually
    const chunkSummaries = [];
    for (let i = 0; i < chunks.length; i++) {
        self.postMessage({
            type: 'chunk_progress',
            stage: 'map',
            current: i + 1,
            total: chunks.length,
        });
        const part = await runSingleSummary(
            chunks[i],
            cfg,
            mapPreset,
            'Summarize the key points of this excerpt concisely:'
        );
        if (part) chunkSummaries.push(part);
    }

    let combined = chunkSummaries.join('\n\n');

    // Intermediate reduce passes if combined summaries still exceed model chunk limit
    let pass = 0;
    while (combined.length > chunkChars && pass < 3) {
        pass++;
        const reduceChunks = splitIntoChunks(combined, chunkChars);
        if (reduceChunks.length <= 1) break;
        const reducedParts = [];
        for (let i = 0; i < reduceChunks.length; i++) {
            self.postMessage({
                type: 'chunk_progress',
                stage: 'reduce-pass',
                pass,
                current: i + 1,
                total: reduceChunks.length,
            });
            const part = await runSingleSummary(
                reduceChunks[i],
                cfg,
                mapPreset,
                'Condense these section summaries into a concise summary preserving key facts:'
            );
            if (part) reducedParts.push(part);
        }
        combined = reducedParts.join('\n\n');
    }

    // Final synthesis
    self.postMessage({ type: 'chunk_progress', stage: 'reduce' });
    const finalInput = combined.length > chunkChars ? combined.slice(0, chunkChars) : combined;
    return runSingleSummary(
        finalInput,
        cfg,
        finalPreset,
        `Synthesize these section summaries into one cohesive ${lengthSetting} summary:`
    );
}

self.addEventListener('message', async (event) => {
    const { type, payload } = event.data || {};

    if (type === 'dispose') {
        if (summarizer?.dispose) {
            try { await summarizer.dispose(); } catch { /* ignore */ }
        }
        summarizer = null;
        activeModelId = null;
        return;
    }

    if (type === 'summarize') {
        try {
            const { text, modelId, lengthSetting, hasWebGPU } = payload;
            const summary = await runMapReduce(text, modelId, lengthSetting, hasWebGPU);
            self.postMessage({ type: 'result', summary });
        } catch (error) {
            self.postMessage({
                type: 'error',
                message: error?.message || String(error || 'Summarization failed.'),
            });
        }
    }
});
