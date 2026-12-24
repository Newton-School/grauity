import React, { useEffect, useState } from 'react';
import { TimelineItemData, TimelineProps } from 'ui/elements/Timeline/types';
import {
    NSAvatar,
    NSAvatarGroup,
    NSButton,
    NSCard,
    NSChip,
    NSInline,
    NSProgressBar,
    NSStack,
    NSTimeline,
    NSTypography,
} from 'ui/index';

export default {
    title: 'Elements/NSTimeline',
    component: NSTimeline,
};

const Template = (args: TimelineProps) => <NSTimeline {...args} />;

const releaseItems: TimelineItemData[] = [
    {
        id: 'plan',
        title: 'Plan approved',
        description: 'Scope, budget and dates are final.',
        timestamp: '12 Mar, 10:30 AM',
        dateTime: '2026-03-12T10:30',
        status: 'completed',
    },
    {
        id: 'design',
        title: 'Design finished',
        description: '14 screens and one component library.',
        timestamp: '15 Mar, 6:00 PM',
        dateTime: '2026-03-15T18:00',
        status: 'completed',
    },
    {
        id: 'build',
        title: 'Build in progress',
        description: '8 of 12 tasks are done.',
        timestamp: 'Today',
        status: 'current',
    },
    { id: 'test', title: 'Test', status: 'pending' },
    { id: 'launch', title: 'Launch', status: 'pending' },
];

const defaultArgs: TimelineProps = {
    items: releaseItems,
    orientation: 'vertical',
    align: 'left',
    size: 'medium',
    ariaLabel: 'Release progress',
    loading: false,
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
        releaseItems[0],
        {
            title: 'Payment declined',
            description: 'The bank refused the card. Add another one.',
            timestamp: '15 Mar, 6:00 PM',
            status: 'failed',
            statusLabel: 'Declined',
        },
        { title: 'Shipped', status: 'pending' },
    ],
};

const conceptDetails = (
    <NSStack gap="12px">
        <NSInline gap="8px" justify="between">
            <NSTypography as="div" variant="paragraph-sb-p3">
                Concept B
            </NSTypography>
            <NSChip variant="success" size="small">
                Approved
            </NSChip>
        </NSInline>
        <NSTypography as="div" variant="paragraph-md-p3">
            9 of 11 people voted for this concept in the final review.
        </NSTypography>
        <NSProgressBar value={9} max={11} ariaLabel="Votes" size="small" />
        <NSAvatarGroup max={4} size="small" ariaLabel="Reviewers">
            <NSAvatar name="Maya Lopez" />
            <NSAvatar name="Omar Haddad" />
            <NSAvatar name="Lena Fischer" />
            <NSAvatar name="Tom Baker" />
            <NSAvatar name="Ines Costa" />
        </NSAvatarGroup>
    </NSStack>
);

const launchItems: TimelineItemData[] = [
    {
        id: 'research',
        title: 'Research finished',
        description: 'We talked to 24 customers in three cities.',
        timestamp: '12 Jan',
        dateTime: '2026-01-12',
        status: 'completed',
        track: 'design',
        attachments: [
            {
                id: 'notes',
                label: 'Interview notes',
                description: '24 pages',
                details:
                    'Most customers want a faster setup and clear prices. The last page has all quotes.',
                icon: 'file',
                color: 'brand',
                href: '#notes',
            },
            {
                id: 'board',
                label: 'Insight board',
                icon: 'pin',
                color: 'purple',
                href: '#board',
            },
        ],
    },
    {
        id: 'design',
        title: 'Design approved',
        description: 'The team picked the second concept.',
        details: conceptDetails,
        timestamp: '20 Feb',
        dateTime: '2026-02-20',
        status: 'completed',
        track: ['design', 'product'],
        attachments: [
            {
                id: 'file',
                label: 'Concept B',
                description: 'Version 4',
                icon: 'image',
                color: 'purple',
                href: '#concept',
            },
            {
                id: 'review',
                label: 'Review video',
                description: '12 min',
                icon: 'play-circle',
                color: 'error',
                onClick: () => {},
            },
            {
                id: 'decision',
                label: 'Decision log',
                icon: 'file-alt',
                color: 'brand',
                href: '#decision',
            },
            {
                id: 'budget',
                label: 'Budget',
                description: '3 sheets',
                icon: 'note',
                color: 'success',
                href: '#budget',
            },
            {
                id: 'approval',
                label: 'Approval',
                icon: 'check-circle',
                color: 'success',
            },
        ],
    },
    {
        id: 'beta',
        title: 'Beta opened',
        description: '320 people have access.',
        timestamp: '4 Mar',
        dateTime: '2026-03-04',
        status: 'completed',
        track: 'product',
    },
    {
        id: 'campaign',
        title: 'Campaign in progress',
        description: 'The first ads run next week.',
        timestamp: '2 Apr',
        dateTime: '2026-04-02',
        status: 'current',
        track: ['product', 'marketing'],
        attachments: [
            {
                id: 'plan',
                label: 'Media plan',
                icon: 'play-rectangle',
                color: 'warning',
                href: '#plan',
            },
            {
                id: 'owner',
                label: 'Maya Lopez',
                description: 'Owner',
                details: 'Maya leads the campaign and approves each ad.',
                media: <NSAvatar name="Maya Lopez" size="small" />,
            },
        ],
    },
    {
        id: 'press',
        title: 'Press day',
        description: 'Six interviews are planned.',
        timestamp: '28 Apr',
        dateTime: '2026-04-28',
        status: 'pending',
        track: 'marketing',
    },
    {
        id: 'launch',
        title: 'Launch',
        description: 'The product opens for everyone.',
        timestamp: '1 Jun',
        dateTime: '2026-06-01',
        status: 'pending',
        track: ['product', 'marketing'],
    },
];

