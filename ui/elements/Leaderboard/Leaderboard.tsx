import React, { forwardRef } from 'react';

import Placeholder from '../Placeholder';
import VisuallyHidden from '../VisuallyHidden';
import { configureLeaderboard, useLeaderboardSlot } from './config';
import { DEFAULT_LEADERBOARD_LABELS, MEDALS } from './constants';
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
import Podium from './Podium';
import { LeaderboardEntry, LeaderboardProps } from './types';

const PODIUM_PLACES = 3;

const getPodiumEntries = (entries: LeaderboardEntry[]) => {
    const winners = entries.filter(({ rank }) => MEDALS[rank]);
    const ranks = new Set(winners.map(({ rank }) => rank));
    return winners.length === PODIUM_PLACES && ranks.size === PODIUM_PLACES
        ? winners
        : [];
};

const Leaderboard = forwardRef<HTMLDivElement, LeaderboardProps>(
    (props, ref) => {
        const {
            entries: entriesProp,
            currentUser,
            scoreLabel,
            labels: labelsProp,
            showHeader = true,
            showAvatars = true,
            showPodium = false,
            highlightColor = 'brand',
            maxHeight,
            renderRank,
            renderScore,
            onEntryClick,
            loading = false,
            loadingRowCount = 5,
            emptyStateMessage = 'No rankings yet',
            ariaLabel = 'Leaderboard',
            ...rest
        } = props;
        const slot = useLeaderboardSlot();

        const labels = { ...DEFAULT_LEADERBOARD_LABELS, ...labelsProp };
        const allEntries = entriesProp ?? [];
        const podiumEntries = showPodium ? getPodiumEntries(allEntries) : [];
        const entries = allEntries.filter(
            (entry) => !podiumEntries.includes(entry)
        );
        const isUserPinned =
            Boolean(currentUser) &&
            !allEntries.some((entry) => entry.id === currentUser.id);
        const isUserAbove =
            isUserPinned && currentUser.rank < (entries[0]?.rank ?? 0);
        const hasTableRows = entries.length > 0 || isUserPinned;
        const hasRows = hasTableRows || podiumEntries.length > 0;
        const hasRankChange = entries
            .concat(isUserPinned ? currentUser : [])
            .some((entry) => typeof entry.rankChange === 'number');
        const columnCount = hasRankChange ? 4 : 3;

        const shared = {
            labels,
            showAvatars,
            renderRank,
            renderScore,
            onEntryClick,
        };

        const renderRow = (entry: LeaderboardEntry) => (
            <LeaderboardRow
                key={entry.id}
                {...shared}
                entry={entry}
                highlightColor={highlightColor}
                isCurrentUser={entry.id === currentUser?.id}
                hasRankChange={hasRankChange}
            />
        );

        const scrollProps = maxHeight
            ? { role: 'region', tabIndex: 0, 'aria-label': ariaLabel }
            : {};

        const header = (
            <tr>
                <StyledColumnHeader {...slot('columnHeader')} scope="col">
                    {labels.rank}
                </StyledColumnHeader>
                <StyledColumnHeader {...slot('columnHeader')} scope="col">
                    {labels.name}
                </StyledColumnHeader>
                {hasRankChange && (
                    <StyledColumnHeader {...slot('columnHeader')} scope="col">
                        {labels.change}
                    </StyledColumnHeader>
                )}
                <StyledColumnHeader
                    {...slot('columnHeader')}
                    scope="col"
                    $isEnd
                >
                    {scoreLabel ?? labels.score}
                </StyledColumnHeader>
            </tr>
        );

        return (
            <StyledLeaderboard
                {...slot('root')}
                {...rest}
                ref={ref}
                aria-busy={loading}
            >
                <VisuallyHidden role="status">
                    {loading ? labels.loading : ''}
                </VisuallyHidden>
                {podiumEntries.length > 0 && (
                    <Podium
                        {...shared}
                        entries={podiumEntries}
                        currentUserId={currentUser?.id}
                        highlightColor={highlightColor}
                    />
                )}
                {(hasTableRows || (loading && !hasRows)) && (
                    <StyledScroll
                        {...slot('scroll')}
                        $maxHeight={maxHeight}
                        {...scrollProps}
                    >
                        <StyledTable
                            {...slot('table', {
                                style: showHeader
                                    ? undefined
                                    : ({
                                        '--leaderboard-header': '0px',
                                    } as React.CSSProperties),
                            })}
                            aria-label={ariaLabel}
                        >
                            {showHeader && <thead>{header}</thead>}
                            {hasTableRows ? (
                                <tbody>
                                    {isUserAbove && renderRow(currentUser)}
                                    {entries.map(renderRow)}
                                    {isUserPinned &&
                                        !isUserAbove &&
                                        renderRow(currentUser)}
                                </tbody>
                            ) : (
                                <tbody aria-hidden="true">
                                    {Array.from(
                                        { length: loadingRowCount },
                                        (_, index) => (
                                            <StyledRow
                                                {...slot('row')}
                                                key={index}
                                                $isCurrentUser={false}
                                            >
                                                <StyledCell
                                                    {...slot('cell')}
                                                    colSpan={columnCount}
                                                >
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
                )}
                {!hasRows && !loading && (
                    <StyledEmpty {...slot('empty')}>
                        {emptyStateMessage}
                    </StyledEmpty>
                )}
            </StyledLeaderboard>
        );
    }
);

Leaderboard.displayName = 'NSLeaderboard';

export default configureLeaderboard(Leaderboard);
