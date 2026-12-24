import React from 'react';
import { KbdProps } from 'ui/elements/Kbd/types';
import { NSInline, NSKbd, NSStack, NSTypography } from 'ui/index';

export default {
    title: 'Elements/NSKbd',
    component: NSKbd,
};

const Template = (args: KbdProps) => <NSKbd {...args} />;

export const Component = Template.bind({});
Component.args = {
    keys: ['mod', 'K'],
    size: 'medium',
    variant: 'raised',
    platform: 'auto',
};

export const Sizes = () => (
    <NSStack gap="16px">
        {(['small', 'medium'] as const).map((size) => (
            <NSInline key={size} gap="16px">
                <NSKbd size={size}>K</NSKbd>
                <NSKbd size={size} keys={['mod', 'shift', 'P']} />
                <NSKbd size={size} keys={['alt', 'enter']} />
                <NSKbd size={size} keys={['esc']} />
                <NSKbd size={size} keys={['up', 'down', 'left', 'right']} />
                <NSKbd size={size} keys={['backspace']} />
            </NSInline>
        ))}
    </NSStack>
);

export const Plain = () => (
    <NSStack gap="16px">
        {(['small', 'medium'] as const).map((size) => (
            <NSInline key={size} gap="24px">
                <NSKbd variant="plain" size={size}>
                    K
                </NSKbd>
                <NSKbd
                    variant="plain"
                    size={size}
                    keys={['mod', 'shift', 'P']}
                />
                <NSKbd variant="plain" size={size} keys={['alt', 'enter']} />
                <NSKbd variant="plain" size={size} keys={['esc']} />
            </NSInline>
        ))}
    </NSStack>
);

export const Platforms = () => (
    <NSStack gap="12px">
        <NSInline gap="16px">
            <NSKbd platform="apple" keys={['mod', 'K']} />
            <NSKbd platform="apple" keys={['ctrl', 'alt', 'shift', 'delete']} />
        </NSInline>
        <NSInline gap="16px">
            <NSKbd platform="other" keys={['mod', 'K']} separator="+" />
            <NSKbd
                platform="other"
                keys={['ctrl', 'alt', 'shift', 'delete']}
                separator="+"
            />
        </NSInline>
    </NSStack>
);

export const Sequence = Template.bind({});
Sequence.args = { keys: ['G', 'T'], separator: 'then' };

export const InText = () => (
    <NSTypography variant="paragraph-md-p2">
        Press <NSKbd size="small" keys={['mod', 'K']} /> to open the command
        palette, or <NSKbd size="small" keys={['?']} /> to see all shortcuts.
    </NSTypography>
);

export const Customised = Template.bind({});
Customised.args = {
    keys: ['ctrl', 'shift', 'fn'],
    platform: 'other',
    separator: '+',
    keyLabels: {
        ctrl: { symbol: 'Strg', word: 'Steuerung' },
        shift: { symbol: '⇧', word: 'Umschalt' },
        fn: { symbol: 'fn', word: 'Funktion' },
    },
};

export const Listening = () => (
    <NSStack gap="12px">
        <NSTypography variant="paragraph-md-p3">
            Press the keys. Each key goes down when you hold it.
        </NSTypography>
        <NSKbd isListening keys={['shift', 'A', 'enter']} />
    </NSStack>
);
