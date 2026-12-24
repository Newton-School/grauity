import React, { useState } from 'react';
import { MenuEntry, MenuProps } from 'ui/elements/Menu/types';
import {
    NSAvatar,
    NSButton,
    NSIconButton,
    NSInline,
    NSMenu,
    NSTypography,
} from 'ui/index';

export default {
    title: 'Elements/NSMenu',
    component: NSMenu,
};

const Template = (args: MenuProps) => <NSMenu {...args} />;

const items: MenuEntry[] = [
    { label: 'Rename', icon: 'pen', shortcut: 'F2' },
    { label: 'Make a copy', icon: 'copy', shortcut: ['mod', 'D'] },
    {
        label: 'Move to archive',
        icon: 'archive',
        description: 'Hide it from the list',
    },
    { label: 'Publish', icon: 'upload', isDisabled: true },
    { type: 'divider' },
    {
        type: 'group',
        label: 'Share',
        items: [
            {
                type: 'submenu',
                label: 'Send to',
                icon: 'share',
                items: [
                    { label: 'Email', icon: 'email' },
                    { label: 'WhatsApp', icon: 'whatsapp' },
                    { type: 'divider' },
                    { label: 'Whole team', icon: 'users' },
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
        <NSButton variant="secondary" color="neutral">
            File actions
        </NSButton>
    ),
    items,
    placement: 'bottom-start',
    triggerOn: 'click',
};

export const Component = Template.bind({});
Component.args = defaultArgs;

export const WithHeader = Template.bind({});
WithHeader.args = {
    ...defaultArgs,
    trigger: (
        <button
            type="button"
            aria-label="Account"
            style={{
                padding: 0,
                border: 0,
                borderRadius: '50%',
                background: 'none',
                cursor: 'pointer',
            }}
        >
            <NSAvatar name="Maya Lopez" status="online" />
        </button>
    ),
    header: (
        <NSInline gap="12px">
            <NSAvatar name="Maya Lopez" />
            <div>
                <NSTypography as="div" variant="paragraph-sb-p3">
                    Maya Lopez
                </NSTypography>
                <NSTypography
                    as="div"
                    variant="paragraph-md-p4"
                    color="var(--text-emphasis-secondary-default, #5b6271)"
                >
                    maya@example.com
                </NSTypography>
            </div>
        </NSInline>
    ),
    items: [
        { label: 'Profile', icon: 'person' },
        { label: 'Settings', icon: 'gear', shortcut: ['mod', ','] },
        { type: 'divider' },
        { label: 'Sign out', icon: 'signout' },
    ],
};

export const IconTrigger = Template.bind({});
IconTrigger.args = {
    ...defaultArgs,
    trigger: (
        <NSIconButton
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
        <NSMenu
            trigger={
                <NSButton variant="secondary" color="neutral" icon="slider">
                    View
                </NSButton>
            }
            items={[
                {
                    type: 'group',
                    label: 'Columns',
                    items: ['Email', 'Phone', 'Role'].map((column) => ({
                        type: 'checkbox' as const,
                        label: column,
                        isChecked: columns.includes(column),
                        onSelect: () => toggleColumn(column),
                    })),
                },
                { type: 'divider' },
                {
                    type: 'group',
                    label: 'Sort by',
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
            <NSTypography as="div" variant="paragraph-md-p3">
                Right-click this area
            </NSTypography>
        </div>
    ),
};
