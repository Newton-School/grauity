import { createSlots } from '../../slots';

export type WaveformSlot = 'track' | 'played' | 'time';

export type VoiceRecorderSlot =
    | 'content'
    | 'discard'
    | 'dot'
    | 'halo'
    | 'hint'
    | 'lock'
    | 'main'
    | 'mainButton'
    | 'time'
    | 'waveform';

export type AudioPlayerSlot =
    | 'body'
    | 'button'
    | 'controls'
    | 'description'
    | 'error'
    | 'header'
    | 'rate'
    | 'text'
    | 'time'
    | 'title'
    | 'waveform';

export type VoiceOrbSlot = 'core' | 'halo' | 'ring';

export const { withSlots: withWaveformSlots, useSlot: useWaveformSlot } =
    createSlots<WaveformSlot>('Waveform');

export const {
    withSlots: withVoiceRecorderSlots,
    useSlot: useVoiceRecorderSlot,
} = createSlots<VoiceRecorderSlot>('VoiceRecorder');

export const { withSlots: withAudioPlayerSlots, useSlot: useAudioPlayerSlot } =
    createSlots<AudioPlayerSlot>('AudioPlayer');

export const { withSlots: withVoiceOrbSlots, useSlot: useVoiceOrbSlot } =
    createSlots<VoiceOrbSlot>('VoiceOrb');
