import { Meta, StoryFn } from '@storybook/react';
import React from 'react';
import Button from 'ui/elements/Button';
import { Icon, IconProps } from 'ui/elements/Icon';
import { Inline, Stack } from 'ui/elements/Layout';

export default {
    title: 'Elements/Icon',
    component: Icon,
    argTypes: {
        as: {
            control: {
                disable: true,
            },
        },
        name: {
            control: {
                type: 'select',
            },
        },
    },
} as Meta<typeof Icon>;

const Template: StoryFn<typeof Icon> = (args) => <Icon {...args} />;

const defaultArgs = {
    name: 'sparkle',
    color: 'var(--text-emphasis-primary-default, #16191d)',
    size: '32',
};

export const Default = Template.bind({});
Default.args = {
    ...defaultArgs,
};
Default.parameters = {
    docs: {
        description: {
            story: 'An icon in the default format with color and size.',
        },
    },
};

export const NormalIcon = Template.bind({});
NormalIcon.args = {
    ...defaultArgs,
};
NormalIcon.parameters = {
    docs: {
        description: {
            story: 'An icon in the default format with color and size.',
        },
    },
};

export const DisabledIcon = Template.bind({});
DisabledIcon.args = {
    ...defaultArgs,
    disabled: true,
};
DisabledIcon.parameters = {
    docs: {
        description: {
            story: 'An icon can show if it is in a disabled state.',
        },
    },
};

export const LoadingIcon = Template.bind({});
LoadingIcon.args = {
    ...defaultArgs,
    loading: true,
};
LoadingIcon.parameters = {
    docs: {
        description: {
            story: 'An icon can be used as a simple loader directly.',
        },
    },
};

export const IconsSize = Template.bind({});
IconsSize.args = {
    ...defaultArgs,
    size: '12',
};
IconsSize.parameters = {
    docs: {
        description: {
            story: 'An icon can vary in size.',
        },
    },
};

export const FlippedIcon = Template.bind({});
FlippedIcon.args = {
    ...defaultArgs,
    flipped: 'vertically',
};
FlippedIcon.parameters = {
    docs: {
        description: {
            story: 'An icon can be flipped.',
        },
    },
};

export const RotatedIcon = Template.bind({});
RotatedIcon.args = {
    ...defaultArgs,
    rotated: 'clockwise',
};
RotatedIcon.parameters = {
    docs: {
        description: {
            story: 'An icon can be rotated.',
        },
    },
};

export const BorderIcon = Template.bind({});
BorderIcon.args = {
    ...defaultArgs,
    bordered: true,
};
BorderIcon.parameters = {
    docs: {
        description: {
            story: 'An icon can be formatted to appear bordered.',
        },
    },
};

export const CircularIcon = Template.bind({});
CircularIcon.args = {
    ...defaultArgs,
    circular: true,
};
CircularIcon.parameters = {
    docs: {
        description: {
            story: 'An icon can be formatted to appear circular.',
        },
    },
};

export const InvertedBorderedIcon = Template.bind({});
InvertedBorderedIcon.args = {
    ...defaultArgs,
    bordered: true,
    inverted: true,
};
InvertedBorderedIcon.parameters = {
    docs: {
        description: {
            story: 'An icon can have its colors inverted.',
        },
    },
};

export const InvertedCircularIcon = Template.bind({});
InvertedCircularIcon.args = {
    ...defaultArgs,
    circular: true,
    inverted: true,
};
InvertedCircularIcon.parameters = {
    docs: {
        description: {
            story: 'An icon can have its colors inverted.',
        },
    },
};

const ICONS = [
    'folder',
    'briefcase',
    'bell',
    'gear',
    'heart',
    'message',
    'database',
    'shield-check',
    'calender',
    'image',
    'bulb',
] as IconProps['name'][];

const ICON_COLORS = ['brand', 'purple', 'success', 'warning', 'error'].map(
    (tone) => `var(--text-emphasis-${tone}-default)`
);

export const Duotone = () => (
    <Stack gap="24px">
        {(['line', 'duotone'] as const).map((variant) => (
            <Inline key={variant} gap="24px">
                {ICONS.map((name, index) => (
                    <Icon
                        key={name}
                        name={name}
                        size="28"
                        variant={variant}
                        color={ICON_COLORS[index % ICON_COLORS.length]}
                    />
                ))}
            </Inline>
        ))}
    </Stack>
);
Duotone.parameters = {
    docs: {
        description: {
            story: 'The duotone variant puts a soft fill of the same colour behind the lines.',
        },
    },
};

export const MovesOnHover = () => (
    <Inline gap="12px">
        {(
            [
                ['Next', 'arrow-right'],
                ['Download', 'download'],
                ['Settings', 'gear'],
                ['Alerts', 'bell'],
                ['Like', 'heart'],
                ['Delete', 'bin'],
                ['Search', 'search'],
            ] as const
        ).map(([label, name]) => (
            <Button
                key={name}
                variant="secondary"
                color="neutral"
                icon={
                    <Icon
                        name={name}
                        size="20"
                        color="currentColor"
                        animation="auto"
                    />
                }
            >
                {label}
            </Button>
        ))}
    </Inline>
);
MovesOnHover.parameters = {
    docs: {
        description: {
            story: 'With animation="auto" each icon moves in a way that fits its name while the pointer is on the button.',
        },
    },
};
