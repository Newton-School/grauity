import React from 'react';
import { StatusListItem, StatusListProps } from 'ui/elements/StatusList';
import { NSAvatar, NSButton, NSCodeBlock, NSStatusList } from 'ui/index';

export default {
    title: 'Elements/NSStatusList',
    component: NSStatusList,
};

const Template = (args: StatusListProps) => (
    <div style={{ maxWidth: 640 }}>
        <NSStatusList {...args} />
    </div>
);

const items: StatusListItem[] = [
    {
        id: 'lint',
        status: 'success',
        title: 'Lint',
        meta: '12 s',
        details: [{ label: 'Result', value: 'No problems in 214 files.' }],
    },
    {
        id: 'types',
        status: 'error',
        title: 'Type check',
        description: '1 error in src/table.ts',
        meta: '38 s',
        details: [
            { label: 'Expected', value: 'string', isCode: true },
            {
                label: 'Received',
                value: 'string | undefined',
                isCode: true,
                color: 'error',
            },
            { label: 'Suggested fix', value: '' },
        ],
    },
    {
        id: 'size',
        status: 'warning',
        title: 'Bundle size',
        description: '48 kB, 2 kB over the budget',
        meta: '4 s',
    },
    { id: 'preview', status: 'running', title: 'Preview build' },
    { id: 'visual', status: 'pending', title: 'Visual review' },
    {
        id: 'publish',
        status: 'locked',
        title: 'Publish',
        description: 'Opens after the review.',
    },
];

export const Component = Template.bind({});
Component.args = { title: 'Checks', items, defaultExpandedIds: ['types'] };

export const AllDone = Template.bind({});
AllDone.args = {
    title: 'Checks',
    items: items.map(({ id, title, meta }) => ({
        id,
        title,
        meta,
        status: 'success',
    })),
};

export const CustomStatuses = Template.bind({});
CustomStatuses.args = {
    title: 'Orders',
    getSummary: (list: StatusListItem[]) => `${list.length} orders today`,
    statuses: {
        success: { label: 'Delivered', icon: 'gift' },
        running: { label: 'On the way', color: 'purple' },
        error: { label: 'Returned', icon: 'arrow-left' },
    },
    actions: (
        <NSButton size="small" variant="secondary" color="neutral">
            Export
        </NSButton>
    ),
    items: [
        { id: 1, status: 'success', title: 'Order 4021', meta: '9:40 AM' },
        { id: 2, status: 'running', title: 'Order 4022', meta: '10:15 AM' },
        { id: 3, status: 'error', title: 'Order 4019', meta: 'Yesterday' },
    ],
};

export const CustomContent = Template.bind({});
CustomContent.args = {
    title: 'Deploys',
    showSummaryBar: false,
    showStatusLabel: false,
    summary: null,
    defaultExpandedIds: [1],
    items: [
        {
            id: 1,
            status: 'error',
            title: 'Deploy 118',
            description: 'Stopped at step 3 of 5',
            suffix: <NSAvatar name="Maya Lin" size="extra-small" />,
            content: (
                <NSCodeBlock
                    variant="inverted"
                    title="Log"
                    icon="terminal"
                    code={
                        'Pull image\nStart container\nError: port 8080 in use'
                    }
                />
            ),
        },
        {
            id: 2,
            status: 'success',
            title: 'Deploy 117',
            description: 'Live for 2 days',
            suffix: <NSAvatar name="Omar Haddad" size="extra-small" />,
        },
    ],
};

export const Empty = Template.bind({});
Empty.args = {
    title: 'Checks',
    items: [],
    emptyStateMessage: 'Start a run to see the checks.',
};
