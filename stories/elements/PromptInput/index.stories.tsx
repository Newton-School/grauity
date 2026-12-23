import React, { useState } from 'react';
import { IconButton } from 'ui/elements/Button';
import Chip from 'ui/elements/Chip';
import PromptInput, { PromptInputProps } from 'ui/elements/PromptInput';

export default {
    title: 'Elements/PromptInput',
    component: PromptInput,
};

const Template = (args: PromptInputProps) => (
    <div style={{ maxWidth: 640 }}>
        <PromptInput {...args} />
    </div>
);

const defaultArgs: PromptInputProps = {
    placeholder: 'Ask about this lecture',
    onSend: () => {},
};

const tools = (
    <>
        <IconButton
            icon="paper-clip"
            ariaLabel="Attach a file"
            variant="tertiary"
            color="neutral"
            size="small"
            iconSize="20"
        />
        <IconButton
            icon="mic"
            ariaLabel="Speak"
            variant="tertiary"
            color="neutral"
            size="small"
            iconSize="20"
        />
    </>
);

export const Component = Template.bind({});

Component.args = { ...defaultArgs };

export const WithToolsAndAttachments = Template.bind({});

WithToolsAndAttachments.args = {
    ...defaultArgs,
    defaultValue: 'Why does this function return undefined?',
    attachments: <Chip>solution.js</Chip>,
    tools,
};

export const CharacterLimit = Template.bind({});

CharacterLimit.args = {
    ...defaultArgs,
    maxLength: 40,
    defaultValue: 'This question is a little longer than the limit allows.',
};

export const Loading = Template.bind({});

Loading.args = { ...defaultArgs, isLoading: true };

export const Disabled = Template.bind({});

Disabled.args = {
    ...defaultArgs,
    isDisabled: true,
    placeholder: 'You used all questions for today',
};

const StreamingExample = () => {
    const [isStreaming, setIsStreaming] = useState(true);
    return (
        <div style={{ maxWidth: 640 }}>
            <PromptInput
                {...defaultArgs}
                tools={tools}
                isStreaming={isStreaming}
                onSend={() => setIsStreaming(true)}
                onStop={() => setIsStreaming(false)}
            />
        </div>
    );
};

export const Streaming = () => <StreamingExample />;
