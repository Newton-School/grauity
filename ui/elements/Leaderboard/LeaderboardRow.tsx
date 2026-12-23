import React from 'react';

import { Icon } from '../Icon';
import { TOP_RANKS } from './constants';
import {
    StyledCell,
    StyledDescription,
    StyledName,
    StyledNameCell,
    StyledPerson,
    StyledPersonText,
    StyledRank,
    StyledRankBadge,
    StyledRow,
    StyledYou,
} from './Leaderboard.styles';
import RankChange from './RankChange';
import { LeaderboardRowProps } from './types';

const LeaderboardRow = ({
    entry,
    isCurrentUser,
    hasRankChange,
}: LeaderboardRowProps) => {
    const { rank, name, score, avatar, description, rankChange } = entry;
    const topRank = TOP_RANKS[rank];

    return (
        <StyledRow
            $isCurrentUser={isCurrentUser}
            aria-current={isCurrentUser ? 'true' : undefined}
        >
            <StyledCell>
                {topRank ? (
                    <StyledRankBadge $background={topRank.background}>
                        <Icon
                            name={topRank.icon}
                            size="16"
                            color={topRank.color}
                        />
                        {topRank.text}
                    </StyledRankBadge>
                ) : (
                    <StyledRank>{rank}</StyledRank>
                )}
            </StyledCell>
            <StyledNameCell scope="row">
                <StyledPerson>
                    {avatar}
                    <StyledPersonText>
                        <StyledName>{name}</StyledName>
                        {isCurrentUser && <StyledYou>You</StyledYou>}
                        {description && (
                            <StyledDescription>{description}</StyledDescription>
                        )}
                    </StyledPersonText>
                </StyledPerson>
            </StyledNameCell>
            {hasRankChange && (
                <StyledCell>
                    <RankChange value={rankChange} />
                </StyledCell>
            )}
            <StyledCell $isEnd>{score}</StyledCell>
        </StyledRow>
    );
};

export default LeaderboardRow;
