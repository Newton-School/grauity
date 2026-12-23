import React from 'react';
import { Grid, Inline, Stack } from 'ui/elements/Layout';
import { GridProps, InlineProps, StackProps } from 'ui/elements/Layout/types';

export default {
    title: 'Elements/Layout',
    component: Stack,
};

const boxStyle: React.CSSProperties = {
    padding: 'var(--spacing-16px, 16px)',
    borderRadius: 'var(--corner-radius-8px, 8px)',
    background: 'var(--bg-subtle-brand-default, #e5f1ff)',
    color: 'var(--text-emphasis-primary-default, #16191d)',
};

const renderBoxes = (count: number) =>
    Array.from({ length: count }, (_, index) => `Week ${index + 1}`).map(
        (label) => (
            <div key={label} style={boxStyle}>
                {label}
            </div>
        )
    );

export const VerticalStack = (args: StackProps) => (
    <Stack {...args}>{renderBoxes(3)}</Stack>
);

VerticalStack.args = { gap: '16px', align: 'stretch', justify: 'start' };

export const InlineRow = (args: InlineProps) => (
    <Inline {...args}>{renderBoxes(12)}</Inline>
);

InlineRow.args = { gap: '8px', align: 'center', justify: 'start' };

export const ResponsiveGrid = (args: GridProps) => (
    <Grid {...args}>{renderBoxes(8)}</Grid>
);

ResponsiveGrid.args = {
    gap: '16px',
    columns: { mobile: 1, tablet: 2, laptop: 3, desktop: 4 },
};

export const AutoFitGrid = (args: GridProps) => (
    <Grid {...args}>{renderBoxes(6)}</Grid>
);

AutoFitGrid.args = { gap: '16px', minColumnWidth: '240px' };
