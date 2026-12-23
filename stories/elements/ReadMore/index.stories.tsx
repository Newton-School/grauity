import React from 'react';
import ReadMore from 'ui/elements/ReadMore';
import { ReadMoreProps } from 'ui/elements/ReadMore/types';

export default {
    title: 'Elements/ReadMore',
    component: ReadMore,
};

const LONG_TEXT =
    'This course starts with arrays, strings and recursion. It then moves to linked lists, stacks, queues, trees and graphs. Each week has three live classes, one contest and a set of practice questions. Mentors answer doubts each evening, and a mock interview closes each module. At the end of the course you build one project with your batch and present it to a panel of engineers.';

const Template = (args: ReadMoreProps) => (
    <div style={{ maxWidth: 360 }}>
        <ReadMore {...args} />
    </div>
);

export const Component = Template.bind({});

Component.args = { children: LONG_TEXT, lines: 3 };

export const ShortText = Template.bind({});

ShortText.args = { children: 'Three live classes each week.' };

export const ExpandedAtFirst = Template.bind({});

ExpandedAtFirst.args = { children: LONG_TEXT, defaultExpanded: true };
