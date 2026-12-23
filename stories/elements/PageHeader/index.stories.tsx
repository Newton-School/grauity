import React from 'react';
import Breadcrumb from 'ui/elements/Breadcrumb';
import Button from 'ui/elements/Button';
import Chip from 'ui/elements/Chip';
import PageHeader from 'ui/elements/PageHeader';
import { PageHeaderProps } from 'ui/elements/PageHeader/types';
import Tab from 'ui/elements/Tab';
import TabList from 'ui/elements/TabList';

export default {
    title: 'Elements/PageHeader',
    component: PageHeader,
};

const Template = (args: PageHeaderProps) => <PageHeader {...args} />;

const defaultArgs: PageHeaderProps = {
    title: 'March 2026 Batch',
    description: 'Full Stack Development. 128 students and 4 mentors.',
    headingLevel: 1,
};

export const Component = Template.bind({});
Component.args = {
    ...defaultArgs,
    breadcrumb: (
        <Breadcrumb
            items={[
                { label: 'Batches', href: '#batches' },
                { label: 'March 2026 Batch' },
            ]}
        />
    ),
    status: <Chip variant="success">Active</Chip>,
    actions: (
        <>
            <Button variant="secondary" color="neutral">
                Export
            </Button>
            <Button icon="plus">Add students</Button>
        </>
    ),
    tabs: (
        <TabList activeIndex={0} ariaLabel="Batch sections">
            <Tab>Overview</Tab>
            <Tab>Students</Tab>
            <Tab>Schedule</Tab>
        </TabList>
    ),
};

export const TitleOnly = Template.bind({});
TitleOnly.args = { title: 'Settings' };

export const LongTitle = Template.bind({});
LongTitle.args = {
    ...defaultArgs,
    title: 'Advanced Data Structures and Algorithms for Placement Preparation',
    status: <Chip variant="warning">Draft</Chip>,
    actions: <Button>Publish</Button>,
};
