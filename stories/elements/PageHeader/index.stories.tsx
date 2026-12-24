import React from 'react';
import { PageHeaderProps } from 'ui/elements/PageHeader/types';
import {
    NSAvatar,
    NSAvatarGroup,
    NSBreadcrumb,
    NSButton,
    NSChip,
    NSIconTile,
    NSPageHeader,
    NSTab,
    NSTabList,
} from 'ui/index';

export default {
    title: 'Elements/NSPageHeader',
    component: NSPageHeader,
};

const Template = (args: PageHeaderProps) => <NSPageHeader {...args} />;

const defaultArgs: PageHeaderProps = {
    title: 'Website redesign',
    description: 'New navigation, pricing page and design system.',
    headingLevel: 1,
};

export const Component = Template.bind({});
Component.args = {
    ...defaultArgs,
    breadcrumb: (
        <NSBreadcrumb
            items={[
                { label: 'Projects', href: '#projects' },
                { label: 'Website redesign' },
            ]}
        />
    ),
    status: <NSChip variant="success">Active</NSChip>,
    actions: (
        <>
            <NSButton variant="secondary" color="neutral">
                Export
            </NSButton>
            <NSButton icon="plus">Add task</NSButton>
        </>
    ),
    tabs: (
        <NSTabList activeIndex={0} ariaLabel="Project sections">
            <NSTab>Overview</NSTab>
            <NSTab>Tasks</NSTab>
            <NSTab>Files</NSTab>
        </NSTabList>
    ),
};

export const WithLeadingAndMeta = Template.bind({});
WithLeadingAndMeta.args = {
    ...defaultArgs,
    size: 'large',
    showDivider: true,
    leading: (
        <NSIconTile
            icon="project"
            color="brand"
            variant="solid"
            size="extra-large"
        />
    ),
    meta: (
        <>
            <NSAvatarGroup size="small" max={3} ariaLabel="Members">
                <NSAvatar name="Maya Lopez" />
                <NSAvatar name="Omar Haddad" />
                <NSAvatar name="Ines Berg" />
                <NSAvatar name="Theo Park" />
            </NSAvatarGroup>
            <span>Due 28 March</span>
            <span>12 of 18 tasks done</span>
        </>
    ),
    actions: <NSButton icon="plus">Add task</NSButton>,
};

export const TitleOnly = Template.bind({});
TitleOnly.args = { title: 'Settings' };

export const LongTitle = Template.bind({});
LongTitle.args = {
    ...defaultArgs,
    title: 'Quarterly report on customer growth, retention and support quality',
    status: <NSChip variant="warning">Draft</NSChip>,
    actions: <NSButton>Publish</NSButton>,
};
