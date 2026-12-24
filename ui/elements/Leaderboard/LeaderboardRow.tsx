import React, { useRef } from 'react';

import { RollingValue } from '../AnimatedNumber';
import Avatar from '../Avatar';
import { useLeaderboardSlot } from './config';
import {
    StyledCell,
    StyledDescription,
    StyledEntryButton,
    StyledName,
    StyledNameCell,
    StyledPerson,
    StyledPersonText,
    StyledRow,
    StyledScoreCell,
    StyledYou,
} from './Leaderboard.styles';
import Medal from './Medal';
import RankChange from './RankChange';
import { LeaderboardRowProps } from './types';
import { getSolidVariant, isEntryClick } from './utils';

const LeaderboardRow = ({
    entry,
    labels,
    isCurrentUser,
    hasRankChange,
    showAvatars,
    highlightColor,
    renderRank,
    renderScore,
    onEntryClick,
}: LeaderboardRowProps) => {
    const slot = useLeaderboardSlot();

    const entryButtonRef = useRef<HTMLButtonElement>(null);
    const { rank, name, score, avatar, avatarSrc, description, rankChange } =
        entry;

    const handleClick = ({
        currentTarget,
        target,
    }: React.MouseEvent<HTMLTableRowElement>) => {
        if (
            isEntryClick(
                currentTarget,
                target as Element,
                entryButtonRef.current
            )
        ) {
            onEntryClick(entry);
        }
    };

    return (
        <StyledRow
            {...slot('row')}
            aria-current={isCurrentUser ? 'true' : undefined}
            onClick={onEntryClick ? handleClick : undefined}
            $isCurrentUser={isCurrentUser}
            $color={highlightColor}
            $isClickable={Boolean(onEntryClick)}
        >
            <StyledCell {...slot('cell')}>
                {renderRank ? renderRank(entry) : <Medal rank={rank} />}
            </StyledCell>
            <StyledNameCell {...slot('nameCell')} scope="row">
                <StyledPerson {...slot('person')}>
                    {avatar ??
                        (showAvatars && (
                            <Avatar
                                name={name}
                                src={avatarSrc}
                                size="small"
                                aria-hidden="true"
                            />
                        ))}
                    <StyledPersonText {...slot('personText')}>
                        {onEntryClick ? (
                            <StyledEntryButton
                                {...slot('entryButton')}
                                ref={entryButtonRef}
                                type="button"
                            >
                                {name}
                            </StyledEntryButton>
                        ) : (
                            <StyledName {...slot('name')}>{name}</StyledName>
                        )}
                        {isCurrentUser && (
                            <StyledYou
                                {...slot('you')}
                                forwardedAs="span"
                                size="small"
                                variant={getSolidVariant(highlightColor)}
                            >
                                {labels.you}
                            </StyledYou>
                        )}
                        {description && (
                            <StyledDescription {...slot('description')}>
                                {description}
                            </StyledDescription>
                        )}
                    </StyledPersonText>
                    {entry.suffix}
                </StyledPerson>
            </StyledNameCell>
            {hasRankChange && (
                <StyledCell {...slot('cell')}>
                    <RankChange value={rankChange} labels={labels} />
                </StyledCell>
            )}
            <StyledScoreCell {...slot('scoreCell')} $isEnd>
                {renderScore ? (
                    renderScore(entry)
                ) : (
                    <RollingValue>{score}</RollingValue>
                )}
            </StyledScoreCell>
        </StyledRow>
    );
};

export default LeaderboardRow;
