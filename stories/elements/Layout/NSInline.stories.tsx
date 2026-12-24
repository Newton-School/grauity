import React from 'react';
import { InlineProps } from 'ui/elements/Layout/types';
import { NSInline } from 'ui/index';

import renderBoxes from './renderBoxes';

export default {
    title: 'Elements/NSInline',
    component: NSInline,
};

export const Component = (args: InlineProps) => (
    <NSInline {...args}>{renderBoxes(12)}</NSInline>
);

Component.args = { gap: '8px', align: 'center', justify: 'start' };
