import React, { useState } from 'react';
import {
    TreeViewItem,
    TreeViewItemState,
    TreeViewProps,
} from 'ui/elements/TreeView/types';
import { NSAvatar, NSCard, NSIconButton, NSTreeView } from 'ui/index';

export default {
    title: 'Elements/NSTreeView',
    component: NSTreeView,
};

const folder = { icon: 'folder', expandedIcon: 'folder-open' } as const;

const files: TreeViewItem[] = [
    {
        id: 'projects',
        label: 'Projects',
        ...folder,
        children: [
            {
                id: 'website',
                label: 'Website relaunch',
                ...folder,
                badge: 3,
                children: [
                    { id: 'brief', label: 'Brief.pdf', icon: 'file' },
                    { id: 'hero', label: 'Hero image.png', icon: 'image' },
                    { id: 'tokens', label: 'Tokens.json', icon: 'code' },
                ],
            },
            {
                id: 'mobile',
                label: 'Mobile app',
                ...folder,
                badge: 2,
                children: [
                    { id: 'flows', label: 'User flows.pdf', icon: 'file' },
                    { id: 'icons', label: 'Icons.svg', icon: 'image' },
                ],
            },
        ],
    },
    {
        id: 'invoices',
        label: 'Invoices',
        ...folder,
        children: [
            { id: 'inv-2041', label: 'Invoice 2041.pdf', icon: 'file' },
            { id: 'inv-2042', label: 'Invoice 2042.pdf', icon: 'file' },
        ],
    },
    {
        id: 'contracts',
        label: 'Contracts',
        icon: 'lock',
        isDisabled: true,
        children: [{ id: 'nda', label: 'NDA.pdf' }],
    },
    { id: 'notes', label: 'Notes.md', icon: 'note' },
];

const Template = (args: TreeViewProps) => (
    <div style={{ maxWidth: 380 }}>
        <NSCard padding="8px">
            <NSTreeView {...args} />
        </NSCard>
    </div>
);

const defaultArgs: TreeViewProps = {
    items: files,
    ariaLabel: 'Files',
    selectionMode: 'single',
    defaultExpandedIds: ['projects', 'website'],
    defaultSelectedIds: ['hero'],
    showGuides: true,
    size: 'medium',
};

export const Component = Template.bind({});
Component.args = defaultArgs;

export const Small = Template.bind({});
Small.args = { ...defaultArgs, size: 'small', showGuides: false };

export const MultipleSelection = Template.bind({});
MultipleSelection.args = {
    ariaLabel: 'Categories',
    selectionMode: 'multiple',
    defaultExpandedIds: ['design', 'operations'],
    defaultSelectedIds: ['brand', 'motion', 'billing'],
    items: [
        {
            id: 'design',
            label: 'Design',
            children: [
                { id: 'brand', label: 'Brand' },
                { id: 'motion', label: 'Motion' },
                { id: 'research', label: 'Research' },
            ],
        },
        {
            id: 'operations',
            label: 'Operations',
            children: [
                { id: 'billing', label: 'Billing' },
                { id: 'legal', label: 'Legal', isDisabled: true },
            ],
        },
        { id: 'support', label: 'Support' },
    ],
};

export const WithActions = Template.bind({});
WithActions.args = {
    ...defaultArgs,
    renderActions: () => (
        <>
            <NSIconButton
                icon="plus"
                size="extra-small"
                iconSize="16"
                variant="tertiary"
                color="neutral"
                ariaLabel="Add"
                style={{ width: 24, height: 24 }}
            />
            <NSIconButton
                icon="kebab-horizontal"
                size="extra-small"
                iconSize="16"
                variant="tertiary"
                color="neutral"
                ariaLabel="More"
                style={{ width: 24, height: 24 }}
            />
        </>
    ),
};

const lazyItems: TreeViewItem[] = [
    { id: 'europe', label: 'Europe', icon: 'globe', hasLazyChildren: true },
    { id: 'asia', label: 'Asia', icon: 'globe', hasLazyChildren: true },
    {
        id: 'offline',
        label: 'Offline archive',
        icon: 'archive',
        hasLazyChildren: true,
    },
];

const offices: Record<string, string[]> = {
    europe: ['Berlin', 'Lisbon', 'Oslo'],
    asia: ['Bengaluru', 'Seoul', 'Tokyo'],
};

const wait = (duration: number) =>
    new Promise((resolve) => {
        setTimeout(resolve, duration);
    });

export const LazyChildren = (args: TreeViewProps) => {
    const [items, setItems] = useState(lazyItems);

    const loadChildren = async ({ id }: TreeViewItem) => {
        await wait(1200);
        if (!offices[id]) {
            throw new Error('Offline');
        }
        const children = offices[id].map((name) => ({
            id: name,
            label: name,
            icon: 'map-pin' as const,
        }));
        setItems((current) =>
            current.map((item) => ({
                ...item,
                children: item.id === id ? children : item.children,
            }))
        );
    };

    return (
        <Template
            {...args}
            ariaLabel="Offices"
            items={items}
            onLoadChildren={loadChildren}
            showGuides
        />
    );
};

const team: TreeViewItem[] = [
    {
        id: 'Maya Chen',
        label: 'Maya Chen',
        badge: 'Chief executive',
        children: [
            {
                id: 'Jonas Weber',
                label: 'Jonas Weber',
                badge: 'Engineering',
                children: [
                    {
                        id: 'Leo Martins',
                        label: 'Leo Martins',
                        badge: 'Platform',
                    },
                    { id: 'Ines Roy', label: 'Ines Roy', badge: 'Mobile' },
                ],
            },
            { id: 'Amara Obi', label: 'Amara Obi', badge: 'Finance' },
        ],
    },
];

export const Customised = Template.bind({});
Customised.args = {
    items: team,
    ariaLabel: 'Team',
    selectionMode: 'none',
    showGuides: true,
    expandIcon: 'caret-right',
    defaultExpandedIds: ['Maya Chen', 'Jonas Weber'],
    renderItem: (item: TreeViewItem, { isExpandable }: TreeViewItemState) => (
        <span
            style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                padding: '6px 0',
            }}
        >
            <NSAvatar name={item.id} size="small" />
            <span style={{ display: 'grid', lineHeight: '18px' }}>
                <span style={{ fontWeight: isExpandable ? 650 : 550 }}>
                    {item.label}
                </span>
                <span
                    style={{
                        color: 'var(--text-emphasis-secondary-default)',
                        fontSize: 12,
                    }}
                >
                    {item.badge}
                </span>
            </span>
        </span>
    ),
};
