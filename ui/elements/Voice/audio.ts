import {
    DECODE_SAMPLE_RATE,
    LEVEL_CEILING_DB,
    LEVEL_FLOOR_DB,
    MAX_KNOWN_PEAKS,
    MAX_LEVELS,
    MIME_TYPES,
    STORED_PEAKS,
} from './constants';
import { RecorderError } from './types';

export interface LevelTrack {
    levels: number[];
    add: (level: number) => void;
}

export const clamp = (value: number, min = 0, max = 1) =>
    Math.min(max, Math.max(min, value));

export const formatSeconds = (seconds: number) => {
    const whole = Math.max(
        0,
        Math.floor(Number.isFinite(seconds) ? seconds : 0)
    );
    const hours = Math.floor(whole / 3600);
    const minutes = Math.floor((whole % 3600) / 60);
    const rest = String(whole % 60).padStart(2, '0');
    return hours > 0
        ? `${hours}:${String(minutes).padStart(2, '0')}:${rest}`
        : `${minutes}:${rest}`;
};

export const getLevelFromSamples = (samples: ArrayLike<number>) => {
    let sum = 0;
    for (let index = 0; index < samples.length; index += 1) {
        sum += samples[index] * samples[index];
    }
    const decibels = 20 * Math.log10(Math.sqrt(sum / samples.length) || 1e-6);
    return clamp(
        (decibels - LEVEL_FLOOR_DB) / (LEVEL_CEILING_DB - LEVEL_FLOOR_DB)
    );
};

export const resamplePeaks = (peaks: number[], count: number) => {
    if (!peaks.length || count <= 0) {
        return [];
    }
    if (peaks.length <= count) {
        return Array.from({ length: count }, (_, index) => {
            const position =
                count === 1 ? 0 : (index * (peaks.length - 1)) / (count - 1);
            const before = Math.floor(position);
            const after = Math.min(before + 1, peaks.length - 1);
            return (
                peaks[before] +
                (peaks[after] - peaks[before]) * (position - before)
            );
        });
    }
    const size = peaks.length / count;
    return Array.from({ length: count }, (_, index) =>
        Math.max(
            ...peaks.slice(
                Math.floor(index * size),
                Math.max(
                    Math.floor(index * size) + 1,
                    Math.floor((index + 1) * size)
                )
            )
        )
    );
};

export const getPeaksFromSamples = (
    samples: ArrayLike<number>,
    count = STORED_PEAKS
) => {
    const size = Math.max(1, Math.floor(samples.length / count));
    const peaks = Array.from({ length: count }, (_, index) => {
        let sum = 0;
        for (let offset = 0; offset < size; offset += 1) {
            const sample = samples[index * size + offset] ?? 0;
            sum += sample * sample;
        }
        return Math.sqrt(sum / size);
    });
    const loudest = Math.max(...peaks) || 1;
    return peaks.map((peak) => (peak / loudest) ** 0.7);
};

const getAudioContext = (): AudioContext | null => {
    const Context =
        typeof window === 'undefined'
            ? undefined
            : window.AudioContext ?? (window as any).webkitAudioContext;
    return Context ? new Context() : null;
};

const getDecoder = () => {
    const Offline =
        typeof window === 'undefined' ? undefined : window.OfflineAudioContext;
    try {
        return Offline ? new Offline(1, 1, DECODE_SAMPLE_RATE) : null;
    } catch {
        return null;
    }
};

const knownPeaks = new Map<string, number[]>();

const rememberPeaks = (src: string, peaks: number[]) => {
    if (knownPeaks.size >= MAX_KNOWN_PEAKS) {
        knownPeaks.delete(knownPeaks.keys().next().value);
    }
    knownPeaks.set(src, peaks);
};

const loadAudio = async (src: string | Blob, signal?: AbortSignal) => {
    const source = typeof src === 'string' ? await fetch(src, { signal }) : src;
    return source.arrayBuffer();
};

export const readPeaks = async (src: string | Blob, signal?: AbortSignal) => {
    const isFile = typeof src === 'string';
    if (isFile && knownPeaks.has(src)) {
        return knownPeaks.get(src);
    }
    const data = await loadAudio(src, signal);
    const context = getDecoder() ?? getAudioContext();
    if (!context) {
        throw new Error('Web Audio is not available');
    }
    try {
        const buffer = await context.decodeAudioData(data);
        const peaks = getPeaksFromSamples(buffer.getChannelData(0));
        if (isFile) {
            rememberPeaks(src, peaks);
        }
        return peaks;
    } finally {
        (context as AudioContext).close?.();
    }
};

export const createLevelTrack = (): LevelTrack => {
    const levels: number[] = [];
    let loudest = 0;
    let count = 0;
    let stride = 1;

    return {
        levels,
        add: (level) => {
            loudest = Math.max(loudest, level);
            count += 1;
            if (count < stride) {
                return;
            }
            levels.push(loudest);
            loudest = 0;
            count = 0;
            if (levels.length >= MAX_LEVELS) {
                const half = levels.length / 2;
                for (let index = 0; index < half; index += 1) {
                    levels[index] = Math.max(
                        levels[index * 2],
                        levels[index * 2 + 1]
                    );
                }
                levels.length = half;
                stride *= 2;
            }
        },
    };
};

export const createLevelMeter = (stream: MediaStream) => {
    const context = getAudioContext();
    if (!context || !stream.getAudioTracks().length) {
        context?.close();
        return { getLevel: () => 0, close: () => {} };
    }
    const source = context.createMediaStreamSource(stream);
    const analyser = context.createAnalyser();
    analyser.fftSize = 1024;
    source.connect(analyser);
    context.resume?.();
    const samples = new Float32Array(analyser.fftSize);

    return {
        getLevel: () => {
            analyser.getFloatTimeDomainData(samples);
            return getLevelFromSamples(samples);
        },
        close: () => {
            source.disconnect();
            if (context.state !== 'closed') {
                context.close();
            }
        },
    };
};

export const getMimeType = (mimeTypes = MIME_TYPES) =>
    mimeTypes.find((type) => MediaRecorder.isTypeSupported?.(type)) ?? '';

export const canRecord = () =>
    typeof MediaRecorder !== 'undefined' &&
    typeof navigator !== 'undefined' &&
    !!navigator.mediaDevices?.getUserMedia;

export const getRecorderError = (error: unknown): RecorderError => {
    const name = (error as DOMException)?.name;
    if (name === 'NotAllowedError' || name === 'SecurityError') {
        return 'denied';
    }
    if (name === 'NotFoundError' || name === 'OverconstrainedError') {
        return 'no-microphone';
    }
    return 'unknown';
};
