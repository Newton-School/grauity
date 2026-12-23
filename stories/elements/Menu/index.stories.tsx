import React, { useState } from 'react';
import Button, { IconButton } from 'ui/elements/Button';
import Menu from 'ui/elements/Menu';
import { MenuEntry, MenuProps } from 'ui/elements/Menu/types';
import Typography from 'ui/elements/Typography';

export default {
    title: 'Elements/Menu',
    component: Menu,
};

const Template = (args: MenuProps) => <Menu {...args} />;

const items: MenuEntry[] = [
    { label: 'Rename', icon: 'pen', shortcut: 'F2' },
    { label: 'Make a copy', icon: 'copy', shortcut: '⌘D' },
    {
        label: 'Move to archive',
        icon: 'archive',
        description: 'Students cannot open it',
    },
    { label: 'Publish', icon: 'upload', isDisabled: true },
    { type: 'divider' },
    {
        type: 'group',
        label: 'SHARE',
        items: [
            {
                type: 'submenu',
                label: 'Send to',
                icon: 'share',
                items: [
                    { label: 'Email', icon: 'email' },
                    { label: 'WhatsApp', icon: 'whatsapp' },
                    { type: 'divider' },
                    { label: 'All mentors', icon: 'users' },
                ],
            },
            { label: 'Copy link', icon: 'link' },
        ],
    },
    { type: 'divider' },
    { label: 'Delete', icon: 'bin', isDanger: true },
];

const defaultArgs: MenuProps = {
    trigger: (
        <Button variant="secondary" color="neutral">
            File actions
        </Button>
    ),
    items,
    placement: 'bottom-start',
    triggerOn: 'click',
};

export const Component = Template.bind({});
Component.args = defaultArgs;

export const IconTrigger = Template.bind({});
IconTrigger.args = {
    ...defaultArgs,
    trigger: (
        <IconButton
            icon="kebab-vertical"
            variant="tertiary"
            color="neutral"
            ariaLabel="More actions"
        />
    ),
};

export const CheckboxAndRadioItems = () => {
    const [columns, setColumns] = useState(['Email']);
    const [sort, setSort] = useState('Newest first');

    const toggleColumn = (column: string) =>
        setColumns(
            columns.includes(column)
                ? columns.filter((name) => name !== column)
                : [...columns, column]
        );

    return (
        <Menu
            trigger={
                <Button variant="secondary" color="neutral" icon="slider">
                    View
                </Button>
            }
            items={[
                {
                    type: 'group',
                    label: 'COLUMNS',
                    items: ['Email', 'Phone', 'Batch'].map((column) => ({
                        type: 'checkbox' as const,
                        label: column,
                        isChecked: columns.includes(column),
                        onSelect: () => toggleColumn(column),
                    })),
                },
                { type: 'divider' },
                {
                    type: 'group',
                    label: 'SORT BY',
                    items: ['Newest first', 'Oldest first'].map((option) => ({
                        type: 'radio' as const,
                        label: option,
                        isChecked: sort === option,
                        onSelect: () => setSort(option),
                    })),
                },
            ]}
        />
    );
};

export const RightClick = Template.bind({});
RightClick.args = {
    ...defaultArgs,
    triggerOn: 'contextmenu',
    ariaLabel: 'File actions',
    trigger: (
        <div
            style={{
                padding: 'var(--spacing-40px, 40px)',
                border: '1px dashed var(--border-moderate-primary-default, #c9cfd9)',
                borderRadius: 'var(--corner-radius-8px, 8px)',
                textAlign: 'center',
            }}
        >
            <Typography as="div" variant="paragraph-md-p3">
                Right-click this area
            </Typography>
        </div>
    ),
};
