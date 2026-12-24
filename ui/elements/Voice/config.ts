import { createConfigurable } from '../../config';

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

export const { configure: configureWaveform, useSlot: useWaveformSlot } =
    createConfigurable<WaveformSlot>('Waveform');

export const {
    configure: configureVoiceRecorder,
    useSlot: useVoiceRecorderSlot,
} = createConfigurable<VoiceRecorderSlot>('VoiceRecorder');

export const { configure: configureAudioPlayer, useSlot: useAudioPlayerSlot } =
    createConfigurable<AudioPlayerSlot>('AudioPlayer');

export const { configure: configureVoiceOrb, useSlot: useVoiceOrbSlot } =
    createConfigurable<VoiceOrbSlot>('VoiceOrb');
