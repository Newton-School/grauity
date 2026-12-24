import {
    AudioPlayerLabels,
    RecorderError,
    VoiceOrbStatus,
    VoiceRecorderLabels,
} from './types';

export const DEFAULT_WIDTH = 320;

export const LEVEL_FLOOR_DB = -52;

export const LEVEL_CEILING_DB = -14;

export const PEAK_INTERVAL = 50;

export const STORED_PEAKS = 160;

export const MAX_LEVELS = 1024;

export const MAX_KNOWN_PEAKS = 50;

export const DECODE_SAMPLE_RATE = 8000;

export const SEEK_STEP_SECONDS = 5;

export const HOLD_THRESHOLD = 280;

export const CANCEL_DISTANCE = 96;

export const LOCK_DISTANCE = 64;

export const MIME_TYPES = [
    'audio/webm;codecs=opus',
    'audio/mp4;codecs=mp4a.40.2',
    'audio/mp4',
    'audio/ogg;codecs=opus',
    'audio/webm',
];

const ERRORS: Record<RecorderError, string> = {
    denied: 'Allow the microphone in your browser, then try again.',
    'no-microphone': 'No microphone found. Connect one, then try again.',
    unsupported: 'This browser cannot record sound.',
    unknown: 'The recording did not start. Try again.',
};

export const VOICE_RECORDER_LABELS: VoiceRecorderLabels = {
    record: 'Record',
    pause: 'Pause',
    resume: 'Resume',
    stop: 'Stop',
    discard: 'Discard',
    send: 'Send',
    lock: 'Slide up to keep recording',
    play: 'Play',
    pausePlayback: 'Pause playback',
    seek: 'Recording position',
    idleHint: 'Tap to record',
    holdHint: 'Hold to record, or tap',
    requesting: 'Waiting for the microphone',
    recording: 'Recording',
    paused: 'Paused',
    ready: 'Recording ready',
    slideToCancel: 'Slide to cancel',
    releaseToCancel: 'Release to cancel',
    errors: ERRORS,
};

export const AUDIO_PLAYER_LABELS: AudioPlayerLabels = {
    play: 'Play',
    pause: 'Pause',
    seek: 'Position',
    speed: (rate) => `Speed ${rate}`,
    skipBack: (seconds) => `Back ${seconds} seconds`,
    skipForward: (seconds) => `Forward ${seconds} seconds`,
    error: 'This audio did not load.',
};

export const VOICE_ORB_LABELS: Record<VoiceOrbStatus, string> = {
    idle: 'Ready',
    listening: 'Listening',
    thinking: 'Thinking',
    speaking: 'Speaking',
};
