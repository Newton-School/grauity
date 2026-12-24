import '@testing-library/jest-dom';

import { act, fireEvent, render, screen } from '@testing-library/react';
import React from 'react';
import { renderToString } from 'react-dom/server';

import AudioPlayer from './AudioPlayer';
import { setupFakePlayback } from './testUtils';

const getAudio = (container: HTMLElement, index = 0) =>
    container.querySelectorAll('audio')[index];
const getButton = (name: string) => screen.getByRole('button', { name });

const setDuration = (audio: HTMLAudioElement, duration: number) =>
    Object.defineProperty(audio, 'duration', {
        configurable: true,
        value: duration,
    });

describe('AudioPlayer', () => {
    beforeEach(() => {
        setupFakePlayback();
    });

    afterEach(() => jest.restoreAllMocks());

    it('plays and pauses', () => {
        const onPlay = jest.fn();
        const onPause = jest.fn();
        render(
            <AudioPlayer
                src="a.mp3"
                peaks={[0.2, 1]}
                duration={90}
                title="Update"
                onPlay={onPlay}
                onPause={onPause}
            />
        );
        expect(screen.getByText('Update')).toBeInTheDocument();
        expect(screen.getByText('0:00 / 1:30')).toBeInTheDocument();
        fireEvent.click(getButton('Play'));
        expect(onPlay).toHaveBeenCalledTimes(1);
        fireEvent.click(getButton('Pause'));
        expect(onPause).toHaveBeenCalledTimes(1);
        expect(getButton('Play')).toBeInTheDocument();
    });

    it('reads the duration, follows the time and goes back at the end', () => {
        const onEnded = jest.fn();
        const onTimeChange = jest.fn();
        const { container } = render(
            <AudioPlayer
                src="a.mp3"
                peaks={[1]}
                onEnded={onEnded}
                onTimeChange={onTimeChange}
            />
        );
        const audio = getAudio(container);
        setDuration(audio, 60);
        fireEvent.loadedMetadata(audio);
        audio.currentTime = 15;
        fireEvent.timeUpdate(audio);
        expect(onTimeChange).toHaveBeenCalledWith(15);
        expect(screen.getByText('0:15 / 1:00')).toBeInTheDocument();
        expect(screen.getByRole('slider')).toHaveAttribute(
            'aria-valuenow',
            '15'
        );
        fireEvent.ended(audio);
        expect(onEnded).toHaveBeenCalledTimes(1);
        expect(screen.getByText('0:00 / 1:00')).toBeInTheDocument();
    });

    it('finds the duration of a recording that has none', () => {
        const { container } = render(<AudioPlayer src="a" peaks={[1]} />);
        const audio = getAudio(container);
        setDuration(audio, Infinity);
        fireEvent.loadedMetadata(audio);
        expect(audio.currentTime).toBeGreaterThan(1000);
        setDuration(audio, 12);
        fireEvent.durationChange(audio);
        expect(audio.currentTime).toBe(0);
        expect(screen.getByText('0:00 / 0:12')).toBeInTheDocument();
    });

    it('seeks, skips and changes the speed', () => {
        const { container } = render(
            <AudioPlayer
                src="a.mp3"
                peaks={[1]}
                duration={100}
                skipSeconds={10}
                rates={[1, 2]}
            />
        );
        const audio = getAudio(container);
        fireEvent.keyDown(screen.getByRole('slider'), { key: 'PageUp' });
        expect(audio.currentTime).toBe(10);
        fireEvent.click(getButton('Forward 10 seconds'));
        expect(audio.currentTime).toBe(20);
        fireEvent.click(getButton('Back 10 seconds'));
        fireEvent.click(getButton('Back 10 seconds'));
        fireEvent.click(getButton('Back 10 seconds'));
        expect(audio.currentTime).toBe(0);
        fireEvent.click(getButton('Speed 1×'));
        expect(audio.playbackRate).toBe(2);
        expect(audio.defaultPlaybackRate).toBe(2);
        fireEvent.click(getButton('Speed 2×'));
        expect(audio.playbackRate).toBe(1);
    });

    it('pauses another player when it starts', () => {
        render(
            <>
                <AudioPlayer src="a" peaks={[1]} />
                <AudioPlayer src="b" peaks={[1]} />
            </>
        );
        const [first, second] = screen.getAllByRole('button', {
            name: 'Play',
        });
        fireEvent.click(first);
        fireEvent.click(second);
        expect(first).toHaveAccessibleName('Play');
        expect(second).toHaveAccessibleName('Pause');
    });

    it('plays a blob and frees its address', () => {
        const createObjectURL = jest
            .fn()
            .mockReturnValueOnce('blob:1')
            .mockReturnValueOnce('blob:2');
        const revokeObjectURL = jest.fn();
        Object.assign(URL, { createObjectURL, revokeObjectURL });
        const [first, second] = [new Blob(['1']), new Blob(['2'])];
        const { container, rerender, unmount } = render(
            <AudioPlayer src={first} peaks={[1]} />
        );
        const audio = container.querySelector('audio');
        expect(audio).toHaveAttribute('src', 'blob:1');
        rerender(<AudioPlayer src={first} peaks={[1]} size="small" />);
        expect(createObjectURL).toHaveBeenCalledTimes(1);
        rerender(<AudioPlayer src={second} peaks={[1]} />);
        expect(audio).toHaveAttribute('src', 'blob:2');
        expect(revokeObjectURL.mock.calls).toEqual([['blob:1']]);
        rerender(<AudioPlayer src="/note.mp3" peaks={[1]} />);
        expect(audio).toHaveAttribute('src', '/note.mp3');
        unmount();
        expect(revokeObjectURL.mock.calls).toEqual([['blob:1'], ['blob:2']]);
    });

    it('can play next to another player', () => {
        render(
            <>
                <AudioPlayer src="a" peaks={[1]} shouldPauseOthers={false} />
                <AudioPlayer src="b" peaks={[1]} shouldPauseOthers={false} />
            </>
        );
        screen
            .getAllByRole('button', { name: 'Play' })
            .forEach((button) => fireEvent.click(button));
        expect(screen.getAllByRole('button', { name: 'Pause' })).toHaveLength(
            2
        );
    });

    it('says when the audio does not load', () => {
        const { container } = render(<AudioPlayer src="a" peaks={[1]} />);
        fireEvent.error(getAudio(container));
        expect(screen.getByRole('alert')).toHaveTextContent(
            'This audio did not load.'
        );
        expect(getButton('Play')).toBeDisabled();
    });

    describe('when the audio loads before React starts', () => {
        const hydrate = (state: object) => {
            const app = <AudioPlayer src="a.mp3" peaks={[1]} />;
            const container = document.createElement('div');
            document.body.appendChild(container);
            container.innerHTML = renderToString(app);
            Object.entries(state).forEach(([name, value]) =>
                Object.defineProperty(getAudio(container), name, { value })
            );
            render(app, { container, hydrate: true });
        };

        it('knows the duration', () => {
            hydrate({ readyState: 1, duration: 60 });
            expect(screen.getByText('0:00 / 1:00')).toBeInTheDocument();
        });

        it('says when it did not load', () => {
            hydrate({ error: { code: 4 } });
            expect(screen.getByRole('alert')).toBeInTheDocument();
        });
    });

    it('has no skip buttons and no text for zero seconds', () => {
        const { container } = render(
            <AudioPlayer src="a" peaks={[1]} skipSeconds={0} rates={[1]} />
        );
        expect(container).toHaveTextContent(/^0:00 \/ 0:00$/);
    });

    describe('with peaks from the file', () => {
        const requests: Record<
            string,
            { signal: AbortSignal; end: () => void }
        > = {};
        const getPath = (container: HTMLElement) =>
            container
                .querySelector('[data-slot="waveform-track"] path')
                .getAttribute('d');

        beforeEach(() => {
            const fetchMock = jest.fn(
                (src: string, { signal }: { signal: AbortSignal }) =>
                    new Promise((resolve) => {
                        requests[src] = {
                            signal,
                            end: () => resolve({ arrayBuffer: () => src }),
                        };
                    })
            );
            Object.assign(window, {
                fetch: fetchMock,
                OfflineAudioContext: class {
                    decodeAudioData = async (src: string) => ({
                        getChannelData: () =>
                            src.startsWith('quiet') ? [0] : [1, 1, 1, 1],
                    });
                },
                matchMedia: () => ({ matches: true }),
            });
        });

        afterEach(() => {
            Object.assign(window, { OfflineAudioContext: undefined });
            Reflect.deleteProperty(window, 'matchMedia');
        });

        it('keeps the peaks of the current file', async () => {
            const { container, rerender } = render(
                <AudioPlayer src="quiet-1.mp3" />
            );
            const flat = getPath(container);
            rerender(<AudioPlayer src="loud-1.mp3" />);
            expect(requests['quiet-1.mp3'].signal.aborted).toBe(true);
            await act(async () => requests['loud-1.mp3'].end());
            const loud = getPath(container);
            expect(loud).not.toBe(flat);
            await act(async () => requests['quiet-1.mp3'].end());
            expect(getPath(container)).toBe(loud);
        });

        it('stops the download when it unmounts', () => {
            const { unmount } = render(
                <React.StrictMode>
                    <AudioPlayer src="loud-2.mp3" />
                </React.StrictMode>
            );
            const { signal } = requests['loud-2.mp3'];
            expect(signal.aborted).toBe(false);
            unmount();
            expect(signal.aborted).toBe(true);
        });

        it('keeps the download while it is paused', () => {
            render(<AudioPlayer src="loud-3.mp3" preload="none" />);
            expect(window.fetch).not.toHaveBeenCalled();
            fireEvent.click(getButton('Play'));
            fireEvent.click(getButton('Pause'));
            fireEvent.click(getButton('Play'));
            expect(window.fetch).toHaveBeenCalledTimes(1);
            expect(requests['loud-3.mp3'].signal.aborted).toBe(false);
        });
    });

    it('reads the peaks from the file and stays usable when it cannot', async () => {
        const fetchMock = jest.fn().mockRejectedValue(new Error('blocked'));
        Object.assign(window, { fetch: fetchMock });
        const { rerender } = render(<AudioPlayer src="a.mp3" />);
        await act(async () => {});
        expect(fetchMock).toHaveBeenCalledTimes(1);
        expect(getButton('Play')).toBeEnabled();
        rerender(<AudioPlayer src="b.mp3" shouldReadPeaks={false} />);
        rerender(<AudioPlayer src="c.mp3" preload="none" />);
        await act(async () => {});
        expect(fetchMock).toHaveBeenCalledTimes(1);
    });

    it('shows one row when it is small, with media and actions', () => {
        render(
            <AudioPlayer
                src="a"
                peaks={[1]}
                duration={61}
                size="small"
                rates={[1]}
                media={<i>photo</i>}
                actions={<button type="button">More</button>}
            />
        );
        expect(screen.getByText('1:01')).toBeInTheDocument();
        expect(screen.getByText('photo')).toBeInTheDocument();
        expect(getButton('More')).toBeInTheDocument();
        expect(screen.queryByRole('button', { name: /Speed/ })).toBeNull();
    });
});
