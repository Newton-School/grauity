import React from 'react';

import { useLeaderboardSlot } from './config';
import { MEDALS } from './constants';
import { StyledMedal, StyledRank } from './Leaderboard.styles';

const Medal = ({ rank }: { rank: number }) => {
    const slot = useLeaderboardSlot();

    return MEDALS[rank] ? (
        <StyledMedal {...slot('medal')} $rank={rank}>
            {rank}
        </StyledMedal>
    ) : (
        <StyledRank {...slot('rank')}>{rank}</StyledRank>
    );
};

export default Medal;
