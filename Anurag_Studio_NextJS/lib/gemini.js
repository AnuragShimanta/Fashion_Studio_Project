// Shared Gemini client for all AI routes.
//
// Google retires model IDs and its newer models regularly return 503
// ("high demand"). Instead of failing on the first error, each request walks
// a chain of models: the configured one first, then known-good defaults.
//   - 503 / 429 / 500 / network error -> retry the same model once, then move on
//   - 404 (model retired or unknown)    -> move to the next model immediately
//   - timeout (model too slow)          -> move to the next model immediately
//   - anything else (400 bad request, 403 bad key) -> fail straight away

import { GoogleGenerativeAI, GoogleGenerativeAIAbortError } from '@google/generative-ai';
import log from './logger';

const DEFAULT_MODELS = ['gemini-3.6-flash', 'gemini-3.5-flash'];
const RETRYABLE_STATUS = new Set([429, 500, 503]);
const ATTEMPTS_PER_MODEL = 2;
const RETRY_DELAY_MS = 1000;
// Per-attempt cap so one overloaded model can't hang the request past Vercel's function limit.
const REQUEST_TIMEOUT_MS = Number(process.env.GEMINI_TIMEOUT_MS) || 40000;

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY);

function modelChain() {
    const configured = [process.env.GEMINI_MODEL, process.env.GEMINI_FALLBACK_MODEL]
        .map(m => (m || '').trim())
        .filter(Boolean);
    return [...new Set([...configured, ...DEFAULT_MODELS])];
}

function statusOf(err) {
    if (typeof err?.status === 'number') return err.status;
    const match = /\[(\d{3})[ \]]/.exec(err?.message || '');
    return match ? Number(match[1]) : null; // null = network error, no HTTP status
}

const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

/**
 * Send a prompt to Gemini and return the response text.
 * Throws the last error if every model in the chain fails.
 */
export async function generateText(prompt) {
    const models = modelChain();
    let lastError;

    for (const modelId of models) {
        const model = genAI.getGenerativeModel({ model: modelId }, { timeout: REQUEST_TIMEOUT_MS });

        for (let attempt = 1; attempt <= ATTEMPTS_PER_MODEL; attempt++) {
            try {
                const result = await model.generateContent(prompt);
                const text = result.response.text();
                if (modelId !== models[0]) {
                    log.warn('Gemini fallback model used', { model: modelId, preferred: models[0] });
                }
                return text;
            } catch (err) {
                lastError = err;
                const timedOut = err instanceof GoogleGenerativeAIAbortError;
                const status = statusOf(err);
                log.warn('Gemini request failed', { model: modelId, attempt, status, timedOut });

                if (status === 404 || timedOut) break; // retired or too slow: skip to the next one
                if (status !== null && !RETRYABLE_STATUS.has(status)) throw err;
                if (attempt < ATTEMPTS_PER_MODEL) await sleep(RETRY_DELAY_MS);
            }
        }
    }

    throw lastError;
}
