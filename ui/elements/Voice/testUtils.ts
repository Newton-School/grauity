interface FakeTrack {
    stop: jest.Mock;
}

interface RecorderOptions {
    mimeType?: string;
    audioBitsPerSecond?: number;
}

export const setupFakeAudio = () => {
    const track: FakeTrack = { stop: jest.fn() };
    const stream = {
        getTracks: () => [track],
        getAudioTracks: () => [track],
    } as unknown as MediaStream;
    const getUserMedia = jest.fn().mockResolvedValue(stream);
    const recorders: FakeRecorder[] = [];

    class FakeRecorder {
        static isTypeSupported = (type: string) =>
            type === 'audio/mp4;codecs=mp4a.40.2';

        state: 'inactive' | 'recording' | 'paused' = 'inactive';

        mimeType: string;

        options: RecorderOptions;

        ondataavailable: ((event: { data: Blob }) => void) | null = null;

        onstop: (() => void) | null = null;

        constructor(_: MediaStream, options: RecorderOptions) {
            this.options = options;
            this.mimeType = options.mimeType ?? '';
            recorders.push(this);
        }

        start() {
            this.state = 'recording';
        }

        pause() {
            this.state = 'paused';
        }

        resume() {
            this.state = 'recording';
        }

        stop() {
            this.state = 'inactive';
            this.ondataavailable?.({ data: new Blob(['sound']) });
            this.onstop?.();
        }
    }

    Object.defineProperty(navigator, 'mediaDevices', {
        configurable: true,
        value: { getUserMedia },
    });
    Object.assign(window, { MediaRecorder: FakeRecorder });
    let created = 0;
    const createObjectURL = jest.fn(() => {
        created += 1;
        return `blob:${created}`;
    });
    const revokeObjectURL = jest.fn();
    Object.assign(URL, { createObjectURL, revokeObjectURL });

    return {
        track,
        getUserMedia,
        recorders,
        createObjectURL,
        revokeObjectURL,
    };
};

export const setupFakePlayback = () => {
    const paused = new WeakMap<object, boolean>();
    Object.assign(HTMLMediaElement.prototype, { load: jest.fn() });
    jest.spyOn(HTMLMediaElement.prototype, 'paused', 'get').mockImplementation(
        function isPaused(this: HTMLMediaElement) {
            return paused.get(this) ?? true;
        }
    );
    const play = jest
        .spyOn(HTMLMediaElement.prototype, 'play')
        .mockImplementation(function start(this: HTMLMediaElement) {
            paused.set(this, false);
            this.dispatchEvent(new Event('play'));
            return Promise.resolve();
        });
    const pause = jest
        .spyOn(HTMLMediaElement.prototype, 'pause')
        .mockImplementation(function stop(this: HTMLMediaElement) {
            paused.set(this, true);
            this.dispatchEvent(new Event('pause'));
        });
    return { play, pause };
};
