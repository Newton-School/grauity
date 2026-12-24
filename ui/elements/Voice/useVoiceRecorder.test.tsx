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

    it('gives the url away only when the caller keeps it', async () => {
        const { result, unmount } = await record();
        act(() => result.current.stop());
        act(() => result.current.reset({ shouldKeepUrl: true }));
        expect(result.current.recording).toBeNull();
        expect(audio.revokeObjectURL).not.toHaveBeenCalled();

        await act(() => result.current.start());
        act(() => result.current.stop());
        act(() => result.current.reset());
        expect(audio.revokeObjectURL.mock.calls).toEqual([['blob:2']]);

        await act(() => result.current.start());
        act(() => result.current.stop());
        await act(() => result.current.start());
        expect(audio.revokeObjectURL).toHaveBeenLastCalledWith('blob:3');

        act(() => result.current.stop());
        unmount();
        expect(audio.revokeObjectURL).toHaveBeenLastCalledWith('blob:4');
        expect(audio.revokeObjectURL).toHaveBeenCalledTimes(3);
    });
});
