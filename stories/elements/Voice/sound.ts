const SAMPLE_RATE = 16000;

const getEnvelope = (seconds: number) => {
    const phrase = Math.max(0, Math.sin(seconds * 1.25 + 0.4)) ** 0.5;
    const syllable = 0.35 + 0.65 * Math.abs(Math.sin(seconds * 9.2));
    const accent = 0.55 + 0.45 * Math.sin(seconds * 3.1 + 1);
    return phrase * syllable * accent;
};

export const getSpeechLevel = () => {
    const seconds = performance.now() / 1000;
    return Math.min(1, getEnvelope(seconds) * (0.8 + Math.random() * 0.35));
};

export const getSpeechPeaks = (duration: number, count = 160) =>
    Array.from({ length: count }, (_, index) =>
        getEnvelope((index / count) * duration)
    );

export const createSpeech = (duration: number) => {
    const length = SAMPLE_RATE * duration;
    const view = new DataView(new ArrayBuffer(44 + length * 2));
    const writeText = (offset: number, text: string) =>
        text
            .split('')
            .forEach((letter, index) =>
                view.setUint8(offset + index, letter.charCodeAt(0))
            );
    writeText(0, 'RIFF');
    view.setUint32(4, 36 + length * 2, true);
    writeText(8, 'WAVEfmt ');
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, 1, true);
    view.setUint32(24, SAMPLE_RATE, true);
    view.setUint32(28, SAMPLE_RATE * 2, true);
    view.setUint16(32, 2, true);
    view.setUint16(34, 16, true);
    writeText(36, 'data');
    view.setUint32(40, length * 2, true);
    Array.from({ length }).forEach((_, index) => {
        const seconds = index / SAMPLE_RATE;
        const pitch = 150 + 26 * Math.sin(seconds * 2.4);
        const voice =
            Math.sin(2 * Math.PI * pitch * seconds) +
            0.5 * Math.sin(4 * Math.PI * pitch * seconds) +
            0.25 * Math.sin(6 * Math.PI * pitch * seconds);
        view.setInt16(
            44 + index * 2,
            voice * getEnvelope(seconds) * 9000,
            true
        );
    });
    return URL.createObjectURL(new Blob([view.buffer], { type: 'audio/wav' }));
};
