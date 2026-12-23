import React from 'react';

export interface LeaderboardEntry {
    id: string | number;
    rank: number;
    name: string;
    score: React.ReactNode;
    avatar?: React.ReactNode;
    description?: React.ReactNode;
    rankChange?: number;
}

export interface LeaderboardProps extends React.HTMLAttributes<HTMLDivElement> {
    entries: LeaderboardEntry[];
    currentUser?: LeaderboardEntry;
    scoreLabel?: string;
    maxHeight?: string;
    isLoading?: boolean;
    loadingRowCount?: number;
    emptyMessage?: React.ReactNode;
    ariaLabel?: string;
}

export interface LeaderboardRowProps {
    entry: LeaderboardEntry;
    isCurrentUser: boolean;
    hasRankChange: boolean;
}
