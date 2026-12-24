import React from 'react';

import { SlotProps } from '../../config';
import { ComponentColor } from '../../foundations';
import { IconValue } from '../Icon';
import {
    AudioPlayerSlot,
    VoiceOrbSlot,
    VoiceRecorderSlot,
    WaveformSlot,
} from './config';

export type LevelReader = () => number;

export type WaveformVariant = 'bars' | 'baseline' | 'ribbon';

export interface WaveformProps
    extends Omit<React.HTMLAttributes<HTMLDivElement>, 'color' | 'children'>,
        SlotProps<WaveformSlot> {
    peaks?: number[];
    stream?: MediaStream | null;
    getLevel?: LevelReader;
    isLive?: boolean;
    isPaused?: boolean;
    isPlaying?: boolean;
    progress?: number;
    getProgress?: () => number;
    onSeek?: (progress: number) => void;
    duration?: number;
    variant?: WaveformVariant;
    color?: ComponentColor;
    height?: number;
    barWidth?: number;
    barGap?: number;
    sampleInterval?: number;
    sensitivity?: number;
    showFade?: boolean;
    showTimeOnHover?: boolean;
    isDisabled?: boolean;
    formatTime?: (seconds: number) => string;
    ariaLabel?: string;
}

export type RecorderStatus =
    | 'idle'
    | 'requesting'
    | 'recording'
    | 'paused'
    | 'stopped'
    | 'error';

export type RecorderError =
    | 'denied'
    | 'no-microphone'
    | 'unsupported'
    | 'unknown';

export interface VoiceRecording {
    blob: Blob;
    url: string;
    duration: number;
    peaks: number[];
    mimeType: string;
}

export interface UseVoiceRecorderOptions {
    maxDuration?: number;
    audioConstraints?: Exclude<MediaStreamConstraints['audio'], boolean>;
    mimeTypes?: string[];
    audioBitsPerSecond?: number;
    onStart?: () => void;
    onComplete?: (recording: VoiceRecording) => void;
    onError?: (error: RecorderError) => void;
}

export interface VoiceRecorderState {
    status: RecorderStatus;
    error: RecorderError | null;
    duration: number;
    recording: VoiceRecording | null;
    stream: MediaStream | null;
    getLevel: LevelReader;
    start: () => Promise<void>;
    pause: () => void;
    resume: () => void;
    stop: () => void;
    reset: (options?: { shouldKeepUrl?: boolean }) => void;
}

export interface VoiceRecorderLabels {
    record: string;
    pause: string;
    resume: string;
    stop: string;
    discard: string;
    send: string;
    lock: string;
    play: string;
    pausePlayback: string;
    seek: string;
    idleHint: string;
    holdHint: string;
    requesting: string;
    recording: string;
    paused: string;
    ready: string;
    slideToCancel: string;
    releaseToCancel: string;
    errors: Record<RecorderError, string>;
}

type WaveformLook = Pick<
    WaveformProps,
    | 'variant'
    | 'height'
    | 'barWidth'
    | 'barGap'
    | 'sampleInterval'
    | 'sensitivity'
    | 'showFade'
>;

export interface VoiceRecorderProps
    extends UseVoiceRecorderOptions,
        Omit<
            React.HTMLAttributes<HTMLDivElement>,
            'color' | 'children' | 'onError'
        >,
        SlotProps<VoiceRecorderSlot> {
    onSend?: (recording: VoiceRecording) => void;
    onDiscard?: () => void;
    onStatusChange?: (status: RecorderStatus) => void;
    variant?: 'bar' | 'compact';
    trigger?: 'tap' | 'hold';
    showReview?: boolean;
    showPauseButton?: boolean;
    showLimitRing?: boolean;
    color?: ComponentColor;
    waveform?: WaveformLook;
    micIcon?: IconValue;
    stopIcon?: IconValue;
    sendIcon?: IconValue;
    discardIcon?: IconValue;
    isDisabled?: boolean;
    formatTime?: (seconds: number) => string;
    labels?: Partial<Omit<VoiceRecorderLabels, 'errors'>> & {
        errors?: Partial<Record<RecorderError, string>>;
    };
}

export interface AudioPlayerLabels {
    play: string;
    pause: string;
    seek: string;
    speed: (rate: string) => string;
    skipBack: (seconds: number) => string;
    skipForward: (seconds: number) => string;
    error: string;
}

export interface AudioPlayerProps
    extends Omit<
            React.HTMLAttributes<HTMLDivElement>,
            'color' | 'title' | 'children' | 'onPlay' | 'onPause' | 'onEnded'
        >,
        SlotProps<AudioPlayerSlot> {
    src: string;
    peaks?: number[];
    duration?: number;
    title?: React.ReactNode;
    description?: React.ReactNode;
    media?: React.ReactNode;
    actions?: React.ReactNode;
    variant?: 'raised' | 'plain';
    size?: 'small' | 'medium';
    color?: ComponentColor;
    waveform?: WaveformLook;
    rates?: number[];
    skipSeconds?: number;
    preload?: 'none' | 'metadata' | 'auto';
    shouldReadPeaks?: boolean;
    shouldPauseOthers?: boolean;
    isDisabled?: boolean;
    onPlay?: () => void;
    onPause?: () => void;
    onEnded?: () => void;
    onTimeChange?: (seconds: number) => void;
    formatTime?: (seconds: number) => string;
    labels?: Partial<AudioPlayerLabels>;
}

export type VoiceOrbStatus = 'idle' | 'listening' | 'thinking' | 'speaking';

export interface VoiceOrbProps
    extends Omit<React.HTMLAttributes<HTMLDivElement>, 'color'>,
        SlotProps<VoiceOrbSlot> {
    status?: VoiceOrbStatus;
    stream?: MediaStream | null;
    getLevel?: LevelReader;
    size?: number;
    color?: ComponentColor;
    icon?: IconValue;
    barCount?: number;
    barWidth?: number;
    sensitivity?: number;
    labels?: Partial<Record<VoiceOrbStatus, string>>;
}
