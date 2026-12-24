import React from 'react';
import { CopyButtonProps } from 'ui/elements/CopyButton/types';
import { NSCopyButton, NSInline, NSTypography } from 'ui/index';

export default {
    title: 'Elements/NSCopyButton',
    component: NSCopyButton,
};

const Template = (args: CopyButtonProps) => <NSCopyButton {...args} />;

export const Component = Template.bind({});
Component.args = {
    text: 'https://example.com/invite/8f2k',
    buttonText: 'Copy link',
    copiedText: 'Link copied',
};

export const IconOnly = () => (
    <NSInline gap="4px">
        <NSTypography variant="paragraph-md-p3">INV-2041-0418</NSTypography>
        <NSCopyButton
            text="INV-2041-0418"
            buttonText="Copy the invoice number"
            isIconOnly
        />
    </NSInline>
);

export const CustomIcons = Template.bind({});
CustomIcons.args = {
    text: 'https://example.com/invite/8f2k',
    buttonText: 'Share',
    copiedText: 'Ready to paste',
    variant: 'secondary',
    copyIcon: 'link',
    copiedIcon: 'check-circle-filled',
    resetAfter: 4000,
};

export const Disabled = Template.bind({});
Disabled.args = { text: '', disabled: true };
