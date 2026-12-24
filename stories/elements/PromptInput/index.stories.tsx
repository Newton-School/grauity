import React, { useState } from 'react';
import { PromptInputProps } from 'ui/elements/PromptInput';
import { PromptInputState } from 'ui/elements/PromptInput/types';
import { NSButton, NSChip, NSIconButton, NSPromptInput } from 'ui/index';

export default {
    title: 'Elements/NSPromptInput',
    component: NSPromptInput,
};

const Template = (args: PromptInputProps) => (
    <div style={{ maxWidth: 640 }}>
        <NSPromptInput {...args} />
    </div>
);

const defaultArgs: PromptInputProps = {
    placeholder: 'Ask about your data',
    onSend: () => {},
};

const tools = (
    <>
        <NSIconButton
            icon="paper-clip"
            ariaLabel="Attach a file"
            variant="tertiary"
            color="neutral"
            size="small"
            iconSize="20"
        />
        <NSIconButton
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
    defaultValue: 'Compare March with February',
    attachments: <NSChip onDismiss={() => {}}>orders.csv</NSChip>,
    tools,
};

export const CustomSubmitAndHelper = Template.bind({});

CustomSubmitAndHelper.args = {
    ...defaultArgs,
    defaultValue: 'Write a launch email',
    helpMessage: 'Answers can contain mistakes. Check important facts.',
    renderSubmit: ({ isSendable, send }: PromptInputState) => (
        <NSButton
            size="small"
            icon="sparkle"
            disabled={!isSendable}
            onClick={send}
        >
            Generate
        </NSButton>
    ),
};

export const CharacterLimit = Template.bind({});

CharacterLimit.args = {
    ...defaultArgs,
    maxLength: 40,
    defaultValue: 'This question is a little longer than the limit allows.',
};

export const Loading = Template.bind({});

Loading.args = { ...defaultArgs, loading: true };

export const Disabled = Template.bind({});

Disabled.args = {
    ...defaultArgs,
    isDisabled: true,
    placeholder: 'The assistant is not available now',
};

const StreamingExample = () => {
    const [isStreaming, setIsStreaming] = useState(true);
    return (
        <div style={{ maxWidth: 640 }}>
            <NSPromptInput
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

export const StreamingWithoutLight = Template.bind({});

StreamingWithoutLight.args = {
    ...defaultArgs,
    isStreaming: true,
    showStreamingLight: false,
    onStop: () => {},
};
