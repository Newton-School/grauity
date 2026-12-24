import React from 'react';
import { IconTileProps } from 'ui/elements/IconTile/types';
import { ComponentColor } from 'ui/foundations';
import { NSIconTile, NSInline, NSStack } from 'ui/index';

export default {
    title: 'Elements/NSIconTile',
    component: NSIconTile,
};

const COLORS: ComponentColor[] = [
    'neutral',
    'brand',
    'success',
    'warning',
    'error',
    'yellow',
    'purple',
];

const Template = (args: IconTileProps) => <NSIconTile {...args} />;

export const Component = Template.bind({});

Component.args = {
    icon: 'bell',
    color: 'brand',
    size: 'medium',
    variant: 'subtle',
    shape: 'square',
};

export const Variants = () => (
    <NSStack gap="16px">
        {(['subtle', 'solid', 'raised'] as const).map((variant) => (
            <NSInline key={variant} gap="12px">
                {COLORS.map((color) => (
                    <NSIconTile
                        key={color}
                        icon="thunder-filled"
                        color={color}
                        variant={variant}
                    />
                ))}
            </NSInline>
        ))}
    </NSStack>
);

export const Sizes = () => (
    <NSInline gap="12px">
        <NSIconTile icon="folder" color="purple" size="small" />
        <NSIconTile icon="folder" color="purple" size="medium" />
        <NSIconTile icon="folder" color="purple" size="large" />
        <NSIconTile icon="folder" color="purple" size="extra-large" />
    </NSInline>
);

export const CustomIcon = () => (
    <NSIconTile
        color="success"
        size="large"
        shape="circle"
        icon={
            <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
                <path
                    d="M3 17V9h3v8zM8.5 17V3h3v14zM14 17v-5h3v5z"
                    fill="currentColor"
                />
            </svg>
        }
    />
);
