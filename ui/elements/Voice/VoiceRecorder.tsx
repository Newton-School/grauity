import React, { forwardRef, useEffect, useRef, useState } from 'react';

import { useMergedRefs } from '../../../hooks';
import { isMotionReduced, VisuallyHidden } from '../../foundations';
import { Icon, IconSlot, IconValue } from '../Icon';
import { formatSeconds } from './audio';
import { VOICE_RECORDER_LABELS } from './constants';
import IconSwap from './IconSwap';
import PlayIcon from './PlayIcon';
import StyledQuietButton from './QuietButton.styles';
import StyledRoundButton from './RoundButton.styles';
import { useVoiceRecorderSlot, withVoiceRecorderSlots } from './slots';
import {
    RecorderStatus,
    VoiceRecorderProps,
    VoiceRecorderState,
    VoiceRecording,
} from './types';
import useAudio from './useAudio';
import useAudioUrl from './useAudioUrl';
import useFrameLoop from './useFrameLoop';
import useHoldToRecord from './useHoldToRecord';
import useVoiceRecorder from './useVoiceRecorder';
import {
    StyledRecorderContent,
    StyledRecorderDot,
    StyledRecorderHalo,
    StyledRecorderHint,
    StyledRecorderLimit,
    StyledRecorderLock,
    StyledRecorderMain,
    StyledRecorderTime,
    StyledRecorderWave,
    StyledSlideHint,
    StyledSlideHintText,
    StyledVoiceRecorder,
} from './VoiceRecorder.styles';
import Waveform from './Waveform';

const LIMIT_LENGTH = 100;

