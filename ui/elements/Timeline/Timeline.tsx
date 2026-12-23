import React, { forwardRef, useId, useMemo, useRef, useState } from 'react';

import Button from '../Button';
import {
    StyledTimeline,
    StyledTimelineFooter,
    StyledTimelineList,
} from './Timeline.styles';
import { TimelineContext } from './TimelineContext';
import TimelineItem from './TimelineItem';
import TimelineSkeleton from './TimelineSkeleton';
import { TimelineProps } from './types';
import useIsScrollable from './useIsScrollable';

const Timeline = forwardRef<HTMLDivElement, TimelineProps>((props, ref) => {
    const {
        items,
        orientation = 'vertical',
        align = 'left',
        size = 'medium',
        maxVisibleItems,
        showMoreLabel = 'Show more',
        showLessLabel = 'Show less',
        isLoading = false,
        ariaLabel,
        children,
        ...rest
    } = props;

    const listId = useId();
    const listRef = useRef<HTMLOListElement>(null);
    const [isExpanded, setIsExpanded] = useState(false);
    const contextValue = useMemo(
        () => ({ orientation, size }),
        [orientation, size]
    );

    const entries = [
        ...(items ?? []).map(({ content, id, ...item }, index) => (
            <TimelineItem {...item} key={id ?? index}>
                {content}
            </TimelineItem>
        )),
        ...React.Children.toArray(children),
    ];
    const hasMore = maxVisibleItems > 0 && entries.length > maxVisibleItems;
    const visibleEntries =
        hasMore && !isExpanded ? entries.slice(0, maxVisibleItems) : entries;
    const isScrollable = useIsScrollable(
        listRef,
        orientation === 'horizontal',
        visibleEntries.length
    );

    if (!isLoading && entries.length === 0) {
        return null;
    }

    return (
        <StyledTimeline {...rest} ref={ref} aria-busy={isLoading || undefined}>
            <TimelineContext.Provider value={contextValue}>
                <StyledTimelineList
                    ref={listRef}
                    id={listId}
                    role="list"
                    aria-label={ariaLabel}
                    tabIndex={isScrollable ? 0 : undefined}
                    $orientation={orientation}
                    $align={align}
                    $size={size}
                    $revealFrom={
                        hasMore && isExpanded ? maxVisibleItems + 1 : undefined
                    }
                >
                    {isLoading ? (
                        <TimelineSkeleton size={size} />
                    ) : (
                        visibleEntries
                    )}
                </StyledTimelineList>
            </TimelineContext.Provider>
            {hasMore && !isLoading && (
                <StyledTimelineFooter
                    $align={orientation === 'vertical' ? align : 'left'}
                >
                    <Button
                        variant="text"
                        size="small"
                        aria-expanded={isExpanded}
                        aria-controls={listId}
                        onClick={() => setIsExpanded(!isExpanded)}
                    >
                        {isExpanded
                            ? showLessLabel
                            : `${showMoreLabel} (${
                                entries.length - maxVisibleItems
                            })`}
                    </Button>
                </StyledTimelineFooter>
            )}
        </StyledTimeline>
    );
});

Timeline.displayName = 'Timeline';

export default Object.assign(Timeline, { Item: TimelineItem });
