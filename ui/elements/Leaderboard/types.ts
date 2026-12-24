import React from 'react';

import { type SlotProps } from '../../config';
import { ComponentColor } from '../../foundations';
import { type LeaderboardSlot } from './config';

export interface LeaderboardEntry {
    id: string | number;
    rank: number;
    name: string;
    score: React.ReactNode;
    avatar?: React.ReactNode;
    avatarSrc?: string | null;
    description?: React.ReactNode;
    rankChange?: number;
    suffix?: React.ReactNode;
}

export interface LeaderboardLabels {
    rank: string;
    name: string;
    change: string;
    score: string;
    you: string;
    loading: string;
    noChange: string;
    getChange: (rankChange: number) => string;
}

export interface LeaderboardProps
    extends Omit<React.HTMLAttributes<HTMLDivElement>, 'children'>,
        SlotProps<LeaderboardSlot> {
    entries: LeaderboardEntry[];
    currentUser?: LeaderboardEntry;
    scoreLabel?: string;
    labels?: Partial<LeaderboardLabels>;
    showHeader?: boolean;
    showAvatars?: boolean;
    showPodium?: boolean;
    highlightColor?: ComponentColor;
    maxHeight?: string;
    renderRank?: (entry: LeaderboardEntry) => React.ReactNode;
    renderScore?: (entry: LeaderboardEntry) => React.ReactNode;
    onEntryClick?: (entry: LeaderboardEntry) => void;
    loading?: boolean;
    loadingRowCount?: number;
    emptyStateMessage?: React.ReactNode;
    ariaLabel?: string;
}

export interface LeaderboardRowProps
    extends Pick<
        LeaderboardProps,
        | 'showAvatars'
        | 'highlightColor'
        | 'renderRank'
        | 'renderScore'
        | 'onEntryClick'
    > {
    entry: LeaderboardEntry;
    labels: LeaderboardLabels;
    isCurrentUser: boolean;
    hasRankChange: boolean;
}

export interface PodiumProps
    extends Pick<
        LeaderboardProps,
        | 'showAvatars'
        | 'highlightColor'
        | 'renderRank'
        | 'renderScore'
        | 'onEntryClick'
    > {
    entries: LeaderboardEntry[];
    labels: LeaderboardLabels;
    currentUserId?: LeaderboardEntry['id'];
}
