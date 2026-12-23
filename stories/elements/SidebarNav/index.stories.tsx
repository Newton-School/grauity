import React, { useState } from 'react';
import Button from 'ui/elements/Button';
import SidebarNav from 'ui/elements/SidebarNav';
import { SidebarNavProps } from 'ui/elements/SidebarNav/types';

export default {
    title: 'Elements/SidebarNav',
    component: SidebarNav,
};

const Template = (args: SidebarNavProps) => (
    <div style={{ width: 260 }}>
        <SidebarNav {...args} />
    </div>
);

const defaultArgs: SidebarNavProps = {
    groups: [
        {
            id: 'learn',
            label: 'Learn',
            items: [
                { id: 'home', label: 'Home', icon: 'home', href: '#home' },
                {
                    id: 'courses',
                    label: 'Courses',
                    icon: 'book',
                    items: [
                        { id: 'web', label: 'Web Development', href: '#web' },
                        { id: 'dsa', label: 'Data Structures', href: '#dsa' },
                    ],
                },
                {
                    id: 'assignments',
                    label: 'Assignments',
                    icon: 'file',
                    href: '#assignments',
                    badge: 3,
                },
            ],
        },
        {
            id: 'career',
            label: 'Career',
            items: [
                {
                    id: 'jobs',
                    label: 'Jobs',
                    icon: 'briefcase',
                    href: '#jobs',
                },
                {
                    id: 'referrals',
                    label: 'Referrals',
                    icon: 'users',
                    href: '#referrals',
                    isDisabled: true,
                },
            ],
        },
    ],
    activeItemId: 'web',
    isCollapsed: false,
    ariaLabel: 'Main',
};

export const Component = Template.bind({});
Component.args = defaultArgs;

export const Collapsed = Template.bind({});
Collapsed.args = { ...defaultArgs, activeItemId: 'home', isCollapsed: true };

export const Interactive = () => {
    const [activeItemId, setActiveItemId] = useState('home');
    const [isCollapsed, setIsCollapsed] = useState(false);

    return (
        <div style={{ width: 260 }}>
            <Button
                size="small"
                variant="secondary"
                color="neutral"
                onClick={() => setIsCollapsed(!isCollapsed)}
            >
                {isCollapsed ? 'Expand' : 'Collapse'}
            </Button>
            <SidebarNav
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
