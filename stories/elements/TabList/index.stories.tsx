import React from 'react';
import Tab from 'ui/elements/Tab';
import TabList, { TabListProps } from 'ui/elements/TabList';

export default {
    title: 'Elements/TabList',
    component: TabList,
};

const Template = (args: TabListProps) => {
    const [activeIndex, setActiveIndex] = React.useState(0);

    const handleTabChange = (index: number) => {
        setActiveIndex(index);
    };

    return (
        <TabList {...args} activeIndex={activeIndex} onChange={handleTabChange}>
            <Tab subText="1" icon="label-filled">
                Tab Title
            </Tab>
            <Tab subText="2" icon="label-filled">
                Tab Title
            </Tab>
            <Tab subText="3" icon="label-filled">
                Tab Title
            </Tab>
        </TabList>
    );
};

export const Component = Template.bind({});

Component.args = {
    variant: 'bordered',
    size: 'medium',
    className: 'my-tab-list',
    ariaLabel: 'Example Tab List',
};

const OverflowTemplate = (args: TabListProps) => {
    const [activeIndex, setActiveIndex] = React.useState(6);

    return (
        <div style={{ width: '360px' }}>
            <TabList
                {...args}
                activeIndex={activeIndex}
                onChange={setActiveIndex}
            >
                {Array.from({ length: 10 }).map((_, index) => (
                    <Tab key={`tab-${index + 1}`} disabled={index === 2}>
                        Tab {index + 1}
                    </Tab>
                ))}
            </TabList>
        </div>
    );
};

export const Overflow = OverflowTemplate.bind({});

Overflow.args = {
    variant: 'bordered',
    size: 'medium',
    ariaLabel: 'Overflow Tab List',
};
