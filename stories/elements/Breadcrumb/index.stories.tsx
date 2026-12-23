import React from 'react';
import Breadcrumb from 'ui/elements/Breadcrumb';
import { BreadcrumbProps, NavLinkProps } from 'ui/elements/Breadcrumb/types';

export default {
    title: 'Elements/Breadcrumb',
    component: Breadcrumb,
};

const Template = (args: BreadcrumbProps) => <Breadcrumb {...args} />;

const defaultArgs: BreadcrumbProps = {
    items: [
        { label: 'Home', href: '#home', icon: 'home' },
        { label: 'Courses', href: '#courses' },
        { label: 'Web Development', href: '#web' },
        { label: 'React Basics', href: '#react' },
        { label: 'Assignment 3' },
    ],
    ariaLabel: 'Breadcrumb',
};

export const Component = Template.bind({});
Component.args = defaultArgs;

export const Collapsed = Template.bind({});
Collapsed.args = { ...defaultArgs, maxItems: 3 };

export const CustomLink = Template.bind({});
CustomLink.args = {
    ...defaultArgs,
    renderLink: ({ children, ...linkProps }: NavLinkProps) => (
        <a {...linkProps} data-router-link="true">
            {children}
        </a>
    ),
};
