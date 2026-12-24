import React, { forwardRef, useEffect, useMemo, useRef, useState } from 'react';

import { useControllableState, useMergedRefs } from '../../../hooks';
import Button from '../Button';
import VisuallyHidden from '../VisuallyHidden';
import { configureTextDiff, useTextDiffSlot } from './config';
import { TEXT_DIFF_LABELS } from './constants';
import {
    StyledTextDiff,
    StyledTextDiffActions,
    StyledTextDiffBody,
    StyledTextDiffColumn,
    StyledTextDiffColumnLabel,
    StyledTextDiffCount,
    StyledTextDiffFooter,
    StyledTextDiffHeader,
    StyledTextDiffProgress,
    StyledTextDiffStats,
    StyledTextDiffTitle,
} from './TextDiff.styles';
import TextDiffChange from './TextDiffChange';
import TextDiffLines from './TextDiffLines';
import TextDiffMark from './TextDiffMark';
import {
    TextDiffDecision,
    TextDiffDecisions,
    TextDiffProps,
    TextDiffSegment,
} from './types';
import { countUnits, getChanges, getResult, getSegments } from './utils';

const TextDiff = forwardRef<HTMLDivElement, TextDiffProps>((props, ref) => {
    const {
        before,
        after,
        granularity = 'word',
        layout = 'inline',
        title,
        showStats = true,
        isReviewable = false,
        showChangeActions = true,
        showBulkActions = true,
        decisions: decisionsProp,
        defaultDecisions = {},
        onDecisionsChange,
        isDisabled = false,
        acceptIcon = 'check',
        rejectIcon = 'close',
        undoIcon = 'refresh',
        actions,
        footer,
        maxHeight,
        labels,
        ...rest
    } = props;
    const slot = useTextDiffSlot();
    const texts = { ...TEXT_DIFF_LABELS, ...labels };
    const rootRef = useRef<HTMLDivElement>(null);
    const mergedRef = useMergedRefs(rootRef, ref);
    const focusIndex = useRef<number | null>(null);
    const [decisions, setDecisions] = useControllableState<TextDiffDecisions>(
        decisionsProp,
        defaultDecisions
    );
    const segments = useMemo(
        () => getSegments(before ?? '', after ?? '', granularity),
        [before, after, granularity]
    );
    const [reviewedSegments, setReviewedSegments] = useState(segments);
    if (reviewedSegments !== segments) {
        setReviewedSegments(segments);
        setDecisions({});
    }
    const changes = useMemo(() => getChanges(segments), [segments]);
    const reviewedCount = changes.filter(
        ({ index }) => decisions[index]
    ).length;
    const isSplit = layout === 'split';
    const isLine = granularity === 'line';
    const canReview = isReviewable && !isSplit && changes.length > 0;
    const totals = changes.reduce(
        (sum, { added, removed }) => ({
            added: sum.added + countUnits(added, granularity),
            removed: sum.removed + countUnits(removed, granularity),
        }),
        { added: 0, removed: 0 }
    );

    useEffect(() => {
        if (focusIndex.current !== null) {
            rootRef.current
                ?.querySelector<HTMLButtonElement>(
                    `[data-change="${focusIndex.current}"]`
                )
                ?.focus();
            focusIndex.current = null;
        }
    }, [decisions]);

    const update = (next: TextDiffDecisions) => {
        setDecisions(next);
        onDecisionsChange?.(next, getResult(segments, next));
    };

    const decide = (index: number, decision?: TextDiffDecision) => {
        const next = { ...decisions, [index]: decision };
        if (!decision) {
            delete next[index];
        }
        focusIndex.current = index;
        update(next);
    };

    const decideAll = (decision: TextDiffDecision) =>
        update(
            changes.reduce<TextDiffDecisions>(
                (all, { index }) => ({
                    ...all,
                    [index]: decisions[index] ?? decision,
                }),
                {}
            )
        );

    const renderSame = ({ text }: TextDiffSegment, key: string) =>
        isLine ? (
            <TextDiffLines key={key} type="same" text={text} />
        ) : (
            <React.Fragment key={key}>{text}</React.Fragment>
        );

    const renderInline = () =>
        segments.map((segment, position) =>
            segment.type === 'same' ? (
                renderSame(segment, `same-${position}`)
            ) : (
                <TextDiffChange
                    key={`change-${segment.index}`}
                    segment={segment}
                    granularity={granularity}
                    decision={canReview ? decisions[segment.index] : undefined}
                    hasActions={canReview && showChangeActions}
                    isDisabled={isDisabled}
                    acceptIcon={acceptIcon}
                    rejectIcon={rejectIcon}
                    undoIcon={undoIcon}
                    labels={texts}
                    onDecide={decide}
                />
            )
        );

    const renderColumn = (side: 'removed' | 'added') => {
        return (
            <StyledTextDiffColumn {...slot('column')} $isLine={isLine}>
                <StyledTextDiffColumnLabel
                    {...slot('columnLabel')}
                    $isLine={isLine}
                >
                    {side === 'removed' ? texts.before : texts.after}
                </StyledTextDiffColumnLabel>
                {segments.map((segment, position) => {
                    if (segment.type === 'same') {
                        return renderSame(segment, `same-${position}`);
                    }
                    if (!segment[side]) {
                        return null;
                    }
                    return isLine ? (
                        <TextDiffLines
                            key={`change-${segment.index}`}
                            type={side}
                            text={segment[side]}
                            label={texts[side]}
                        />
                    ) : (
                        <TextDiffMark
                            key={`change-${segment.index}`}
                            type={side}
                            text={segment[side]}
                            label={texts[side]}
                        />
                    );
                })}
            </StyledTextDiffColumn>
        );
    };

    const showHeader = !!title || (showStats && changes.length > 0);

    return (
        <StyledTextDiff {...slot('root')} {...rest} ref={mergedRef}>
            {showHeader && (
                <StyledTextDiffHeader {...slot('header')}>
                    {title && (
                        <StyledTextDiffTitle {...slot('title')}>
                            {title}
                        </StyledTextDiffTitle>
                    )}
                    {showStats && changes.length > 0 && (
                        <StyledTextDiffStats {...slot('stats')}>
                            <VisuallyHidden>
                                {texts.getStats(totals.added, totals.removed)}
                            </VisuallyHidden>
                            <StyledTextDiffCount aria-hidden="true" $isAdded>
                                +{totals.added}
                            </StyledTextDiffCount>
                            <StyledTextDiffCount
                                aria-hidden="true"
                                $isAdded={false}
                            >
                                −{totals.removed}
                            </StyledTextDiffCount>
                        </StyledTextDiffStats>
                    )}
                </StyledTextDiffHeader>
            )}
            <StyledTextDiffBody
                {...slot('body')}
                {...(maxHeight && { tabIndex: 0 })}
                $isSplit={isSplit && changes.length > 0}
                $isLine={isLine}
                $maxHeight={maxHeight}
            >
                {changes.length === 0 && texts.noChanges}
                {changes.length > 0 &&
                    (isSplit ? (
                        <>
                            {renderColumn('removed')}
                            {renderColumn('added')}
                        </>
                    ) : (
                        renderInline()
                    ))}
            </StyledTextDiffBody>
            {(canReview || footer || actions) && (
                <StyledTextDiffFooter {...slot('footer')}>
                    {canReview && (
                        <StyledTextDiffProgress
                            {...slot('progress')}
                            role="status"
                        >
                            {texts.getProgress(reviewedCount, changes.length)}
                        </StyledTextDiffProgress>
                    )}
                    {footer}
                    <StyledTextDiffActions {...slot('actions')}>
                        {canReview && showBulkActions && (
                            <>
                                <Button
                                    variant="secondary"
                                    color="neutral"
                                    size="small"
                                    disabled={
                                        isDisabled ||
                                        reviewedCount === changes.length
                                    }
                                    onClick={() => decideAll('rejected')}
                                >
                                    {texts.rejectAll}
                                </Button>
                                <Button
                                    size="small"
                                    disabled={
                                        isDisabled ||
                                        reviewedCount === changes.length
                                    }
                                    onClick={() => decideAll('accepted')}
                                >
                                    {texts.acceptAll}
                                </Button>
                            </>
                        )}
                        {actions}
                    </StyledTextDiffActions>
                </StyledTextDiffFooter>
            )}
        </StyledTextDiff>
    );
});

TextDiff.displayName = 'NSTextDiff';

export default configureTextDiff(TextDiff);
