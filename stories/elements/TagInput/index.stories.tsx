import React from 'react';
import TagInput from 'ui/elements/TagInput';
import { TagInputProps } from 'ui/elements/TagInput/types';

export default {
    title: 'Elements/TagInput',
    component: TagInput,
};

const Template = (args: TagInputProps) => <TagInput {...args} />;

const defaultArgs: TagInputProps = {
    name: 'skills',
    label: 'Skills',
    placeholder: 'Type a skill and press Enter',
    defaultValue: ['React', 'TypeScript', 'SQL'],
    maxTags: 5,
    helpMessage: 'Add up to 5 skills.',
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
    defaultValue: ['asha@example.com'],
    maxTags: undefined,
    validateTag: (tag: string) =>
        tag.includes('@') ? undefined : 'Enter a valid email.',
};

export const ReadOnly = Template.bind({});
ReadOnly.args = { ...defaultArgs, id: 'read-only', isReadOnly: true };

export const Disabled = Template.bind({});
Disabled.args = { ...defaultArgs, id: 'disabled', isDisabled: true };
