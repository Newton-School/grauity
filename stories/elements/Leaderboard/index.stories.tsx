import React from 'react';
import { LeaderboardEntry, LeaderboardProps } from 'ui/elements/Leaderboard';
import { NSChip, NSIcon, NSLeaderboard, NSProgressBar } from 'ui/index';

export default {
    title: 'Elements/NSLeaderboard',
    component: NSLeaderboard,
};

const Template = (args: LeaderboardProps) => (
    <div style={{ maxWidth: 560 }}>
        <NSLeaderboard {...args} />
    </div>
);

const NAMES = [
    'Maya Lin',
    'Omar Haddad',
    'Sofia Rossi',
    'Kenji Mori',
    'Amara Okafor',
    'Lucas Meyer',
    'Priya Raman',
    'Alexandra Papadopoulos',
    'Noah Berg',
    'Lena Novak',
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
    name: 'Ines Costa',
    score: '310',
    rankChange: 6,
    description: '40 points to rank 56',
};

const defaultArgs: LeaderboardProps = { entries, scoreLabel: 'Points' };

export const Component = Template.bind({});
Component.args = { ...defaultArgs, currentUser: entries[4] };

export const WithPodium = Template.bind({});
WithPodium.args = {
    ...defaultArgs,
    entries: entries.slice(0, 6),
    showPodium: true,
    currentUser,
};

export const PinnedWhileScrolling = Template.bind({});
PinnedWhileScrolling.args = {
    ...defaultArgs,
    currentUser: entries[7],
    maxHeight: '300px',
};

export const CustomRanksAndScores = Template.bind({});
CustomRanksAndScores.args = {
    entries: entries.slice(0, 4).map((entry, index) => ({
        ...entry,
        rankChange: undefined,
        description: ['Lisbon', 'Cairo', 'Rome', 'Osaka'][index],
        suffix: index === 0 ? <NSChip size="small">New record</NSChip> : null,
    })),
    labels: { rank: 'Place', name: 'Store', score: 'Share of the target' },
    highlightColor: 'purple',
    currentUser: entries[1],
    renderRank: ({ rank }: LeaderboardEntry) =>
        rank === 1 ? (
            <NSIcon
                name="trophy-filled"
                size="24"
                color="var(--text-emphasis-yellow-default)"
            />
        ) : (
            `#${rank}`
        ),
    renderScore: ({ rank }: LeaderboardEntry) => (
        <NSProgressBar
            value={104 - rank * 14}
            size="small"
            color="purple"
            ariaLabel="Share of the target"
            style={{ width: 120 }}
        />
    ),
};

export const ClickableWithoutHeader = Template.bind({});
ClickableWithoutHeader.args = {
    entries: entries.slice(0, 5),
    showHeader: false,
    onEntryClick: (): void => undefined,
};

export const Loading = Template.bind({});
Loading.args = { ...defaultArgs, entries: [], loading: true };

export const Empty = Template.bind({});
Empty.args = {
    ...defaultArgs,
    entries: [],
    emptyStateMessage: 'Finish one round to enter the ranking.',
};
