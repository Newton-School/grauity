import { act, renderHook } from '@testing-library/react';

import { setupFakeAudio } from './testUtils';
import { UseVoiceRecorderOptions } from './types';
import useVoiceRecorder from './useVoiceRecorder';

describe('useVoiceRecorder', () => {
    let audio: ReturnType<typeof setupFakeAudio>;

    beforeEach(() => {
        jest.useFakeTimers();
        audio = setupFakeAudio();
    });

    afterEach(() => {
        jest.useRealTimers();
        jest.restoreAllMocks();
    });

    const record = async (options?: UseVoiceRecorderOptions) => {
        const view = renderHook(() => useVoiceRecorder(options));
        await act(async () => {
            await view.result.current.start();
        });
        return view;
    };

    it('knows the duration when the microphone stops by itself', async () => {
        const onComplete = jest.fn();
        const { result } = await record({ onComplete });
        act(() => {
            jest.advanceTimersByTime(2000);
        });
        act(() => audio.recorders[0].stop());
        expect(result.current.status).toBe('stopped');
        expect(onComplete.mock.calls[0][0].duration).toBeCloseTo(2, 1);
        expect(result.current.duration).toBeCloseTo(2, 1);
    });

    it('starts again directly after a reset', async () => {
        const onComplete = jest.fn();
        const { result } = await record({ onComplete });
        const [first] = audio.recorders;
        first.stop = () => {
            first.state = 'inactive';
        };
        await act(async () => {
            result.current.reset();
            await result.current.start();
        });
        expect(audio.recorders).toHaveLength(2);
        expect(result.current.status).toBe('recording');

        audio.track.stop.mockClear();
        act(() => first.onstop());
        expect(audio.track.stop).not.toHaveBeenCalled();
        expect(onComplete).not.toHaveBeenCalled();
        expect(result.current.status).toBe('recording');

        act(() => result.current.stop());
        expect(onComplete).toHaveBeenCalledTimes(1);
    });

    it.each(['constructor', 'start'])(
        'lets go of the microphone when the %s of the recorder throws',
        async (part) => {
            const fail = () => {
                throw new Error('no');
            };
            Object.assign(window, {
                MediaRecorder: jest.fn(() =>
                    part === 'constructor' ? fail() : { start: fail }
                ),
            });
            const onError = jest.fn();
            const { result } = await record({ onError });
            expect(onError).toHaveBeenCalledWith('unknown');
            expect(result.current.status).toBe('error');
            expect(audio.track.stop).toHaveBeenCalledTimes(1);
        }
    );

    it('gives a blob and holds no address of it', async () => {
        const { result } = await record();
        act(() => result.current.stop());
        expect(result.current.recording.blob).toBeInstanceOf(Blob);
        expect(audio.createObjectURL).not.toHaveBeenCalled();
        act(() => result.current.reset());
        expect(result.current.recording).toBeNull();
    });
});
