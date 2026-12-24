import React from 'react';
import { DividerProps } from 'ui/elements/Divider/types';
import { NSDivider, NSInline, NSStack, NSTypography } from 'ui/index';

export default {
    title: 'Elements/NSDivider',
    component: NSDivider,
};

const Template = (args: DividerProps) => <NSDivider {...args} />;

export const Component = Template.bind({});

Component.args = { orientation: 'horizontal' };

export const WithLabel = Template.bind({});

WithLabel.args = { label: 'or continue with' };

export const Variants = () => (
    <NSStack gap="24px">
        <NSDivider variant="dashed" />
        <NSDivider variant="fade" />
        <NSDivider variant="fade" label="Yesterday" />
        <NSDivider align="start" label="Details" />
        <NSDivider
            align="end"
            variant="dashed"
            color="var(--border-moderate-brand-default, #0673f9)"
            label="New"
        />
    </NSStack>
);

export const Vertical = () => (
    <NSInline gap="12px">
        <NSTypography variant="paragraph-md-p3">Version 2.4</NSTypography>
        <NSDivider orientation="vertical" />
        <NSTypography variant="paragraph-md-p3">4 files</NSTypography>
        <NSDivider orientation="vertical" />
        <NSTypography variant="paragraph-md-p3">Section B</NSTypography>
    </NSInline>
);
