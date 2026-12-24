import React, { useCallback, useEffect, useRef, useState } from 'react';

import { clamp } from './audio';

interface UseAudioOptions {
    src?: string;
    duration?: number;
    shouldPauseOthers?: boolean;
    onPlay?: () => void;
    onPause?: () => void;
    onEnded?: () => void;
    onTimeChange?: (seconds: number) => void;
}

const FAR_AWAY = 1e7;

const HAS_METADATA = 1;

let playingAudio: HTMLAudioElement | null = null;

const useAudio = (options: UseAudioOptions) => {
    const { src, duration: durationProp } = options;
    const latest = useRef(options);
    latest.current = options;

    const audioRef = useRef<HTMLAudioElement>(null);
    const isMeasuring = useRef(false);
    const [isPlaying, setIsPlaying] = useState(false);
    const [time, setTime] = useState(0);
    const [measured, setMeasured] = useState(0);
    const [rate, setRate] = useState(1);
    const [hasError, setHasError] = useState(false);
    const duration = durationProp || measured;

    const readMetadata = () => {
        const audio = audioRef.current;
        if (audio && Number.isFinite(audio.duration)) {
            setMeasured(audio.duration);
        } else if (audio) {
            isMeasuring.current = true;
            audio.currentTime = FAR_AWAY;
        }
    };

    useEffect(() => {
        const audio = audioRef.current;
        isMeasuring.current = false;
        setIsPlaying(false);
        setTime(0);
        setMeasured(0);
        setHasError(Boolean(audio?.error));
        if (audio?.readyState >= HAS_METADATA) {
            readMetadata();
        }
        return () => {
            if (playingAudio === audio) {
                playingAudio = null;
            }
        };
    }, [src]);

    useEffect(() => {
        const audio = audioRef.current;
        if (audio && src && !audio.hasAttribute('src')) {
            audio.src = src;
        }
        return () => {
            audio?.removeAttribute('src');
            audio?.load();
        };
    }, []);

    const finishMeasure = () => {
        const audio = audioRef.current;
        if (audio && isMeasuring.current && Number.isFinite(audio.duration)) {
            isMeasuring.current = false;
            setMeasured(audio.duration);
            audio.currentTime = 0;
        }
    };

    const audioProps = {
        ref: audioRef,
        src,
        onLoadedMetadata: readMetadata,
        onDurationChange: finishMeasure,
        onTimeUpdate: ({
            currentTarget,
        }: React.SyntheticEvent<HTMLAudioElement>) => {
            finishMeasure();
            if (!isMeasuring.current) {
                setTime(currentTarget.currentTime);
                latest.current.onTimeChange?.(currentTarget.currentTime);
            }
        },
        onPlay: ({ currentTarget }: React.SyntheticEvent<HTMLAudioElement>) => {
            if (latest.current.shouldPauseOthers !== false) {
                if (playingAudio && playingAudio !== currentTarget) {
                    playingAudio.pause();
                }
                playingAudio = currentTarget;
            }
            setIsPlaying(true);
            latest.current.onPlay?.();
        },
        onPause: () => {
            setIsPlaying(false);
            latest.current.onPause?.();
        },
        onEnded: ({
            currentTarget,
        }: React.SyntheticEvent<HTMLAudioElement>) => {
            const audio = currentTarget;
            audio.currentTime = 0;
            setIsPlaying(false);
            setTime(0);
            latest.current.onEnded?.();
        },
        onError: () => {
            setIsPlaying(false);
            setHasError(true);
        },
    };

    const toggle = useCallback(() => {
        const audio = audioRef.current;
        if (!audio) {
            return;
        }
        if (audio.paused) {
            Promise.resolve(audio.play()).catch(() => setIsPlaying(false));
        } else {
            audio.pause();
        }
    }, []);

    const seek = useCallback(
        (seconds: number) => {
            const audio = audioRef.current;
            if (audio) {
                const next = clamp(seconds, 0, duration || 0);
                audio.currentTime = next;
                setTime(next);
            }
        },
        [duration]
    );

    const changeRate = useCallback((next: number) => {
        if (audioRef.current) {
            audioRef.current.defaultPlaybackRate = next;
            audioRef.current.playbackRate = next;
        }
        setRate(next);
    }, []);

    const getProgress = useCallback(() => {
        const audio = audioRef.current;
        return audio && duration && !isMeasuring.current
            ? clamp(audio.currentTime / duration)
            : 0;
    }, [duration]);

    return {
        audioProps,
        isPlaying,
        time,
        duration,
        rate,
        hasError,
        toggle,
        seek,
        changeRate,
        getProgress,
    };
};

export default useAudio;
