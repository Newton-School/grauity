import React from 'react';
import { StackProps } from 'ui/elements/Layout/types';
import { NSStack } from 'ui/index';

import renderBoxes from './renderBoxes';

export default {
    title: 'Elements/NSStack',
    component: NSStack,
};

export const Component = (args: StackProps) => (
    <NSStack {...args}>{renderBoxes(3)}</NSStack>
);

Component.args = { gap: '16px', align: 'stretch', justify: 'start' };
