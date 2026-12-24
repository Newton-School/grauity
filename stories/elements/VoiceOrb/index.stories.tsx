import React from 'react';
import { VoiceOrbProps, VoiceOrbStatus } from 'ui/elements/Voice';
import { NSTypography, NSVoiceOrb } from 'ui/index';

import { getSpeechLevel } from '../Voice/sound';

const STATUSES: VoiceOrbStatus[] = [
    'idle',
    'listening',
    'thinking',
    'speaking',
];

export default {
    title: 'Elements/NSVoiceOrb',
    component: NSVoiceOrb,
    argTypes: { status: { control: 'radio', options: STATUSES } },
};

const Template = (args: VoiceOrbProps) => (
    <NSVoiceOrb {...args} getLevel={getSpeechLevel} />
);

export const Component = Template.bind({});
Component.args = {
    status: 'listening',
    size: 200,
    color: 'brand',
    icon: 'mic',
};

export const AllStates = () => (
    <div
        style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            gap: 32,
        }}
    >
        {STATUSES.map((status, index) => (
            <div key={status} style={{ textAlign: 'center' }}>
                <NSVoiceOrb
                    status={status}
                    size={132}
                    getLevel={getSpeechLevel}
                    color={
                        (['neutral', 'brand', 'purple', 'success'] as const)[
                            index
                        ]
                    }
                />
                <NSTypography
                    variant="paragraph-md-p2"
                    color="var(--text-emphasis-primary-default, #16191d)"
                >
                    {status}
                </NSTypography>
            </div>
        ))}
    </div>
);
