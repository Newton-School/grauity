import React from 'react';
import { GridProps } from 'ui/elements/Layout/types';
import { NSGrid } from 'ui/index';

import renderBoxes from './renderBoxes';

export default {
    title: 'Elements/NSGrid',
    component: NSGrid,
};

export const ResponsiveGrid = (args: GridProps) => (
    <NSGrid {...args}>{renderBoxes(8)}</NSGrid>
);

ResponsiveGrid.args = {
    gap: '16px',
    columns: { mobile: 1, tablet: 2, laptop: 3, desktop: 4 },
};

export const AutoFitGrid = (args: GridProps) => (
    <NSGrid {...args}>{renderBoxes(6)}</NSGrid>
);

AutoFitGrid.args = { gap: '16px', minColumnWidth: '240px' };
