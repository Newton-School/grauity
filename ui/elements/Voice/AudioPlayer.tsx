import React, { forwardRef, useEffect, useRef, useState } from 'react';

import { formatSeconds, readPeaks } from './audio';
import {
    StyledAudioPlayer,
    StyledPlayerBody,
    StyledPlayerControls,
    StyledPlayerDescription,
    StyledPlayerError,
    StyledPlayerHeader,
    StyledPlayerRate,
    StyledPlayerText,
    StyledPlayerTime,
    StyledPlayerTitle,
    StyledPlayerWave,
} from './AudioPlayer.styles';
import { AUDIO_PLAYER_LABELS } from './constants';
import IconSwap from './IconSwap';
import PlayIcon from './PlayIcon';
import StyledQuietButton from './QuietButton.styles';
import StyledRoundButton from './RoundButton.styles';
import SkipIcon from './SkipIcon';
import { useAudioPlayerSlot, withAudioPlayerSlots } from './slots';
import { AudioPlayerProps } from './types';
import useAudio from './useAudio';
import useAudioUrl from './useAudioUrl';
import Waveform from './Waveform';

const DEFAULT_RATES = [1, 1.5, 2];

const AudioPlayer = forwardRef<HTMLDivElement, AudioPlayerProps>(
    (props, ref) => {
        const {
            src,
            peaks: peaksProp,
            duration: durationProp,
            title,
            description,
            media,
            actions,
            size = 'medium',
            variant = 'raised',
            color = 'brand',
            waveform,
            rates = DEFAULT_RATES,
            skipSeconds,
            preload = 'metadata',
            shouldReadPeaks = true,
            shouldPauseOthers = true,
            isDisabled = false,
            onPlay,
            onPause,
            onEnded,
            onTimeChange,
            formatTime = formatSeconds,
            labels: labelsProp,
            ...rest
        } = props;
        const slot = useAudioPlayerSlot();

        const labels = { ...AUDIO_PLAYER_LABELS, ...labelsProp };
        const audio = useAudio({
            src: useAudioUrl(src),
            duration: durationProp,
            shouldPauseOthers,
            onPlay,
            onPause,
            onEnded,
            onTimeChange,
        });
        const { isPlaying, time, duration, rate, hasError } = audio;
        const [readFrom, setReadFrom] = useState<{
            src: string | Blob;
            peaks: number[];
        } | null>(null);
        const canReadPeaks =
            shouldReadPeaks &&
            !peaksProp &&
            (preload !== 'none' || isPlaying) &&
            readFrom?.src !== src;
        const peaks =
            peaksProp ?? (readFrom?.src === src ? readFrom.peaks : undefined);

        const request = useRef<AbortController | null>(null);
        useEffect(() => {
            if (!canReadPeaks || request.current) {
                return;
            }
            const controller = new AbortController();
            request.current = controller;
            readPeaks(src, controller.signal)
                .then((result) => {
                    if (!controller.signal.aborted) {
                        setReadFrom({ src, peaks: result });
                    }
                })
                .catch(() => undefined);
        }, [canReadPeaks, src]);
        useEffect(
            () => () => {
                request.current?.abort();
                request.current = null;
            },
            [src]
        );

        const isSmall = size === 'small';
        const isInert = isDisabled || hasError;

        const wave = (
            <StyledPlayerWave {...slot('waveform')}>
                <Waveform
                    height={isSmall ? 28 : 40}
                    {...waveform}
                    isLive={false}
                    color={color}
                    peaks={peaks}
                    isPlaying={isPlaying}
                    progress={duration ? time / duration : 0}
                    getProgress={audio.getProgress}
                    duration={duration}
                    onSeek={(progress) => audio.seek(progress * duration)}
                    isDisabled={isInert}
                    formatTime={formatTime}
                    aria-label={labels.seek}
                />
            </StyledPlayerWave>
        );

        const controls = (
            <StyledPlayerControls {...slot('controls')}>
                {skipSeconds > 0 && (
                    <>
                        <StyledQuietButton
                            type="button"
                            aria-label={labels.skipBack(skipSeconds)}
                            disabled={isInert}
                            onClick={() => audio.seek(time - skipSeconds)}
                            $size={32}
                        >
                            <SkipIcon seconds={skipSeconds} isBack />
                        </StyledQuietButton>
                        <StyledQuietButton
                            type="button"
                            aria-label={labels.skipForward(skipSeconds)}
                            disabled={isInert}
                            onClick={() => audio.seek(time + skipSeconds)}
                            $size={32}
                        >
                            <SkipIcon seconds={skipSeconds} isBack={false} />
                        </StyledQuietButton>
                    </>
                )}
                {rates.length > 1 && (
                    <StyledPlayerRate
                        {...slot('rate')}
                        type="button"
                        aria-label={labels.speed(`${rate}×`)}
                        disabled={isInert}
                        onClick={() =>
                            audio.changeRate(
                                rates[(rates.indexOf(rate) + 1) % rates.length]
                            )
                        }
                    >
                        <IconSwap
                            icon={<span>{`${rate}×`}</span>}
                            swapKey={rate}
                        />
                    </StyledPlayerRate>
                )}
            </StyledPlayerControls>
        );

        const hasStarted = isPlaying || time > 0;

        return (
            <StyledAudioPlayer
                {...slot('root')}
                role="group"
                {...rest}
                ref={ref}
                $isRaised={variant === 'raised'}
                $isSmall={isSmall}
            >
                {media}
                <StyledRoundButton
                    {...slot('button')}
                    type="button"
                    aria-label={isPlaying ? labels.pause : labels.play}
                    disabled={isInert}
                    onClick={audio.toggle}
                    $size={isSmall ? 36 : 48}
                    $color={color}
                >
                    <PlayIcon
                        isPlaying={isPlaying}
                        size={isSmall ? 18 : 24}
                        strokeWidth={2.5}
                    />
                </StyledRoundButton>
                <StyledPlayerBody {...slot('body')} $isSmall={isSmall}>
                    {(title || description || actions) && !isSmall && (
                        <StyledPlayerHeader {...slot('header')}>
                            <StyledPlayerText {...slot('text')}>
                                {title && (
                                    <StyledPlayerTitle {...slot('title')}>
                                        {title}
                                    </StyledPlayerTitle>
                                )}
                                {description && (
                                    <StyledPlayerDescription
                                        {...slot('description')}
                                    >
                                        {description}
                                    </StyledPlayerDescription>
                                )}
                            </StyledPlayerText>
                            {actions}
                        </StyledPlayerHeader>
                    )}
                    {hasError ? (
                        <StyledPlayerError {...slot('error')} role="alert">
                            {labels.error}
                        </StyledPlayerError>
                    ) : (
                        wave
                    )}
                    {isSmall ? (
                        <>
                            <StyledPlayerTime
                                {...slot('time')}
                                $fullWidth={false}
                            >
                                {formatTime(hasStarted ? time : duration)}
                            </StyledPlayerTime>
                            {controls}
                            {actions}
                        </>
                    ) : (
                        <StyledPlayerHeader>
                            <StyledPlayerTime {...slot('time')} $fullWidth>
                                {`${formatTime(time)} / ${formatTime(
                                    duration
                                )}`}
                            </StyledPlayerTime>
                            {controls}
                        </StyledPlayerHeader>
                    )}
                </StyledPlayerBody>
                <audio
                    {...audio.audioProps}
                    aria-hidden="true"
                    preload={preload}
                >
                    <track kind="captions" />
                </audio>
            </StyledAudioPlayer>
        );
    }
);

AudioPlayer.displayName = 'NSAudioPlayer';

export default withAudioPlayerSlots(AudioPlayer);
