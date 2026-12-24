import React, { useState } from 'react';
import { WaveformProps } from 'ui/elements/Voice';
import { NSWaveform } from 'ui/index';

import { getSpeechLevel, getSpeechPeaks } from '../Voice/sound';

export default {
    title: 'Elements/NSWaveform',
    component: NSWaveform,
};

const Template = (args: WaveformProps) => {
    const [progress, setProgress] = useState(0.35);
    return (
        <div style={{ maxWidth: 480, paddingTop: 24 }}>
            <NSWaveform
                {...args}
                progress={progress}
                onSeek={setProgress}
                aria-label="Position"
            />
        </div>
    );
};

export const Component = Template.bind({});
Component.args = {
    peaks: getSpeechPeaks(20),
    duration: 20,
    variant: 'bars',
    color: 'brand',
    height: 56,
    barWidth: 3,
    barGap: 2,
};

export const Live = () => (
    <div style={{ display: 'grid', gap: 24, maxWidth: 480 }}>
        <NSWaveform getLevel={getSpeechLevel} color="error" height={56} />
        <NSWaveform
            getLevel={getSpeechLevel}
            color="purple"
            variant="ribbon"
            height={56}
        />
        <NSWaveform
            getLevel={getSpeechLevel}
            color="success"
            variant="baseline"
            height={40}
            barWidth={6}
            barGap={3}
        />
    </div>
);

export const Silence = () => (
    <div style={{ maxWidth: 480 }}>
        <NSWaveform getLevel={() => 0} color="neutral" />
    </div>
);
