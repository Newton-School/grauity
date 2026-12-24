import React, { useState } from 'react';
import { VoiceOrbProps, VoiceOrbStatus } from 'ui/elements/Voice';
import {
    NSInline,
    NSSegmentedControl,
    NSStack,
    NSTypography,
    NSVoiceOrb,
} from 'ui/index';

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
    <NSInline gap="32px">
        {STATUSES.map((status, index) => (
            <NSStack key={status} gap="8px" align="center">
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
            </NSStack>
        ))}
    </NSInline>
);

const capitalize = (text: string) =>
    text.charAt(0).toUpperCase() + text.slice(1);

export const Conversation = () => {
    const [status, setStatus] = useState<VoiceOrbStatus>('listening');
    return (
        <NSStack gap="24px" align="center" style={{ maxWidth: 420 }}>
            <NSVoiceOrb
                status={status}
                size={220}
                icon="mic"
                color={status === 'thinking' ? 'purple' : 'brand'}
                getLevel={getSpeechLevel}
            />
            <NSSegmentedControl
                ariaLabel="Status"
                value={status}
                onChange={(value) => setStatus(value as VoiceOrbStatus)}
                options={STATUSES.map((value) => ({
                    value,
                    label: capitalize(value),
                }))}
            />
        </NSStack>
    );
};
