import React, { useEffect, useState } from 'react';
import Button from 'ui/elements/Button';
import Chip from 'ui/elements/Chip';
import Timeline from 'ui/elements/Timeline';
import { TimelineItemData, TimelineProps } from 'ui/elements/Timeline/types';
import Typography from 'ui/elements/Typography';

export default {
    title: 'Elements/Timeline',
    component: Timeline,
};

const Template = (args: TimelineProps) => <Timeline {...args} />;

const applicationItems: TimelineItemData[] = [
    {
        id: 'applied',
        title: 'Application sent',
        description: 'Frontend Engineer at Acme',
        timestamp: '12 Mar, 10:30 AM',
        dateTime: '2026-03-12T10:30',
        status: 'completed',
    },
    {
        id: 'test',
        title: 'Online test',
        description: 'You scored 84 out of 100.',
        timestamp: '15 Mar, 6:00 PM',
        dateTime: '2026-03-15T18:00',
        status: 'completed',
    },
    {
        id: 'interview',
        title: 'Technical interview',
        description: 'Join the call 5 minutes early.',
        timestamp: 'Tomorrow, 4:00 PM',
        status: 'current',
    },
    {
        id: 'hr',
        title: 'HR discussion',
        status: 'pending',
    },
    {
        id: 'offer',
        title: 'Offer letter',
        status: 'pending',
    },
];

const cardStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: 'var(--spacing-8px, 8px)',
    padding: 'var(--spacing-12px, 12px)',
    border: '1px solid var(--border-subtle-primary-default, #e1e5ea)',
    borderRadius: 'var(--corner-radius-8px, 8px)',
    background: 'var(--bg-subtle-primary-default, #ffffff)',
    textAlign: 'left',
};

const avatarStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '32px',
    height: '32px',
    borderRadius: 'var(--corner-radius-full, 9999px)',
    background: 'var(--bg-subtle-purple-default, #f5e5ff)',
    color: 'var(--text-emphasis-purple-default, #7b55ee)',
    fontSize: 'var(--font-size-12px, 12px)',
    fontWeight: 'var(--font-weight-550, 550)',
};

const defaultArgs: TimelineProps = {
    items: applicationItems,
    orientation: 'vertical',
    align: 'left',
    size: 'medium',
    ariaLabel: 'Application progress',
    isLoading: false,
};

export const Component = Template.bind({});
Component.args = defaultArgs;

export const Horizontal = Template.bind({});
Horizontal.args = { ...defaultArgs, orientation: 'horizontal' };

export const AlignRight = Template.bind({});
AlignRight.args = { ...defaultArgs, align: 'right' };

export const Alternate = Template.bind({});
Alternate.args = { ...defaultArgs, align: 'alternate' };

export const Small = Template.bind({});
Small.args = { ...defaultArgs, size: 'small' };

export const FailedStep = Template.bind({});
FailedStep.args = {
    ...defaultArgs,
    items: [
        applicationItems[0],
        {
            title: 'Online test',
            description: 'You scored 31 out of 100. The cut-off was 60.',
            timestamp: '15 Mar, 6:00 PM',
            status: 'failed',
            statusLabel: 'Not cleared',
        },
        { title: 'Technical interview', status: 'pending' },
    ],
};

export const DotsAndIcons = Template.bind({});
DotsAndIcons.args = {
    ...defaultArgs,
    ariaLabel: 'Account activity',
    items: [
        { title: 'You signed in', timestamp: '2 minutes ago' },
        {
            title: 'You changed your phone number',
            timestamp: 'Yesterday',
            icon: 'mobile',
        },
        {
            title: 'You bought NST Pro',
            description: 'The invoice is in your email.',
            timestamp: '3 Mar',
            icon: 'crown',
        },
        { title: 'You created your account', timestamp: '1 Jan' },
    ],
};

export const WithAvatarsAndCards = () => (
    <Timeline ariaLabel="Leave request activity">
        <Timeline.Item
            title="Request created"
            timestamp="10 Mar, 9:00 AM"
            status="completed"
        />
        <Timeline.Item marker={<span style={avatarStyle}>AR</span>}>
            <div style={cardStyle}>
                <Typography as="div" variant="paragraph-sb-p3">
                    Asha Rao
                </Typography>
                <Typography as="div" variant="paragraph-md-p3">
                    Please attach the medical certificate. We can then approve
                    all three days.
                </Typography>
                <Chip variant="yellow" size="small">
                    Action needed
                </Chip>
            </div>
        </Timeline.Item>
        <Timeline.Item
            title="Waiting for your document"
            description="Upload it before 14 March."
            status="current"
        >
            <Button size="small" variant="secondary">
                Upload document
            </Button>
        </Timeline.Item>
        <Timeline.Item title="Final decision" status="pending" />
    </Timeline>
);

export const ShowMore = Template.bind({});
ShowMore.args = { ...defaultArgs, maxVisibleItems: 2 };

export const Loading = Template.bind({});
Loading.args = { ...defaultArgs, isLoading: true };

export const LiveProgress = () => {
    const [step, setStep] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setStep((current) => (current + 1) % 5);
        }, 1500);
        return () => clearInterval(timer);
    }, []);

    const items = ['Order placed', 'Packed', 'Shipped', 'Delivered'].map(
        (title, index): TimelineItemData => ({
            title,
            status:
                (index < step && 'completed') ||
                (index === step && 'current') ||
                'pending',
        })
    );

    return (
        <Timeline
            items={items}
            orientation="horizontal"
            ariaLabel="Order progress"
        />
    );
};
