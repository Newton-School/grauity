import { LeaderboardLabels } from './types';

export const DEFAULT_LEADERBOARD_LABELS: LeaderboardLabels = {
    rank: 'Rank',
    name: 'Name',
    change: 'Change',
    score: 'Score',
    you: 'You',
    loading: 'Loading the leaderboard',
    noChange: 'No change',
    getChange: (rankChange) => {
        const places = Math.abs(rankChange);
        return `${rankChange > 0 ? 'Up' : 'Down'} ${places} ${
            places === 1 ? 'place' : 'places'
        }`;
    },
};

export const MEDALS: Record<
    number,
    { background: string; color: string; ring: string }
> = {
    1: {
        background:
            'linear-gradient(160deg, var(--yellow-100, #ffe4ad), var(--yellow-400, #feb000))',
        color: 'var(--yellow-800, #5c2900)',
        ring: 'var(--yellow-500, #f59700)',
    },
    2: {
        background:
            'linear-gradient(160deg, var(--neutral-100, #f6f7f9), var(--neutral-500, #b2b9c7))',
        color: 'var(--neutral-750, #30363d)',
        ring: 'var(--neutral-600, #8c95a6)',
    },
    3: {
        background:
            'linear-gradient(160deg, var(--warning-100, #ffd2ba), var(--warning-300, #fd9254))',
        color: 'var(--warning-800, #5c1f00)',
        ring: 'var(--warning-500, #de5a02)',
    },
};

export const PODIUM_HEIGHTS: Record<number, number> = { 1: 72, 2: 52, 3: 36 };
