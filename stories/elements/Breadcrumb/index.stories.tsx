import React from 'react';
import { BreadcrumbProps, NavLinkProps } from 'ui/elements/Breadcrumb/types';
import { NSBreadcrumb } from 'ui/index';

export default {
    title: 'Elements/NSBreadcrumb',
    component: NSBreadcrumb,
};

const Template = (args: BreadcrumbProps) => <NSBreadcrumb {...args} />;

const defaultArgs: BreadcrumbProps = {
    items: [
        { label: 'Home', href: '#home', icon: 'home' },
        { label: 'Projects', href: '#projects' },
        { label: 'Website', href: '#website' },
        { label: 'Pages', href: '#pages' },
        { label: 'Pricing' },
    ],
    ariaLabel: 'Breadcrumb',
};

export const Component = Template.bind({});
Component.args = defaultArgs;

export const Collapsed = Template.bind({});
Collapsed.args = { ...defaultArgs, maxItems: 3 };

export const CustomSeparator = Template.bind({});
CustomSeparator.args = {
    ...defaultArgs,
    separator: <span>/</span>,
    expandIcon: 'folder',
    maxItems: 3,
};

export const CustomLink = Template.bind({});
CustomLink.args = {
    ...defaultArgs,
    renderLink: ({ children, ...linkProps }: NavLinkProps) => (
        <a {...linkProps} data-router-link="true">
            {children}
        </a>
    ),
};