const launchArgs: TimelineProps = {
    items: launchItems,
    ariaLabel: 'Product launch',
};

export const Attachments = Template.bind({});
Attachments.args = launchArgs;

export const River = Template.bind({});
River.args = { ...launchArgs, variant: 'river' };

export const Metro = Template.bind({});
Metro.args = {
    ...launchArgs,
    variant: 'metro',
    tracks: [
        { id: 'design', label: 'Design', color: 'purple' },
        { id: 'product', label: 'Product', color: 'brand' },
        { id: 'marketing', label: 'Marketing', color: 'yellow' },
    ],
};

export const Orbit = Template.bind({});
Orbit.args = { ...launchArgs, variant: 'orbit' };

export const Tunnel = Template.bind({});
Tunnel.args = { ...launchArgs, variant: 'tunnel' };

export const Ruler = Template.bind({});
Ruler.args = { ...launchArgs, variant: 'ruler' };

export const DotsAndIcons = Template.bind({});
DotsAndIcons.args = {
    ...defaultArgs,
    ariaLabel: 'Account activity',
    items: [
        {
            title: 'You upgraded to Pro',
            description: 'The invoice is in your email.',
            timestamp: '2 minutes ago',
            icon: 'crown',
            color: 'purple',
        },
        {
            title: 'You changed your phone number',
            timestamp: 'Yesterday',
            icon: 'mobile',
            color: 'brand',
        },
        {
            title: 'We blocked a sign-in attempt',
            timestamp: '3 Mar',
            icon: 'shield-alert',
            color: 'warning',
        },
        { title: 'You added a member', timestamp: '1 Mar', color: 'success' },
        { title: 'You created your account', timestamp: '1 Jan' },
    ],
};

export const TimestampStart = Template.bind({});
TimestampStart.args = {
    ...defaultArgs,
    timestampPosition: 'start',
    ariaLabel: 'Schedule',
    completedColor: 'brand',
    items: [
        { title: 'Stand-up', timestamp: '9:30 AM', status: 'completed' },
        {
            title: 'Design review',
            description: 'Navigation and empty states',
            timestamp: '11:00 AM',
            status: 'current',
        },
        { title: 'Release call', timestamp: '4:00 PM', status: 'pending' },
    ],
};

export const TimestampEnd = Template.bind({});
TimestampEnd.args = { ...defaultArgs, timestampPosition: 'end' };

export const WithCustomContent = () => (
    <NSTimeline ariaLabel="Request activity">
        <NSTimeline.Item
            title="Request created"
            timestamp="10 Mar, 9:00 AM"
            status="completed"
        />
        <NSTimeline.Item marker={<NSAvatar name="Maya Lopez" size="small" />}>
            <NSCard variant="elevated">
                <NSCard.Header>
                    <NSTypography as="div" variant="paragraph-sb-p3">
                        Maya Lopez
                    </NSTypography>
                    <NSChip variant="yellow" size="small">
                        Action needed
                    </NSChip>
                </NSCard.Header>
                <NSCard.Body>
                    Please attach the signed contract. We can then approve the
                    full budget.
                </NSCard.Body>
            </NSCard>
        </NSTimeline.Item>
        <NSTimeline.Item
            title="Waiting for your document"
            description="Upload it before 14 March."
            status="current"
        >
            <NSButton size="small" variant="secondary">
                Upload document
            </NSButton>
        </NSTimeline.Item>
        <NSTimeline.Item title="Final decision" status="pending" />
    </NSTimeline>
);

export const ShowMore = Template.bind({});
ShowMore.args = { ...defaultArgs, maxVisibleItems: 2 };

export const Loading = Template.bind({});
Loading.args = { ...defaultArgs, loading: true };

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
        <NSTimeline
            items={items}
            orientation="horizontal"
            ariaLabel="Order progress"
        />
    );
};
