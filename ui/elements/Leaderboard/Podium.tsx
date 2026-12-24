import React from 'react';

import { RollingValue } from '../AnimatedNumber';
import Avatar from '../Avatar';
import VisuallyHidden from '../VisuallyHidden';
import { useLeaderboardSlot } from './config';
import {
    StyledDescription,
    StyledEntryButton,
    StyledPodium,
    StyledPodiumAvatar,
    StyledPodiumName,
    StyledPodiumPlace,
    StyledPodiumScore,
    StyledPodiumStep,
    StyledYou,
} from './Leaderboard.styles';
import Medal from './Medal';
import { PodiumProps } from './types';
import { getSolidVariant } from './utils';

const Podium = ({
    entries,
    labels,
    currentUserId,
    showAvatars,
    highlightColor,
    renderRank,
    renderScore,
    onEntryClick,
}: PodiumProps) => {
    const slot = useLeaderboardSlot();

    return (
        <StyledPodium {...slot('podium')}>
            {entries.map((entry) => {
                const {
                    id,
                    rank,
                    name,
                    score,
                    avatar,
                    avatarSrc,
                    description,
                } = entry;
                return (
                    <StyledPodiumPlace
                        {...slot('podiumPlace')}
                        key={id}
                        $rank={rank}
                    >
                        <VisuallyHidden>{`${labels.rank} ${rank}`}</VisuallyHidden>
                        <StyledPodiumAvatar
                            {...slot('podiumAvatar')}
                            aria-hidden="true"
                        >
                            {avatar ??
                                (showAvatars && (
                                    <Avatar
                                        name={name}
                                        src={avatarSrc}
                                        size={
                                            rank === 1 ? 'extra-large' : 'large'
                                        }
                                    />
                                ))}
                            {renderRank ? (
                                renderRank(entry)
                            ) : (
                                <Medal rank={rank} />
                            )}
                        </StyledPodiumAvatar>
                        <StyledPodiumName {...slot('podiumName')}>
                            {onEntryClick ? (
                                <StyledEntryButton
                                    {...slot('entryButton')}
                                    type="button"
                                    onClick={() => onEntryClick(entry)}
                                >
                                    {name}
                                </StyledEntryButton>
                            ) : (
                                name
                            )}
                            {id === currentUserId && (
                                <StyledYou
                                    {...slot('you')}
                                    forwardedAs="span"
                                    size="small"
                                    variant={getSolidVariant(highlightColor)}
                                >
                                    {labels.you}
                                </StyledYou>
                            )}
                        </StyledPodiumName>
                        {description && (
                            <StyledDescription {...slot('description')}>
                                {description}
                            </StyledDescription>
                        )}
                        <StyledPodiumScore {...slot('podiumScore')}>
                            {renderScore ? (
                                renderScore(entry)
                            ) : (
                                <RollingValue>{score}</RollingValue>
                            )}
                        </StyledPodiumScore>
                        <StyledPodiumStep
                            {...slot('podiumStep')}
                            aria-hidden="true"
                            $rank={rank}
                        />
                    </StyledPodiumPlace>
                );
            })}
        </StyledPodium>
    );
};

export default Podium;
