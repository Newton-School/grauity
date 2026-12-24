import React, { useState } from 'react';
import {
    ActionRequestProps,
    ActionRequestStatus,
} from 'ui/elements/ActionRequest/types';
import { NSActionRequest, NSButton, NSCodeBlock, NSStack } from 'ui/index';

export default {
    title: 'Elements/NSActionRequest',
    component: NSActionRequest,
};

const DETAILS = [
    { label: 'To', value: '42 people in Weekly update' },
    { label: 'Subject', value: 'What changed this week' },
    { label: 'Send time', value: 'Now' },
];

const Frame = ({ children }: { children: React.ReactNode }) => (
    <div style={{ maxWidth: 520 }}>{children}</div>
);

const Template = (args: ActionRequestProps) => {
    const [status, setStatus] = useState<ActionRequestStatus>('pending');

    const handleApprove = () => {
        setStatus('running');
        window.setTimeout(() => setStatus('approved'), 1200);
    };

    return (
        <Frame>
            <NSStack gap="12px">
                <NSActionRequest
                    {...args}
                    status={status}
                    onApprove={handleApprove}
                    onDeny={() => setStatus('denied')}
                />
                {status !== 'pending' && (
                    <NSButton
                        variant="text"
                        size="small"
                        onClick={() => setStatus('pending')}
                    >
                        Start again
                    </NSButton>
                )}
            </NSStack>
        </Frame>
    );
};

export const Component = Template.bind({});

Component.args = {
    title: 'Send the email to 42 people?',
    description:
        'The assistant wrote the message. Check it before it goes out.',
    icon: 'email',
    color: 'brand',
    details: DETAILS,
    showRemember: true,
};

export const Risky = () => (
    <Frame>
        <NSActionRequest
            title="Delete 3 folders?"
            description="You cannot undo this action."
            icon="bin"
            color="error"
            onApprove={() => {}}
            onDeny={() => {}}
            onEdit={() => {}}
            labels={{ approve: 'Delete folders', deny: 'Keep them' }}
        >
            <NSCodeBlock
                code={'rm -r ./drafts\nrm -r ./exports\nrm -r ./tmp'}
                showCopyButton={false}
            />
        </NSActionRequest>
    </Frame>
);

export const Statuses = () => (
    <Frame>
        <NSStack gap="12px">
            <NSActionRequest
                status="running"
                title="Send the email to 42 people"
                details={DETAILS}
            />
            <NSActionRequest
                status="approved"
                title="Create the calendar event"
                resolution="Allowed by Ana, 10:42"
                details={DETAILS}
            />
            <NSActionRequest
                status="denied"
                title="Delete 3 folders"
                details={DETAILS}
            />
            <NSActionRequest
                status="failed"
                title="Export the report"
                resolution="The connection closed"
                details={DETAILS}
                defaultExpanded
            />
        </NSStack>
    </Frame>
);

export const CustomActions = () => (
    <Frame>
        <NSActionRequest
            title="Read the files in this folder?"
            icon="folder-open"
            color="purple"
            renderActions={({ approve, deny }) => (
                <>
                    <NSButton
                        size="small"
                        variant="text"
                        color="neutral"
                        onClick={deny}
                    >
                        Not now
                    </NSButton>
                    <NSButton
                        size="small"
                        variant="secondary"
                        onClick={approve}
                    >
                        Only this time
                    </NSButton>
                    <NSButton size="small" onClick={approve}>
                        For this session
                    </NSButton>
                </>
            )}
        />
    </Frame>
);

export const HoldToApprove = Template.bind({});

HoldToApprove.args = {
    title: 'Delete 3 folders?',
    description: 'You cannot undo this action.',
    icon: 'bin',
    color: 'error',
    approveMode: 'hold',
    holdDuration: 1200,
    labels: { approve: 'Hold to delete', deny: 'Keep them' },
};
