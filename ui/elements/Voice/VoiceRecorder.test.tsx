import '@testing-library/jest-dom';

import { act, fireEvent, render, screen } from '@testing-library/react';
import React from 'react';

import { ConfigProvider } from '../../config';
import { setupFakeAudio, setupFakePlayback } from './testUtils';
import { VoiceRecorderProps } from './types';
import VoiceRecorder from './VoiceRecorder';

const getButton = (name: string) => screen.getByRole('button', { name });
const queryButton = (name: string) => screen.queryByRole('button', { name });
const click = async (name: string) => {
    await act(async () => {
        fireEvent.click(getButton(name));
    });
};
const wait = (duration: number) =>
    act(() => {
        jest.advanceTimersByTime(duration);
    });

describe('VoiceRecorder', () => {
    let audio: ReturnType<typeof setupFakeAudio>;

    beforeEach(() => {
        jest.useFakeTimers();
        audio = setupFakeAudio();
        setupFakePlayback();
    });

    afterEach(() => {
        jest.useRealTimers();
        jest.restoreAllMocks();
    });

    const record = async (props: VoiceRecorderProps = {}) => {
        const view = render(<VoiceRecorder {...props} />);
        await click('Record');
        return view;
    };

    it('starts, pauses, resumes and stops', async () => {
        const onStart = jest.fn();
        const onComplete = jest.fn();
        const onStatusChange = jest.fn();
        await record({ onStart, onComplete, onStatusChange });
        expect(onStart).toHaveBeenCalledTimes(1);
        expect(screen.getByRole('status')).toHaveTextContent('Recording');
        wait(2100);
        expect(screen.getByRole('timer')).toHaveTextContent('0:02');

        await click('Pause');
        expect(screen.getByRole('status')).toHaveTextContent('Paused');
        wait(5000);
        expect(screen.getByRole('timer')).toHaveTextContent('0:02');
        await click('Resume');
        wait(1000);
        expect(screen.getByRole('timer')).toHaveTextContent('0:03');

        await click('Stop');
        const [[recording]] = onComplete.mock.calls;
        expect(recording.duration).toBeCloseTo(3.1, 1);
        expect(recording.blob).toBeInstanceOf(Blob);
        expect(recording.mimeType).toBe('audio/mp4;codecs=mp4a.40.2');
        expect(recording.peaks.length).toBeGreaterThan(10);
        expect(audio.track.stop).toHaveBeenCalled();
        expect(onStatusChange.mock.calls.map(([status]) => status)).toEqual([
            'idle',
            'requesting',
            'recording',
            'paused',
            'recording',
            'stopped',
        ]);
    });

    it('plays the recording before it is sent', async () => {
        const onSend = jest.fn();
        const { container, unmount } = await record({ onSend });
        wait(1000);
        await click('Stop');
        expect(onSend).not.toHaveBeenCalled();
        expect(container.querySelector('audio')).toHaveAttribute(
            'src',
            'blob:1'
        );
        await click('Play');
        expect(getButton('Pause playback')).toBeInTheDocument();
        expect(
            screen.getByRole('slider', { name: 'Recording position' })
        ).toBeInTheDocument();
        await click('Send');
        expect(onSend).toHaveBeenCalledWith(
            expect.objectContaining({ blob: expect.any(Blob) })
        );
        expect(getButton('Record')).toBeInTheDocument();
        unmount();
        expect(audio.createObjectURL).toHaveBeenCalledTimes(1);
        expect(audio.revokeObjectURL.mock.calls).toEqual([['blob:1']]);
    });

    it('frees a recording that is discarded', async () => {
        await record({ onSend: jest.fn() });
        await click('Stop');
        await click('Discard');
        expect(audio.revokeObjectURL).toHaveBeenCalledWith('blob:1');
    });

    it('ignores the second click of a double click', async () => {
        const onSend = jest.fn();
        await record({ onSend });
        await click('Stop');
        await click('Send');
        await act(async () => {
            fireEvent.click(getButton('Record'), { detail: 2 });
        });
        expect(onSend).toHaveBeenCalledTimes(1);
        expect(getButton('Record')).toBeInTheDocument();
    });

    it('can stop when it becomes disabled in a recording', async () => {
        const { rerender } = await record();
        rerender(<VoiceRecorder isDisabled />);
        await click('Stop');
        expect(getButton('Record')).toBeDisabled();
    });

    it('sends at once without a review', async () => {
        const onSend = jest.fn();
        await record({ onSend, showReview: false });
        expect(queryButton('Stop')).toBeNull();
        wait(1000);
        await click('Send');
        expect(onSend).toHaveBeenCalledTimes(1);
        expect(audio.revokeObjectURL).not.toHaveBeenCalled();
        expect(queryButton('Send')).toBeNull();
        expect(getButton('Record')).toBeInTheDocument();
    });

    it('discards the recording and gives the focus back', async () => {
        const onComplete = jest.fn();
        const onDiscard = jest.fn();
        await record({ onComplete, onDiscard });
        await click('Discard');
        expect(onDiscard).toHaveBeenCalledTimes(1);
        expect(onComplete).not.toHaveBeenCalled();
        expect(audio.track.stop).toHaveBeenCalled();
        expect(getButton('Record')).toHaveFocus();
    });

    it('stops at the longest duration', async () => {
        const onComplete = jest.fn();
        await record({ maxDuration: 3, onComplete });
        wait(2900);
        expect(onComplete).not.toHaveBeenCalled();
        wait(200);
        expect(onComplete).toHaveBeenCalledTimes(1);
    });

    it.each([
        ['NotAllowedError', 'denied', /Allow the microphone/],
        ['NotFoundError', 'no-microphone', /No microphone found/],
    ])('explains %p and tries again', async (name, reason, text) => {
        const onError = jest.fn();
        audio.getUserMedia.mockRejectedValueOnce({ name });
        await record({ onError });
        expect(onError).toHaveBeenCalledWith(reason);
        expect(screen.getByRole('status')).toHaveTextContent(text);
        await click('Record');
        expect(screen.getByRole('status')).toHaveTextContent('Recording');
    });

    it('explains when the browser cannot record', async () => {
        Object.assign(window, { MediaRecorder: undefined });
        const onError = jest.fn();
        await record({ onError });
        expect(onError).toHaveBeenCalledWith('unsupported');
    });

    it('lets go of the microphone when it unmounts', async () => {
        const { unmount } = await record();
        expect(audio.track.stop).not.toHaveBeenCalled();
        unmount();
        expect(audio.track.stop).toHaveBeenCalled();
    });

    it('lets go of the microphone when permission comes too late', async () => {
        let allow: (stream: MediaStream) => void = () => {};
        audio.getUserMedia.mockReturnValueOnce(
            new Promise((resolve) => {
                allow = resolve;
            })
        );
        const { unmount } = await record();
        expect(screen.getByRole('status')).toHaveTextContent(
            'Waiting for the microphone'
        );
        unmount();
        const stop = jest.fn();
        await act(async () => {
            allow({ getTracks: () => [{ stop }] } as any);
        });
        expect(stop).toHaveBeenCalled();
        expect(audio.recorders).toHaveLength(0);
    });

    describe('with hold to record', () => {
        const getMain = () => {
            const buttons = screen.getAllByRole('button');
            return buttons[buttons.length - 1];
        };
        const send = (type: string, clientX = 0, clientY = 0) =>
            fireEvent(
                getMain(),
                new MouseEvent(type, {
                    bubbles: true,
                    cancelable: true,
                    clientX,
                    clientY,
                    detail: type === 'click' ? 1 : 0,
                })
            );
        const point = async (type: string, clientX = 0, clientY = 0) => {
            await act(async () => {
                send(type, clientX, clientY);
            });
        };
        const waitForPermission = () => {
            let allow: () => Promise<void> = async () => {};
            const stop = jest.fn();
            audio.getUserMedia.mockReturnValueOnce(
                new Promise((resolve) => {
                    allow = () =>
                        act(async () =>
                            resolve({ getTracks: () => [{ stop }] } as any)
                        );
                })
            );
            return { allow: () => allow(), stop };
        };

        it('records while the button is held', async () => {
            const onComplete = jest.fn();
            render(<VoiceRecorder trigger="hold" onComplete={onComplete} />);
            await point('pointerdown');
            wait(1500);
            expect(screen.getByText('Slide to cancel')).toBeInTheDocument();
            await point('pointerup');
            expect(onComplete).toHaveBeenCalledTimes(1);
        });

        it('keeps the recording after a tap', async () => {
            const onComplete = jest.fn();
            render(<VoiceRecorder trigger="hold" onComplete={onComplete} />);
            await point('pointerdown');
            wait(100);
            await point('pointerup');
            wait(1000);
            expect(onComplete).not.toHaveBeenCalled();
            expect(getButton('Stop')).toBeInTheDocument();
        });

        it('cancels after a slide to the side', async () => {
            const onComplete = jest.fn();
            const onDiscard = jest.fn();
            render(
                <VoiceRecorder
                    trigger="hold"
                    onComplete={onComplete}
                    onDiscard={onDiscard}
                />
            );
            await point('pointerdown');
            wait(1000);
            await point('pointermove', -100);
            expect(screen.getByText('Release to cancel')).toBeInTheDocument();
            await point('pointerup', -100);
            expect(onDiscard).toHaveBeenCalledTimes(1);
            expect(onComplete).not.toHaveBeenCalled();
        });

        it('locks after a slide up', async () => {
            const onComplete = jest.fn();
            render(<VoiceRecorder trigger="hold" onComplete={onComplete} />);
            await point('pointerdown');
            wait(1000);
            await point('pointermove', 0, -70);
            await point('pointerup', 0, -70);
            wait(1000);
            expect(onComplete).not.toHaveBeenCalled();
            await click('Stop');
            expect(onComplete).toHaveBeenCalledTimes(1);
        });

        it('stays locked after the click that ends the press', async () => {
            const onComplete = jest.fn();
            render(<VoiceRecorder trigger="hold" onComplete={onComplete} />);
            await point('pointerdown');
            wait(1000);
            await point('pointermove', 0, -70);
            await point('pointerup', 0, -70);
            await point('click', 0, -70);
            expect(onComplete).not.toHaveBeenCalled();

            await point('pointerdown');
            await point('pointerup');
            await point('click');
            expect(onComplete).toHaveBeenCalledTimes(1);
        });

        it('reads the last position when the button is released', async () => {
            const onDiscard = jest.fn();
            render(<VoiceRecorder trigger="hold" onDiscard={onDiscard} />);
            await point('pointerdown');
            wait(1000);
            await act(async () => {
                send('pointermove', -100);
                send('pointerup', -100);
            });
            expect(onDiscard).toHaveBeenCalledTimes(1);
        });

        it.each(['pointerup', 'pointercancel'])(
            'does not start when %p comes before the permission',
            async (type) => {
                const { allow, stop } = waitForPermission();
                const onStart = jest.fn();
                render(<VoiceRecorder trigger="hold" onStart={onStart} />);
                await point('pointerdown');
                wait(1000);
                await point(type);
                expect(getButton('Record')).toBeInTheDocument();
                await allow();
                expect(stop).toHaveBeenCalled();
                expect(onStart).not.toHaveBeenCalled();
                expect(getButton('Record')).toBeInTheDocument();
            }
        );

        it('keeps the recording when the browser cancels the touch', async () => {
            const onComplete = jest.fn();
            render(<VoiceRecorder trigger="hold" onComplete={onComplete} />);
            await point('pointerdown');
            wait(1000);
            await point('pointercancel');
            expect(onComplete).not.toHaveBeenCalled();
            expect(getButton('Stop')).toBeInTheDocument();
        });

        it('holds again after a recording that nobody sends', async () => {
            const onComplete = jest.fn();
            render(<VoiceRecorder trigger="hold" onComplete={onComplete} />);
            const hold = async () => {
                await point('pointerdown');
                expect(getButton('Stop')).toBeInTheDocument();
                wait(1000);
                await point('pointerup');
                await point('click');
            };
            await hold();
            expect(onComplete).toHaveBeenCalledTimes(1);
            await hold();
            expect(onComplete).toHaveBeenCalledTimes(2);
        });

        it('keeps the browser gestures away from the button', async () => {
            const { rerender } = render(<VoiceRecorder trigger="hold" />);
            const getRules = () =>
                Array.from(document.querySelectorAll('style'))
                    .flatMap((style) => style.textContent.split('}'))
                    .filter((rule) =>
                        Array.from(getMain().parentElement.classList).some(
                            (name) => rule.includes(`.${name}{`)
                        )
                    )
                    .join('');
            expect(getRules()).toContain('touch-action:none');
            expect(send('contextmenu')).toBe(true);
            await point('pointerdown');
            expect(send('contextmenu')).toBe(false);
            await point('pointerup');
            rerender(<VoiceRecorder />);
            expect(getRules()).not.toContain('touch-action');
        });
    });

    it('takes texts, a time format, icons and slots', async () => {
        render(
            <ConfigProvider
                components={{
                    NSVoiceRecorder: { labels: { idleHint: 'Say something' } },
                }}
            >
                <VoiceRecorder
                    labels={{ record: 'Start' }}
                    formatTime={(seconds) => `${Math.floor(seconds)} s`}
                    micIcon={<b>mic</b>}
                    classNames={{ mainButton: 'main' }}
                />
            </ConfigProvider>
        );
        expect(screen.getByText('Say something')).toBeInTheDocument();
        expect(screen.getByText('mic')).toBeInTheDocument();
        expect(getButton('Start')).toHaveClass('main');
        await click('Start');
        wait(1000);
        expect(screen.getByRole('timer')).toHaveTextContent('1 s');
    });

    it('shows only the button when it is compact and idle', async () => {
        render(<VoiceRecorder variant="compact" />);
        expect(screen.queryByText('Tap to record')).toBeNull();
        const button = getButton('Record');
        await click('Record');
        expect(getButton('Stop')).toBe(button);
        expect(screen.getByRole('timer')).toBeInTheDocument();
    });

    it('does not start when it is disabled', async () => {
        render(<VoiceRecorder isDisabled />);
        expect(getButton('Record')).toBeDisabled();
    });
});
