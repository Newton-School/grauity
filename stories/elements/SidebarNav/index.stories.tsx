import React, { useState } from 'react';
import { SidebarNavProps } from 'ui/elements/SidebarNav/types';
import {
    NSAvatar,
    NSButton,
    NSCard,
    NSInline,
    NSProgressBar,
    NSSidebarNav,
    NSTypography,
} from 'ui/index';

export default {
    title: 'Elements/NSSidebarNav',
    component: NSSidebarNav,
};

const Template = (args: SidebarNavProps) => (
    <div style={{ width: 260 }}>
        <NSSidebarNav {...args} />
    </div>
);

const defaultArgs: SidebarNavProps = {
    groups: [
        {
            id: 'workspace',
            label: 'Workspace',
            items: [
                { id: 'home', label: 'Home', icon: 'home', href: '#home' },
                {
                    id: 'inbox',
                    label: 'Inbox',
                    icon: 'email',
                    href: '#inbox',
                    badge: 3,
                    badgeColor: 'brand',
                },
                {
                    id: 'projects',
                    label: 'Projects',
                    icon: 'folder',
                    items: [
                        { id: 'website', label: 'Website', href: '#website' },
                        { id: 'app', label: 'Mobile app', href: '#app' },
                        { id: 'brand', label: 'Brand', href: '#brand' },
                    ],
                },
            ],
        },
        {
            id: 'manage',
            label: 'Manage',
            items: [
                {
                    id: 'team',
                    label: 'Team',
                    icon: 'users',
                    href: '#team',
                    badge: 12,
                },
                {
                    id: 'reports',
                    label: 'Reports',
                    icon: 'growth-up',
                    href: '#reports',
                    isDisabled: true,
                },
            ],
        },
    ],
    activeItemId: 'website',
    isCollapsed: false,
    ariaLabel: 'Main',
};

export const Component = Template.bind({});
Component.args = defaultArgs;

export const Collapsed = Template.bind({});
Collapsed.args = { ...defaultArgs, activeItemId: 'home', isCollapsed: true };

export const LinkedParents = Template.bind({});
LinkedParents.args = {
    ...defaultArgs,
    groups: [
        {
            id: 'docs',
            label: 'Docs',
            items: [
                {
                    id: 'guides',
                    label: 'Guides',
                    icon: 'book',
                    href: '#guides',
                    items: [
                        { id: 'start', label: 'Get started', href: '#start' },
                        { id: 'theming', label: 'Theming', href: '#theming' },
                    ],
                },
                {
                    id: 'components',
                    label: 'Components',
                    icon: 'code',
                    href: '#components',
                    badge: 48,
                    items: [{ id: 'button', label: 'Button', href: '#button' }],
                },
                {
                    id: 'archive',
                    label: 'Archive',
                    icon: 'folder',
                    items: [{ id: 'v1', label: 'Version 1', href: '#v1' }],
                },
            ],
        },
    ],
    activeItemId: 'guides',
};

export const WithHeaderAndFooter = Template.bind({});
WithHeaderAndFooter.args = {
    ...defaultArgs,
    variant: 'raised',
    header: (
        <NSInline gap="12px">
            <NSAvatar
                name="Acme Studio"
                shape="square"
                color="brand"
                size="small"
            />
            <NSTypography variant="paragraph-sb-p3">Acme Studio</NSTypography>
        </NSInline>
    ),
    footer: (
        <NSCard variant="filled" padding="12px">
            <NSProgressBar
                label="Storage"
                valueText="68%"
                value={68}
                size="small"
            />
        </NSCard>
    ),
};

export const Interactive = () => {
    const [activeItemId, setActiveItemId] = useState('home');
    const [isCollapsed, setIsCollapsed] = useState(false);

    return (
        <div style={{ width: 260 }}>
            <NSButton
                size="small"
                variant="secondary"
                color="neutral"
                onClick={() => setIsCollapsed(!isCollapsed)}
            >
                {isCollapsed ? 'Expand' : 'Collapse'}
            </NSButton>
            <NSSidebarNav
                {...defaultArgs}
                activeItemId={activeItemId}
                isCollapsed={isCollapsed}
                renderLink={({ href, children, ...linkProps }) => (
                    <a
                        {...linkProps}
                        href={href}
                        onClick={(event) => {
                            event.preventDefault();
                            setActiveItemId(href.slice(1));
                        }}
                    >
                        {children}
                    </a>
                )}
            />
        </div>
    );
};