const VoiceRecorder = forwardRef<HTMLDivElement, VoiceRecorderProps>(
    (props, ref) => {
        const {
            maxDuration,
            audioConstraints,
            mimeTypes,
            audioBitsPerSecond,
            onStart,
            onComplete,
            onError,
            onSend,
            onDiscard,
            onStatusChange,
            variant = 'bar',
            trigger = 'tap',
            showReview = true,
            showPauseButton = true,
            showLimitRing = true,
            color = 'brand',
            waveform,
            micIcon = 'mic',
            stopIcon = 'square-filled',
            sendIcon = 'arrow-up',
            discardIcon = 'bin',
            isDisabled = false,
            formatTime = formatSeconds,
            labels: labelsProp,
            ...rest
        } = props;
        const slot = useVoiceRecorderSlot();

        const labels = {
            ...VOICE_RECORDER_LABELS,
            ...labelsProp,
            errors: { ...VOICE_RECORDER_LABELS.errors, ...labelsProp?.errors },
        };
        const mainRef = useRef<HTMLButtonElement>(null);
        const rootRef = useRef<HTMLDivElement>(null);
        const mergedRef = useMergedRefs(rootRef, ref);
        const shouldSend = useRef(false);
        const isReduced = useRef(false);
        const smoothLevel = useRef(0);
        const [hasOpened, setHasOpened] = useState(false);

        const send = (
            result: VoiceRecording,
            reset: VoiceRecorderState['reset']
        ) => {
            onSend?.(result);
            reset();
        };

        const recorder = useVoiceRecorder({
            maxDuration,
            audioConstraints,
            mimeTypes,
            audioBitsPerSecond,
            onStart,
            onError,
            onComplete: (result) => {
                onComplete?.(result);
                if (shouldSend.current) {
                    send(result, recorder.reset);
                }
            },
        });
        const { status, error, duration, recording, getLevel } = recorder;
        const playback = useAudio({
            src: useAudioUrl(recording?.blob),
            duration: recording?.duration,
        });

        const isRecording = status === 'recording';
        const isPaused = status === 'paused';
        const isActive = isRecording || isPaused;
        const isStopped = status === 'stopped';
        const isOpen = variant === 'bar' || status !== 'idle';
        const canSend = Boolean(onSend);
        const isSendingOnStop = canSend && !showReview;
        const hasLimit = Boolean(maxDuration) && showLimitRing && isActive;

        useEffect(() => {
            onStatusChange?.(status);
            if (status !== 'idle') {
                setHasOpened(true);
            }
        }, [status]);

        const start = () => {
            shouldSend.current = false;
            recorder.start();
        };

        const stop = () => {
            shouldSend.current = isSendingOnStop;
            recorder.stop();
        };

        const discard = () => {
            recorder.reset();
            onDiscard?.();
            mainRef.current?.focus({ preventScroll: true });
        };

        const cancelRequest = () => {
            if (status === 'requesting') {
                recorder.reset();
            }
        };

        const isHoldable = trigger === 'hold' && !isDisabled;
        const { isHeld, drag, willCancel, willLock, holdProps } =
            useHoldToRecord({
                isEnabled:
                    isHoldable &&
                    (status === 'idle' ||
                        status === 'error' ||
                        (isStopped && !canSend)),
                onStart: start,
                onRelease: () => {
                    if (isRecording) {
                        stop();
                    } else {
                        cancelRequest();
                    }
                },
                onCancel: discard,
                onInterrupt: cancelRequest,
            });
        const wasHeld = useRef(false);

        const handleMainClick = (event: React.MouseEvent) => {
            if (wasHeld.current) {
                wasHeld.current = false;
                if (event.detail > 0) {
                    return;
                }
            }
            if (event.detail > 1) {
                return;
            }
            if (isActive) {
                stop();
            } else if (isStopped && canSend) {
                send(recording as VoiceRecording, recorder.reset);
            } else if (status !== 'requesting') {
                start();
            }
        };

        const wake = useFrameLoop(rootRef, () => {
            const level = isRecording && !isReduced.current ? getLevel() : 0;
            smoothLevel.current = Math.max(level, smoothLevel.current * 0.9);
            rootRef.current?.style.setProperty(
                '--voice-level',
                smoothLevel.current.toFixed(3)
            );
            return isRecording || smoothLevel.current > 0.01;
        });
        useEffect(() => {
            isReduced.current = isMotionReduced();
            wake();
        }, [isRecording, wake]);

        const getMain = (): [string, IconValue] => {
            if (isActive) {
                return isSendingOnStop
                    ? [labels.send, sendIcon]
                    : [labels.stop, stopIcon];
            }
            return isStopped && canSend
                ? [labels.send, sendIcon]
                : [labels.record, micIcon];
        };
        const [mainLabel, mainIcon] = getMain();

        const statusText: Record<RecorderStatus, string> = {
            idle: '',
            requesting: labels.requesting,
            recording: labels.recording,
            paused: labels.paused,
            stopped: labels.ready,
            error: error ? labels.errors[error] : '',
        };
        const hint = {
            idle: trigger === 'hold' ? labels.holdHint : labels.idleHint,
            requesting: labels.requesting,
            error: statusText.error,
        }[status as 'idle' | 'requesting' | 'error'];
        const isHinted = Boolean(hint);
        const waveColor = isStopped ? color : 'neutral';

        return (
            <StyledVoiceRecorder
                {...slot('root')}
                {...rest}
                ref={mergedRef}
                $isCompact={variant === 'compact'}
                $isOpen={isOpen}
                $isUnfolding={variant === 'compact' && isOpen}
            >
                {isOpen && (
                    <StyledRecorderContent
                        {...slot('content')}
                        key={hint ? 'hint' : 'active'}
                        $isHinted={isHinted}
                    >
                        {hint ? (
                            <StyledRecorderHint
                                {...slot('hint')}
                                $color={
                                    status === 'error' ? 'error' : undefined
                                }
                            >
                                {hint}
                            </StyledRecorderHint>
                        ) : (
                            <StyledQuietButton
                                {...slot('discard')}
                                type="button"
                                aria-label={labels.discard}
                                onClick={discard}
                            >
                                <IconSlot
                                    icon={discardIcon}
                                    size="20"
                                    color="currentColor"
                                />
                            </StyledQuietButton>
                        )}
                        {isActive && (
                            <StyledRecorderTime {...slot('time')} role="timer">
                                <StyledRecorderDot
                                    {...slot('dot')}
                                    $isActive={isRecording}
                                />
                                {formatTime(duration)}
                            </StyledRecorderTime>
                        )}
                        {isStopped && (
                            <StyledQuietButton
                                type="button"
                                aria-label={
                                    playback.isPlaying
                                        ? labels.pausePlayback
                                        : labels.play
                                }
                                onClick={playback.toggle}
                                $color={color}
                            >
                                <PlayIcon isPlaying={playback.isPlaying} />
                            </StyledQuietButton>
                        )}
                        {status !== 'error' && (
                            <StyledRecorderWave
                                {...slot('waveform', {
                                    style: {
                                        clipPath: isHeld
                                            ? `inset(-8px ${-drag.x}px -8px 0)`
                                            : undefined,
                                    },
                                })}
                                $isQuiet={!isActive && !isStopped}
                            >
                                <Waveform
                                    height={36}
                                    {...waveform}
                                    color={isActive ? 'error' : waveColor}
                                    isLive={!isStopped}
                                    isPaused={!isRecording}
                                    getLevel={getLevel}
                                    peaks={recording?.peaks}
                                    showFade={isActive}
                                    isPlaying={playback.isPlaying}
                                    progress={
                                        playback.duration
                                            ? playback.time / playback.duration
                                            : 0
                                    }
                                    getProgress={playback.getProgress}
                                    duration={recording?.duration}
                                    onSeek={(progress) =>
                                        playback.seek(
                                            progress * playback.duration
                                        )
                                    }
                                    formatTime={formatTime}
                                    {...(isStopped && {
                                        'aria-label': labels.seek,
                                    })}
                                />
                                {isHeld && isRecording && (
                                    <StyledSlideHint style={{ right: -drag.x }}>
                                        <StyledSlideHintText
                                            $willCancel={willCancel}
                                        >
                                            <IconSlot
                                                icon="chevron-left"
                                                size="16"
                                                color="currentColor"
                                            />
                                            {willCancel
                                                ? labels.releaseToCancel
                                                : labels.slideToCancel}
                                        </StyledSlideHintText>
                                    </StyledSlideHint>
                                )}
                            </StyledRecorderWave>
                        )}
                        {isStopped && (
                            <StyledRecorderTime {...slot('time')}>
                                {formatTime(
                                    playback.isPlaying || playback.time
                                        ? playback.time
                                        : duration
                                )}
                            </StyledRecorderTime>
                        )}
                        {isActive && showPauseButton && !isHeld && (
                            <StyledQuietButton
                                type="button"
                                aria-label={
                                    isPaused ? labels.resume : labels.pause
                                }
                                onClick={
                                    isPaused ? recorder.resume : recorder.pause
                                }
                            >
                                <IconSwap
                                    icon={isPaused ? micIcon : 'pause'}
                                    swapKey={isPaused ? 'resume' : 'pause'}
                                />
                            </StyledQuietButton>
                        )}
                    </StyledRecorderContent>
                )}
                <StyledRecorderMain
                    {...slot('main')}
                    key="main"
                    $isHeld={isHeld}
                    $isHoldable={isHoldable}
                    style={{
                        transform: `translate(${drag.x}px, ${drag.y / 3}px)`,
                    }}
                >
                    {isActive && <StyledRecorderHalo {...slot('halo')} />}
                    {hasLimit && (
                        <StyledRecorderLimit
                            viewBox="0 0 52 52"
                            aria-hidden="true"
                        >
                            <circle
                                cx="26"
                                cy="26"
                                r="25"
                                pathLength={LIMIT_LENGTH}
                                strokeDasharray={LIMIT_LENGTH}
                                strokeDashoffset={
                                    LIMIT_LENGTH *
                                    (1 -
                                        Math.min(
                                            1,
                                            duration / (maxDuration as number)
                                        ))
                                }
                            />
                        </StyledRecorderLimit>
                    )}
                    {isHeld && isRecording && (
                        <StyledRecorderLock
                            {...slot('lock')}
                            aria-hidden="true"
                            title={labels.lock}
                            $isClose={willLock}
                        >
                            <IconSwap
                                icon={willLock ? 'lock' : 'lock-open'}
                                swapKey={willLock ? 'lock' : 'lock-open'}
                                size="16"
                            />
                            <IconSlot
                                icon="chevron-up"
                                size="12"
                                color="currentColor"
                            />
                        </StyledRecorderLock>
                    )}
                    <StyledRoundButton
                        {...slot('mainButton')}
                        ref={mainRef}
                        type="button"
                        aria-label={mainLabel}
                        aria-busy={status === 'requesting' || undefined}
                        disabled={isDisabled && !isActive}
                        onClick={handleMainClick}
                        {...holdProps}
                        onPointerDown={(event) => {
                            wasHeld.current = holdProps.onPointerDown(event);
                        }}
                        $size={44}
                        $color={isActive && !isSendingOnStop ? 'error' : color}
                    >
                        {status === 'requesting' ? (
                            <Icon
                                name="loading"
                                size="20"
                                color="currentColor"
                                loading
                            />
                        ) : (
                            <IconSwap
                                icon={mainIcon}
                                swapKey={mainLabel}
                                size={mainIcon === stopIcon ? '16' : '20'}
                            />
                        )}
                    </StyledRoundButton>
                </StyledRecorderMain>
                <VisuallyHidden>
                    <span role="status">{hasOpened && statusText[status]}</span>
                </VisuallyHidden>
                {recording && (
                    <audio
                        {...playback.audioProps}
                        aria-hidden="true"
                        preload="metadata"
                    >
                        <track kind="captions" />
                    </audio>
                )}
            </StyledVoiceRecorder>
        );
    }
);

VoiceRecorder.displayName = 'NSVoiceRecorder';

export default withVoiceRecorderSlots(VoiceRecorder);
