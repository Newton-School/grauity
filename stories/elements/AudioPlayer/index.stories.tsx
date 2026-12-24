import React, { useMemo } from 'react';
import { AudioPlayerProps } from 'ui/elements/Voice';
import { NSAudioPlayer, NSAvatar, NSIconButton } from 'ui/index';

import { createSpeech, getSpeechPeaks } from '../Voice/sound';

export default {
    title: 'Elements/NSAudioPlayer',
    component: NSAudioPlayer,
};

const useSpeech = (duration: number) =>
    useMemo(() => createSpeech(duration), [duration]);

const Template = (args: AudioPlayerProps) => (
    <div style={{ maxWidth: 480, paddingTop: 24 }}>
        <NSAudioPlayer {...args} src={useSpeech(24)} />
    </div>
);

export const Component = Template.bind({});
Component.args = {
    title: 'Weekly update',
    description: 'Recorded by Maya Lin',
    color: 'brand',
    size: 'medium',
    variant: 'raised',
    skipSeconds: 5,
};

export const Small = () => (
    <div style={{ display: 'grid', gap: 12, maxWidth: 420 }}>
        <NSAudioPlayer src={useSpeech(12)} size="small" />
        <NSAudioPlayer
            src={useSpeech(7)}
            size="small"
            variant="plain"
            color="purple"
            media={<NSAvatar name="Omar Haddad" size="medium" />}
        />
    </div>
);

export const WaveformLooks = () => (
    <div style={{ display: 'grid', gap: 16, maxWidth: 480 }}>
        {(['bars', 'baseline', 'ribbon'] as const).map((variant, index) => (
            <NSAudioPlayer
                key={variant}
                src={useSpeech(18 + index)}
                peaks={getSpeechPeaks(18 + index)}
                color={(['brand', 'success', 'warning'] as const)[index]}
                waveform={{ variant, height: 48 }}
                actions={
                    <NSIconButton
                        icon="kebab-vertical"
                        variant="text"
                        color="neutral"
                        size="small"
                        ariaLabel="More"
                    />
                }
                title={['Bars', 'Baseline', 'Ribbon'][index]}
            />
        ))}
    </div>
);

export const DoesNotLoad = () => (
    <div style={{ maxWidth: 480 }}>
        <NSAudioPlayer src="data:audio/wav;base64,AAAA" title="Broken file" />
    </div>
);
