import React from 'react';
import { TagInputProps } from 'ui/elements/TagInput/types';
import { NSTagInput } from 'ui/index';

export default {
    title: 'Elements/NSTagInput',
    component: NSTagInput,
};

const Template = (args: TagInputProps) => <NSTagInput {...args} />;

const defaultArgs: TagInputProps = {
    name: 'labels',
    label: 'Labels',
    placeholder: 'Type a label and press Enter',
    defaultValue: ['Design', 'Website', 'Urgent'],
    maxTags: 5,
    helpMessage: 'Add up to 5 labels.',
    isDisabled: false,
    isReadOnly: false,
};

export const Component = Template.bind({});
Component.args = defaultArgs;

export const Empty = Template.bind({});
Empty.args = { ...defaultArgs, id: 'empty', defaultValue: [] };

export const Emails = Template.bind({});
Emails.args = {
    ...defaultArgs,
    id: 'emails',
    name: 'emails',
    label: 'Invite by email',
    placeholder: 'name@example.com',
    helpMessage: 'You can paste many emails.',
    defaultValue: ['maya@example.com', 'omar@example.com'],
    maxTags: undefined,
    icon: 'email',
    tagColor: 'brand',
    validateTag: (tag: string) =>
        tag.includes('@') ? undefined : 'Enter a valid email.',
};

export const ReadOnly = Template.bind({});
ReadOnly.args = { ...defaultArgs, id: 'read-only', isReadOnly: true };

export const Disabled = Template.bind({});
Disabled.args = { ...defaultArgs, id: 'disabled', isDisabled: true };
