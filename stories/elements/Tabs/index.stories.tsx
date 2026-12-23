import { StoryFn } from '@storybook/react';
import React from 'react';
import Tabs, { TabsProps } from 'ui/elements/Tabs';

export default {
    title: 'Elements/Tabs',
    component: Tabs,
    decorators: [
        (Story: StoryFn) => (
            <div
                style={{
                    width: '200px',
                }}
            >
                <Story />
            </div>
        ),
    ],
};

const Template = (args: TabsProps) => <Tabs {...args} />;

const defaultArgs: TabsProps = {
    tabItems: ['Weekly', 'Monthly'],
};

export const Component = Template.bind({});

Component.args = {
    ...defaultArgs,
};

const ControlledTemplate = (args: TabsProps) => {
    const [activeTab, setActiveTab] = React.useState(1);

    return (
        <Tabs {...args} activeTab={activeTab} onTabFocusChange={setActiveTab} />
    );
};

export const Controlled = ControlledTemplate.bind({});

Controlled.args = {
    ...defaultArgs,
};
