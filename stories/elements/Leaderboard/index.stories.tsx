import React from 'react';
import Leaderboard, {
    LeaderboardEntry,
    LeaderboardProps,
} from 'ui/elements/Leaderboard';

export default {
    title: 'Elements/Leaderboard',
    component: Leaderboard,
};

const Template = (args: LeaderboardProps) => (
    <div style={{ maxWidth: 560 }}>
        <Leaderboard {...args} />
    </div>
);

const NAMES = [
    'Asha Menon',
    'Bilal Khan',
    'Chitra Rao',
    'Dev Patel',
    'Esha Gupta',
    'Farhan Ali',
    'Gauri Nair',
    'Harsh Vardhan Singh Rathore',
    'Isha Roy',
    'Jatin Shah',
];

const CHANGES = [0, 2, -1, 4, 0, -3, 1, 0, -2, 1];

const entries: LeaderboardEntry[] = NAMES.map((name, index) => ({
    id: index + 1,
    rank: index + 1,
    name,
    score: (2480 - index * 137).toLocaleString('en-US'),
    rankChange: CHANGES[index],
}));

const currentUser: LeaderboardEntry = {
    id: 57,
    rank: 57,
    name: 'Shreya Das',
    score: '310',
    rankChange: 6,
    description: '40 XP to rank 56',
};

const defaultArgs: LeaderboardProps = { entries, scoreLabel: 'XP' };

export const Component = Template.bind({});

Component.args = { ...defaultArgs, currentUser: entries[4] };

export const CurrentUserOutsideTheRange = Template.bind({});

CurrentUserOutsideTheRange.args = { ...defaultArgs, currentUser };

export const PinnedWhileScrolling = Template.bind({});

PinnedWhileScrolling.args = {
    ...defaultArgs,
    currentUser: entries[7],
    maxHeight: '260px',
};

export const Loading = Template.bind({});

Loading.args = { ...defaultArgs, entries: [], isLoading: true };

export const Empty = Template.bind({});

Empty.args = {
    ...defaultArgs,
    entries: [],
    emptyMessage: 'Solve your first problem to enter the ranking.',
};
