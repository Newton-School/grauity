import React from 'react';
import Divider from 'ui/elements/Divider';
import { DividerProps } from 'ui/elements/Divider/types';
import { Inline } from 'ui/elements/Layout';
import Typography from 'ui/elements/Typography';

export default {
    title: 'Elements/Divider',
    component: Divider,
};

const Template = (args: DividerProps) => <Divider {...args} />;

export const Component = Template.bind({});

Component.args = { orientation: 'horizontal' };

export const WithLabel = Template.bind({});

WithLabel.args = { label: 'or continue with' };

export const Vertical = () => (
    <Inline gap="12px">
        <Typography variant="paragraph-md-p3">Batch 2027</Typography>
        <Divider orientation="vertical" />
        <Typography variant="paragraph-md-p3">Semester 4</Typography>
        <Divider orientation="vertical" />
        <Typography variant="paragraph-md-p3">Section B</Typography>
    </Inline>
);
