import {
    createLevelTrack,
    formatSeconds,
    getLevelFromSamples,
    getPeaksFromSamples,
    getRecorderError,
    readPeaks,
    resamplePeaks,
} from './audio';
import { MAX_KNOWN_PEAKS, MAX_LEVELS } from './constants';
import { getWavePath } from './waves';

describe('audio helpers', () => {
    it.each([
        [0, '0:00'],
        [7.9, '0:07'],
        [65, '1:05'],
        [3661, '1:01:01'],
        [-4, '0:00'],
        [Infinity, '0:00'],
        [NaN, '0:00'],
    ])('formats %p seconds as %p', (seconds, text) => {
        expect(formatSeconds(seconds)).toBe(text);
    });

    it('gives a level from 0 to 1', () => {
        expect(getLevelFromSamples([0, 0, 0, 0])).toBe(0);
        expect(getLevelFromSamples([1, -1, 1, -1])).toBe(1);
        const quiet = getLevelFromSamples([0.02, -0.02]);
        const loud = getLevelFromSamples([0.1, -0.1]);
        expect(quiet).toBeGreaterThan(0);
        expect(loud).toBeGreaterThan(quiet);
        expect(loud).toBeLessThan(1);
    });

    it('fits peaks to a number of bars', () => {
        expect(resamplePeaks([], 4)).toEqual([]);
        expect(resamplePeaks([0.2, 0.4], 0)).toEqual([]);
        expect(resamplePeaks([0.5], 3)).toEqual([0.5, 0.5, 0.5]);
        expect(resamplePeaks([0, 1], 3)).toEqual([0, 0.5, 1]);
        expect(resamplePeaks([0, 0.9, 0.1, 0.3], 2)).toEqual([0.9, 0.3]);
    });

    it('reads peaks from samples and scales the loudest to 1', () => {
        const peaks = getPeaksFromSamples([0, 0, 0.1, 0.1, 0.5, 0.5], 3);
        expect(peaks[0]).toBe(0);
        expect(peaks[2]).toBe(1);
        expect(peaks[1]).toBeGreaterThan(0);
        expect(getPeaksFromSamples([0, 0], 2)).toEqual([0, 0]);
    });

    it.each([
        ['NotAllowedError', 'denied'],
        ['SecurityError', 'denied'],
        ['NotFoundError', 'no-microphone'],
        ['OverconstrainedError', 'no-microphone'],
        ['AbortError', 'unknown'],
    ])('reads %p as %p', (name, reason) => {
        expect(getRecorderError({ name })).toBe(reason);
    });

    it('draws one path for each look, without broken numbers', () => {
        const marks = [0, 0.5, 1].map((level, index) => ({
            x: index * 5,
            level,
        }));
        (['bars', 'baseline', 'ribbon'] as const).forEach((variant) => {
            const path = getWavePath(variant, marks, 40, 3);
            expect(path).toMatch(/^M/);
            expect(path).not.toMatch(/NaN|Infinity/);
        });
        expect(getWavePath('bars', marks, 40, 3).match(/M/g)).toHaveLength(3);
        expect(getWavePath('ribbon', marks.slice(0, 1), 40, 3)).toBe('');
        expect(getWavePath('ribbon', [...marks].reverse(), 40, 3)).toBe(
            getWavePath('ribbon', marks, 40, 3)
        );
    });
});

describe('createLevelTrack', () => {
    it('keeps a long recording small and keeps its loudest part', () => {
        const track = createLevelTrack();
        for (let index = 0; index < 20000; index += 1) {
            track.add(index === 7777 ? 1 : 0.2);
        }
        expect(track.levels.length).toBeLessThan(MAX_LEVELS);
        expect(track.levels.length).toBeGreaterThan(MAX_LEVELS / 4);
        expect(Math.max(...track.levels)).toBe(1);
        const place = track.levels.indexOf(1) / track.levels.length;
        expect(place).toBeCloseTo(7777 / 20000, 1);
    });
});

describe('readPeaks', () => {
    const originalFetch = window.fetch;

    afterEach(() => {
        window.fetch = originalFetch;
        delete (window as any).OfflineAudioContext;
    });

    it('reads a file once and forgets the oldest file', async () => {
        const fetchFile = jest.fn().mockResolvedValue({
            arrayBuffer: () => Promise.resolve(new ArrayBuffer(8)),
        });
        window.fetch = fetchFile;
        (window as any).OfflineAudioContext = class {
            decodeAudioData = () =>
                Promise.resolve({
                    getChannelData: () => new Float32Array([0.1, 0.5, 0.2]),
                });
        };
        const first = await readPeaks('first.mp3');
        expect(await readPeaks('first.mp3')).toBe(first);
        expect(fetchFile).toHaveBeenCalledTimes(1);
        await Promise.all(
            Array.from({ length: MAX_KNOWN_PEAKS }, (_, index) =>
                readPeaks(`${index}.mp3`)
            )
        );
        await readPeaks('first.mp3');
        expect(fetchFile).toHaveBeenCalledTimes(MAX_KNOWN_PEAKS + 2);
    });
});
