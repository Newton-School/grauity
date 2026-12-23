import React from 'react';
import HintLadder, { HintLadderProps } from 'ui/elements/HintLadder';

export default {
    title: 'Elements/HintLadder',
    component: HintLadder,
};

const Template = (args: HintLadderProps) => (
    <div style={{ maxWidth: 560 }}>
        <HintLadder {...args} />
    </div>
);

const defaultArgs: HintLadderProps = {
    hints: [
        {
            content:
                'For each number, which other number do you need to reach the target?',
        },
        {
            title: 'Data structure',
            content: 'A hash map tells you in one step if you saw a number.',
            cost: '5 XP',
        },
        {
            title: 'Order of the steps',
            content: 'Look for the pair first. Store the number after that.',
            cost: '10 XP',
            confirmMessage: 'This hint costs 10 XP. Open it?',
        },
    ],
    solution: {
        content: (
            <pre style={{ margin: 0 }}>
                {
                    'for i, n in enumerate(nums):\n    if target - n in seen:\n        return [seen[target - n], i]\n    seen[n] = i'
                }
            </pre>
        ),
        confirmMessage: 'You get no points for this problem after that.',
    },
};

export const Component = Template.bind({});

Component.args = { ...defaultArgs };

export const TwoHintsOpen = Template.bind({});

TwoHintsOpen.args = { ...defaultArgs, defaultRevealedCount: 2 };

export const EverythingOpen = Template.bind({});

EverythingOpen.args = { ...defaultArgs, defaultRevealedCount: 4 };

export const Loading = Template.bind({});

Loading.args = { ...defaultArgs, defaultRevealedCount: 1, isLoading: true };

export const Disabled = Template.bind({});

Disabled.args = { ...defaultArgs, isDisabled: true };
