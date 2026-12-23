import React, { forwardRef } from 'react';

import Placeholder from '../Placeholder';
import VisuallyHidden from '../VisuallyHidden';
import {
    StyledCell,
    StyledColumnHeader,
    StyledEmpty,
    StyledLeaderboard,
    StyledRow,
    StyledScroll,
    StyledTable,
} from './Leaderboard.styles';
import LeaderboardRow from './LeaderboardRow';
import { LeaderboardProps } from './types';

const Leaderboard = forwardRef<HTMLDivElement, LeaderboardProps>(
    (props, ref) => {
        const {
            entries: entriesProp,
            currentUser,
            scoreLabel = 'Score',
            maxHeight,
            isLoading = false,
            loadingRowCount = 5,
            emptyMessage = 'No rankings yet',
            ariaLabel = 'Leaderboard',
            ...rest
        } = props;

        const entries = entriesProp ?? [];
        const isUserPinned =
            Boolean(currentUser) &&
            !entries.some((entry) => entry.id === currentUser.id);
        const isUserAbove =
            isUserPinned && currentUser.rank < (entries[0]?.rank ?? 0);
        const hasRows = entries.length > 0 || isUserPinned;
        const hasRankChange = entries
            .concat(currentUser ?? [])
            .some((entry) => typeof entry.rankChange === 'number');

        const pinnedRow = isUserPinned && (
            <LeaderboardRow
                entry={currentUser}
                isCurrentUser
                hasRankChange={hasRankChange}
            />
        );

        const scrollProps = maxHeight
            ? { role: 'region', tabIndex: 0, 'aria-label': ariaLabel }
            : {};

        return (
            <StyledLeaderboard {...rest} ref={ref} aria-busy={isLoading}>
                <VisuallyHidden role="status">
                    {isLoading ? 'Loading the leaderboard' : ''}
                </VisuallyHidden>
                {hasRows || isLoading ? (
                    <StyledScroll $maxHeight={maxHeight} {...scrollProps}>
                        <StyledTable aria-label={ariaLabel}>
                            <thead>
                                <tr>
                                    <StyledColumnHeader scope="col">
                                        Rank
                                    </StyledColumnHeader>
                                    <StyledColumnHeader scope="col">
                                        Name
                                    </StyledColumnHeader>
                                    {hasRankChange && (
                                        <StyledColumnHeader scope="col">
                                            Change
                                        </StyledColumnHeader>
                                    )}
                                    <StyledColumnHeader scope="col" $isEnd>
                                        {scoreLabel}
                                    </StyledColumnHeader>
                                </tr>
                            </thead>
                            {hasRows ? (
                                <tbody>
                                    {isUserAbove && pinnedRow}
                                    {entries.map((entry) => (
                                        <LeaderboardRow
                                            key={entry.id}
                                            entry={entry}
                                            isCurrentUser={
                                                entry.id === currentUser?.id
                                            }
                                            hasRankChange={hasRankChange}
                                        />
                                    ))}
                                    {!isUserAbove && pinnedRow}
                                </tbody>
                            ) : (
                                <tbody aria-hidden="true">
                                    {Array.from(
                                        { length: loadingRowCount },
                                        (_, index) => (
                                            <StyledRow
                                                key={index}
                                                $isCurrentUser={false}
                                            >
                                                <StyledCell colSpan={3}>
                                                    <Placeholder
                                                        height="24px"
                                                        borderRadius="8px"
                                                    />
                                                </StyledCell>
                                            </StyledRow>
                                        )
                                    )}
                                </tbody>
                            )}
                        </StyledTable>
                    </StyledScroll>
                ) : (
                    <StyledEmpty>{emptyMessage}</StyledEmpty>
                )}
            </StyledLeaderboard>
        );
    }
);

Leaderboard.displayName = 'Leaderboard';

export default Leaderboard;
