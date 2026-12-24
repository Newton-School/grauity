import React from 'react';
import { RevealListProps } from 'ui/elements/RevealList';
import { NSProgressBar, NSRevealList } from 'ui/index';

export default {
    title: 'Elements/NSRevealList',
    component: NSRevealList,
};

const Template = (args: RevealListProps) => (
    <div style={{ maxWidth: 560 }}>
        <NSRevealList {...args} />
    </div>
);

const defaultArgs: RevealListProps = {
    title: 'Clues',
    items: [
        {
            id: 'place',
            title: 'The place',
            content: 'It is a city with more bridges than Venice.',
        },
        {
            id: 'river',
            title: 'The river',
            preview: 'A short text about the water',
            content: 'Three rivers meet in the centre of the city.',
        },
        {
            id: 'food',
            title: 'The food',
            preview: 'A dish that everyone there knows',
            content: 'People put the fries inside the sandwich.',
            meta: '2 points',
            confirmMessage: 'This clue uses 2 of your 5 points.',
            confirmText: 'Use 2 points',
        },
        {
            id: 'answer',
            title: 'The answer',
            icon: 'check',
            color: 'success',
            content: 'Pittsburgh.',
            revealButtonText: 'Show the answer',
        },
    ],
};

export const Component = Template.bind({});
Component.args = defaultArgs;

export const TwoItemsOpen = Template.bind({});
TwoItemsOpen.args = { ...defaultArgs, defaultRevealedCount: 2 };

export const EverythingOpen = Template.bind({});
EverythingOpen.args = { ...defaultArgs, defaultRevealedCount: 4 };

export const CustomIconsAndTexts = Template.bind({});
CustomIconsAndTexts.args = {
    title: 'Advanced settings',
    icon: 'gear',
    lockedIcon: 'shield-check',
    revealIcon: 'chevron-down',
    color: 'purple',
    showStack: false,
    defaultRevealedCount: 1,
    labels: {
        reveal: 'Open',
        getCount: (count: number, total: number) =>
            `${total - count} sections left`,
    },
    items: [
        { title: 'Network', content: 'The proxy is off.' },
        { title: 'Storage', preview: 'Limits and cleanup' },
        { title: 'Logs', preview: 'Level and retention' },
    ],
};

export const IconPlacement = () => (
    <div style={{ display: 'grid', gap: 32, maxWidth: 560 }}>
        <NSRevealList
            {...defaultArgs}
            title="Right"
            defaultRevealedCount={1}
            iconPosition="right"
        />
        <NSRevealList
            {...defaultArgs}
            title="Top and centre"
            defaultRevealedCount={1}
            iconPosition="top"
        />
        <NSRevealList
            {...defaultArgs}
            title="Start"
            defaultRevealedCount={1}
            iconAlign="start"
        />
    </div>
);

export const CustomFooter = Template.bind({});
CustomFooter.args = {
    ...defaultArgs,
    showCount: false,
    defaultRevealedCount: 1,
    renderFooter: (count: number, total: number) => (
        <NSProgressBar
            value={count}
            max={total}
            size="small"
            ariaLabel="Open clues"
        />
    ),
};

export const Loading = Template.bind({});
Loading.args = { ...defaultArgs, defaultRevealedCount: 1, loading: true };

export const Disabled = Template.bind({});
Disabled.args = { ...defaultArgs, isDisabled: true };
