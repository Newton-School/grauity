import React, { useState } from 'react';
import { VoiceRecorderProps, VoiceRecording } from 'ui/elements/Voice';
import {
    NSAudioPlayer,
    NSConfigProvider,
    NSStack,
    NSTypography,
    NSVoiceRecorder,
} from 'ui/index';

export default {
    title: 'Elements/NSVoiceRecorder',
    component: NSVoiceRecorder,
    argTypes: {
        variant: { control: 'radio', options: ['bar', 'compact'] },
        trigger: { control: 'radio', options: ['tap', 'hold'] },
    },
};

const Template = (args: VoiceRecorderProps) => (
    <div style={{ maxWidth: 480, paddingTop: 72 }}>
        <NSVoiceRecorder {...args} />
    </div>
);

export const Component = Template.bind({});
Component.args = { variant: 'bar', trigger: 'tap', showReview: true };

export const HoldToRecord = Template.bind({});
HoldToRecord.args = { trigger: 'hold', color: 'purple' };

export const WithTimeLimit = Template.bind({});
WithTimeLimit.args = { maxDuration: 15 };

export const Compact = () => (
    <div
        style={{
            display: 'flex',
            justifyContent: 'flex-end',
            maxWidth: 480,
        }}
    >
        <NSVoiceRecorder variant="compact" />
    </div>
);

export const SendsVoiceNotes = () => {
    const [notes, setNotes] = useState<VoiceRecording[]>([]);
    const handleSend = (recording: VoiceRecording) =>
        setNotes((previous) => [...previous, recording]);
    return (
        <NSStack gap="16px" style={{ maxWidth: 480 }}>
            {notes.length === 0 && (
                <NSTypography
                    variant="paragraph-md-p2"
                    color="var(--text-emphasis-secondary-default, #5b6271)"
                >
                    Your voice notes show here.
                </NSTypography>
            )}
            {notes.map((note) => (
                <NSAudioPlayer
                    key={note.duration}
                    src={note.blob}
                    peaks={note.peaks}
                    duration={note.duration}
                    size="small"
                />
            ))}
            <NSVoiceRecorder onSend={handleSend} />
        </NSStack>
    );
};

export const OwnTexts = () => (
    <NSConfigProvider
        components={{
            NSVoiceRecorder: {
                labels: { idleHint: 'Appuyez pour enregistrer' },
            },
        }}
    >
        <div style={{ maxWidth: 480 }}>
            <NSVoiceRecorder color="success" waveform={{ variant: 'ribbon' }} />
        </div>
    </NSConfigProvider>
);
