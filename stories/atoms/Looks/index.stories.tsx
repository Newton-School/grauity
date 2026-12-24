import React, { useState } from 'react';
import { CustomLook, Look, LookName } from 'ui/config';
import {
    NSActionRequest,
    NSAvatar,
    NSAvatarGroup,
    NSButton,
    NSCard,
    NSChip,
    NSConfigProvider,
    NSGrid,
    NSIconButton,
    NSInline,
    NSModal,
    NSProgressBar,
    NSPromptInput,
    NSSegmentedControl,
    NSStack,
    NSStatTile,
    NSSwitch,
    NSTextField,
    NSTypography,
} from 'ui/index';

export default {
    title: 'Atoms/Looks',
    parameters: { layout: 'fullscreen' },
};

const LOOKS: { value: LookName; label: string }[] = [
    { value: 'solid', label: 'Solid' },
    { value: 'glass', label: 'Glass' },
    { value: 'liquid-glass', label: 'Liquid glass' },
    { value: 'neon', label: 'Neon' },
];

const Scene = ({ children }: { children: React.ReactNode }) => (
    <div style={{ position: 'relative', margin: -16, overflow: 'hidden' }}>
        <svg
            viewBox="0 0 1200 800"
            preserveAspectRatio="xMidYMid slice"
            aria-hidden="true"
            style={{ position: 'absolute', width: '100%', height: '100%' }}
        >
            <rect
                width="1200"
                height="800"
                fill="var(--bg-subtle-secondary-default)"
            />
            <circle cx="170" cy="150" r="250" fill="#2989ff" />
            <circle cx="560" cy="330" r="170" fill="#7b55ee" />
            <circle cx="1040" cy="120" r="210" fill="#feb000" />
            <circle cx="960" cy="650" r="270" fill="#13b97c" />
            <circle cx="230" cy="700" r="190" fill="#f8636b" />
            <g fill="none" stroke="#ffffff" strokeWidth="3" opacity="0.6">
                {Array.from({ length: 16 }, (_, index) => (
                    <circle key={index} cx="620" cy="420" r={40 + index * 44} />
                ))}
            </g>
        </svg>
        <div style={{ position: 'relative', padding: 32 }}>{children}</div>
    </div>
);

const Samples = () => {
    const [range, setRange] = useState('week');
    const [isOn, setIsOn] = useState(true);
    const [draft, setDraft] = useState('');

    return (
        <NSGrid minColumnWidth="280px" gap="20px" align="start">
            <NSStatTile
                label="Revenue"
                value="$48,210"
                icon="growth-up"
                color="brand"
                change={{ value: '12.4%', direction: 'up' }}
                helpMessage="vs last month"
                trend={[22, 26, 24, 31, 29, 36, 34, 41, 39, 48]}
            />
            <NSCard padding="20px">
                <NSStack gap="16px">
                    <NSInline style={{ justifyContent: 'space-between' }}>
                        <NSTypography variant="heading-sb-h6">
                            Team
                        </NSTypography>
                        <NSChip variant="success">Active</NSChip>
                    </NSInline>
                    <NSAvatarGroup ariaLabel="Team">
                        <NSAvatar name="Ada Lovelace" />
                        <NSAvatar name="Grace Hopper" />
                        <NSAvatar name="Alan Turing" />
                        <NSAvatar name="Mary Shaw" />
                    </NSAvatarGroup>
                    <NSProgressBar
                        label="Storage"
                        value={68}
                        valueText="68%"
                        color="purple"
                    />
                </NSStack>
            </NSCard>
            <NSCard padding="20px">
                <NSStack gap="16px">
                    <NSSegmentedControl
                        ariaLabel="Range"
                        fullWidth
                        value={range}
                        onChange={setRange}
                        options={[
                            { value: 'day', label: 'Day' },
                            { value: 'week', label: 'Week' },
                            { value: 'month', label: 'Month' },
                        ]}
                    />
                    <NSSwitch
                        label="Send a weekly report"
                        isChecked={isOn}
                        onChange={setIsOn}
                    />
                    <NSTextField name="email" placeholder="Work email" />
                </NSStack>
            </NSCard>
            <NSStack gap="12px">
                <NSInline>
                    <NSButton>Save</NSButton>
                    <NSButton color="success">Publish</NSButton>
                    <NSButton color="error">Delete</NSButton>
                </NSInline>
                <NSInline>
                    <NSButton variant="secondary" color="neutral">
                        Cancel
                    </NSButton>
                    <NSButton variant="secondary">Share</NSButton>
                    <NSIconButton
                        icon="gear"
                        variant="secondary"
                        color="neutral"
                        ariaLabel="Settings"
                    />
                </NSInline>
            </NSStack>
            <NSActionRequest
                title="Send the report to 42 people?"
                description="It goes out at 9:00."
                icon="message"
            />
            <NSPromptInput
                value={draft}
                onChange={setDraft}
                onSend={() => {}}
            />
        </NSGrid>
    );
};

export const Playground = () => {
    const [look, setLook] = useState<LookName>('liquid-glass');

    return (
        <Scene>
            <NSConfigProvider look={look}>
                <NSStack gap="24px">
                    <NSSegmentedControl
                        ariaLabel="Look"
                        value={look}
                        onChange={(value) => setLook(value as LookName)}
                        options={LOOKS}
                    />
                    <Samples />
                </NSStack>
            </NSConfigProvider>
        </Scene>
    );
};

const createLookStory = (look: Look) => () =>
    (
        <Scene>
            <NSConfigProvider look={look}>
                <Samples />
            </NSConfigProvider>
        </Scene>
    );

export const Solid = createLookStory('solid');
export const Glass = createLookStory('glass');
export const LiquidGlass = createLookStory('liquid-glass');
export const Neon = createLookStory('neon');

const SUNSET: CustomLook = {
    name: 'sunset',
    base: 'glass',
    light: {
        '--bg-emphasis-brand-default': '#a83e00',
        '--bg-emphasis-brand-hover': '#802d00',
        '--text-emphasis-brand-default': '#802d00',
        '--bg-subtle-raised-default': 'rgba(255, 241, 229, 0.72)',
    },
    dark: {
        '--bg-emphasis-brand-default': '#de5a02',
        '--bg-emphasis-brand-hover': '#a83e00',
        '--text-emphasis-brand-default': '#ffb286',
        '--bg-subtle-raised-default': 'rgba(68, 23, 4, 0.56)',
    },
};

export const Custom = createLookStory(SUNSET);

export const OneComponent = () => (
    <Scene>
        <NSInline gap="16px">
            {LOOKS.map(({ value, label }) => (
                <NSCard key={value} look={value} padding="20px">
                    <NSStack gap="12px">
                        <NSTypography variant="heading-sb-h6">
                            {label}
                        </NSTypography>
                        <NSButton>Continue</NSButton>
                    </NSStack>
                </NSCard>
            ))}
        </NSInline>
    </Scene>
);

export const InsideAPortal = () => (
    <Scene>
        <div style={{ height: 320 }} />
        <NSModal
            look="glass"
            isOpen
            hideOnClickAway
            title="Delete the file?"
            description="You cannot get it back."
        >
            <NSButton color="error">Delete</NSButton>
        </NSModal>
    </Scene>
);
