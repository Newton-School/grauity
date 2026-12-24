import React, { useEffect, useRef, useState } from 'react';
import {
    CommandPaletteGroup,
    CommandPaletteItem,
    CommandPaletteProps,
} from 'ui/elements/CommandPalette/types';
import {
    NSAvatar,
    NSButton,
    NSCommandPalette,
    NSInline,
    NSKbd,
    NSTypography,
} from 'ui/index';

export default {
    title: 'Elements/NSCommandPalette',
    component: NSCommandPalette,
};

const groups: CommandPaletteGroup[] = [
    {
        id: 'suggestions',
        label: 'Suggestions',
        items: [
            {
                id: 'new-task',
                label: 'Create task',
                description: 'Add it to the current project',
                icon: 'plus-circle',
                iconColor: 'brand',
                keywords: ['add', 'todo'],
                shortcut: ['C'],
            },
            {
                id: 'assign',
                label: 'Assign to',
                description: 'Pick a team member',
                icon: 'person-plus',
                iconColor: 'purple',
                placeholder: 'Search team members',
                items: [
                    {
                        id: 'maya',
                        label: 'Maya Chen',
                        description: 'Design',
                        icon: 'person',
                    },
                    {
                        id: 'jonas',
                        label: 'Jonas Weber',
                        description: 'Engineering',
                        icon: 'person',
                    },
                    {
                        id: 'amara',
                        label: 'Amara Obi',
                        description: 'Finance',
                        icon: 'person',
                    },
                ],
            },
            {
                id: 'invite',
                label: 'Invite people',
                description: 'Send a link by email',
                icon: 'users',
                iconColor: 'success',
                shortcut: ['mod', 'shift', 'I'],
            },
        ],
    },
    {
        id: 'projects',
        label: 'Projects',
        items: [
            {
                id: 'website',
                label: 'Website relaunch',
                description: '12 open tasks',
                icon: 'globe',
                badge: 'Active',
            },
            {
                id: 'mobile',
                label: 'Mobile app',
                description: '4 open tasks',
                icon: 'mobile',
            },
            {
                id: 'archive',
                label: 'Brand refresh 2024',
                description: 'You have no access',
                icon: 'lock',
                isDisabled: true,
            },
        ],
    },
    {
        id: 'settings',
        label: 'Settings',
        items: [
            {
                id: 'theme',
                label: 'Change theme',
                icon: 'moon',
                keywords: ['appearance', 'colour'],
                placeholder: 'Choose a theme',
                items: [
                    { id: 'light', label: 'Light', icon: 'sun' },
                    { id: 'dark', label: 'Dark', icon: 'moon' },
                    { id: 'system', label: 'Same as device', icon: 'desktop' },
                ],
            },
            {
                id: 'billing',
                label: 'Billing and invoices',
                icon: 'currency',
                shortcut: ['G', 'B'],
            },
            {
                id: 'preferences',
                label: 'Preferences',
                icon: 'gear',
                keywords: ['settings', 'options'],
                shortcut: ['mod', ','],
            },
        ],
    },
];

const Template = (args: CommandPaletteProps) => {
    const { isOpen: isOpenAtStart } = args;
    const [isOpen, setIsOpen] = useState(isOpenAtStart);
    const [lastItem, setLastItem] = useState('');

    return (
        <NSInline gap="16px">
            <NSButton
                variant="secondary"
                color="neutral"
                icon="search"
                onClick={() => setIsOpen(true)}
            >
                Open command palette
            </NSButton>
            <NSKbd keys={['mod', 'K']} />
            {lastItem && (
                <NSTypography variant="paragraph-md-p2">
                    Last command: {lastItem}
                </NSTypography>
            )}
            <NSCommandPalette
                {...args}
                isOpen={isOpen}
                onClose={() => setIsOpen(false)}
                onOpenRequest={() => setIsOpen(true)}
                onItemSelect={(item) => setLastItem(item.label)}
            />
        </NSInline>
    );
};

