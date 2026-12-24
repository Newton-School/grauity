import React from 'react';
import { ContainerProps } from 'ui/elements/Layout/types';
import { NSContainer } from 'ui/index';

import renderBoxes from './renderBoxes';

export default {
    title: 'Elements/NSContainer',
    component: NSContainer,
};

export const Component = (args: ContainerProps) => (
    <NSContainer {...args}>{renderBoxes(2)}</NSContainer>
);

Component.args = { maxWidth: 'mobile', padding: '24px', isCentered: true };
