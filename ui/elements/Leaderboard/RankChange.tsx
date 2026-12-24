import React from 'react';

import VisuallyHidden from '../VisuallyHidden';
import { useLeaderboardSlot } from './config';
import { StyledRankChip } from './Leaderboard.styles';
import { LeaderboardLabels } from './types';

interface RankChangeProps {
    value?: number;
    labels: LeaderboardLabels;
}

const RankChange = ({ value, labels }: RankChangeProps) => {
    const slot = useLeaderboardSlot();

    if (typeof value !== 'number') {
        return null;
    }
    if (value === 0) {
        return (
            <>
                <span {...slot('rankChange')} aria-hidden="true">
                    –
                </span>
                <VisuallyHidden>{labels.noChange}</VisuallyHidden>
            </>
        );
    }
    const isUp = value > 0;
    return (
        <>
            <StyledRankChip
                {...slot('rankChange')}
                forwardedAs="span"
                aria-hidden="true"
                variant={isUp ? 'success' : 'error'}
                icon={isUp ? 'arrow-up' : 'arrow-down'}
            >
                {Math.abs(value)}
            </StyledRankChip>
            <VisuallyHidden>{labels.getChange(value)}</VisuallyHidden>
        </>
    );
};

export default RankChange;