const defaultArgs: Partial<CommandPaletteProps> = {
    isOpen: false,
    groups,
    hotkey: ['mod', 'K'],
    loading: false,
    closeOnSelect: true,
    shouldLoop: true,
    shouldSearchNestedItems: true,
    placeholder: 'Type a command or search',
};

export const Component = Template.bind({});
Component.args = defaultArgs;

export const Open = Template.bind({});
Open.args = { ...defaultArgs, isOpen: true };

export const WithSearch = Template.bind({});
WithSearch.args = { ...defaultArgs, isOpen: true, defaultSearch: 'th' };

export const NoResults = Template.bind({});
NoResults.args = { ...defaultArgs, isOpen: true, defaultSearch: 'quarterly' };

export const Loading = Template.bind({});
Loading.args = { ...defaultArgs, isOpen: true, groups: [], loading: true };

export const PlainIcons = Template.bind({});
PlainIcons.args = {
    ...defaultArgs,
    isOpen: true,
    iconVariant: 'plain',
    footer: null,
    width: '520px',
};

const files = [
    'Invoice 2041.pdf',
    'Invoice 2042.pdf',
    'Homepage wireframe.png',
    'Launch checklist.md',
    'Team budget.xlsx',
    'Contract draft.docx',
];

export const ServerSearch = (args: CommandPaletteProps) => {
    const [isOpen, setIsOpen] = useState(false);
    const [search, setSearch] = useState('');
    const [results, setResults] = useState<CommandPaletteItem[]>([]);
    const [loading, setIsLoading] = useState(false);
    const timer = useRef<ReturnType<typeof setTimeout>>();

    useEffect(() => () => clearTimeout(timer.current), []);

    const load = (nextSearch: string) => {
        setSearch(nextSearch);
        setIsLoading(true);
        clearTimeout(timer.current);
        timer.current = setTimeout(() => {
            setResults(
                files
                    .filter((name) =>
                        name.toLowerCase().includes(nextSearch.toLowerCase())
                    )
                    .map((name) => ({ id: name, label: name, icon: 'file' }))
            );
            setIsLoading(false);
        }, 700);
    };

    return (
        <>
            <NSButton
                onClick={() => {
                    setIsOpen(true);
                    load('');
                }}
            >
                Find a file
            </NSButton>
            <NSCommandPalette
                {...args}
                isOpen={isOpen}
                onClose={() => setIsOpen(false)}
                groups={[{ id: 'files', label: 'Files', items: results }]}
                filter={false}
                search={search}
                onSearchChange={load}
                loading={loading}
                placeholder="Search files"
            />
        </>
    );
};

const members: CommandPaletteItem[] = [
    { id: 'maya', label: 'Maya Chen', description: 'maya@example.com' },
    { id: 'jonas', label: 'Jonas Weber', description: 'jonas@example.com' },
    { id: 'amara', label: 'Amara Obi', description: 'amara@example.com' },
    { id: 'leo', label: 'Leo Martins', description: 'leo@example.com' },
];

export const Customised = Template.bind({});
Customised.args = {
    ...defaultArgs,
    isOpen: true,
    groups: [{ id: 'members', items: members }],
    searchIcon: 'users',
    placeholder: 'Who do you want to message?',
    width: '480px',
    renderItem: (item: CommandPaletteItem, { label }: { label: any }) => (
        <>
            <NSAvatar name={item.label} size="small" />
            <span style={{ display: 'grid', fontSize: 14, lineHeight: '20px' }}>
                <strong style={{ fontWeight: 600 }}>{label}</strong>
                <span
                    style={{
                        color: 'var(--text-emphasis-secondary-default)',
                        fontSize: 13,
                    }}
                >
                    {item.description}
                </span>
            </span>
        </>
    ),
    footer: ({ activeItem }: { activeItem: CommandPaletteItem | null }) => (
        <>
            <span>{activeItem?.label ?? 'No member selected'}</span>
            <NSInline gap="8px">
                Message
                <NSKbd size="small" keys={['enter']} />
            </NSInline>
        </>
    ),
};
