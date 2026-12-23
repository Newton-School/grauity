import React from 'react';
import CopyButton from 'ui/elements/CopyButton';
import { CopyButtonProps } from 'ui/elements/CopyButton/types';
import { Inline } from 'ui/elements/Layout';
import Typography from 'ui/elements/Typography';

export default {
    title: 'Elements/CopyButton',
    component: CopyButton,
};

const Template = (args: CopyButtonProps) => <CopyButton {...args} />;

export const Component = Template.bind({});

Component.args = {
    text: 'https://my.newtonschool.co/course/dsa',
    label: 'Copy link',
    copiedLabel: 'Link copied',
};

export const IconOnly = () => (
    <Inline gap="4px">
        <Typography variant="paragraph-md-p3">NST-2027-0418</Typography>
        <CopyButton
            text="NST-2027-0418"
            label="Copy the student ID"
            isIconOnly
        />
    </Inline>
);

export const Disabled = Template.bind({});

Disabled.args = { text: '', isDisabled: true };
