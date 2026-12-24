import React, { forwardRef, useId, useMemo, useRef, useState } from 'react';

import Button from '../Button';
import { configureTimeline, useTimelineSlot } from './config';
import {
    getMoreAttachmentsText,
    LOADING_ITEMS_COUNT,
    MAX_VISIBLE_ATTACHMENTS,
} from './constants';
import {
    StyledTimeline,
    StyledTimelineFooter,
    StyledTimelineList,
} from './Timeline.styles';
import { TimelineContext } from './TimelineContext';
import TimelineItem from './TimelineItem';
import TimelineSkeleton from './TimelineSkeleton';
import { TimelineEntry, TimelineProps } from './types';
import useIsScrollable from './useIsScrollable';
import { getEntries } from './utils';
import { PAGED_VARIANTS, TIMELINE_VARIANTS } from './variants';

const Timeline = forwardRef<HTMLDivElement, TimelineProps>((props, ref) => {
    const {
        items,
        variant = 'line',
        orientation = 'vertical',
        align = 'left',
        size = 'medium',
        timestampPosition = 'inline',
        completedColor = 'brand',
        tracks,
        activeIndex,
        defaultActiveIndex,
        onActiveIndexChange,
        formatDate,
        maxVisibleAttachments = MAX_VISIBLE_ATTACHMENTS,
        moreAttachmentsText = getMoreAttachmentsText,
        lessAttachmentsText = 'Show less',
        detailsLabel = 'Details',
        maxVisibleItems,
        showMoreText = 'Show more',
        showLessText = 'Show less',
        loading = false,
        loadingLabel = 'Loading',
        loadingItemCount = LOADING_ITEMS_COUNT,
        ariaLabel,
        children,
        ...rest
    } = props;
    const slot = useTimelineSlot();

    const listId = useId();
    const listRef = useRef<HTMLOListElement>(null);
    const [isExpanded, setIsExpanded] = useState(false);
    const contextValue = useMemo(
        () => ({
            orientation,
            size,
            timestampPosition,
            completedColor,
            maxVisibleAttachments,
            moreAttachmentsText,
            lessAttachmentsText,
            detailsLabel,
        }),
        [
            orientation,
            size,
            timestampPosition,
            completedColor,
            maxVisibleAttachments,
            moreAttachmentsText,
            lessAttachmentsText,
            detailsLabel,
        ]
    );

    const Variant = variant === 'line' ? null : TIMELINE_VARIANTS[variant];
    const entries: (TimelineEntry | React.ReactNode)[] = Variant
        ? getEntries(items, children)
        : [
            ...(items ?? []).map(({ content, id, ...item }, index) => (
                <TimelineItem {...item} key={id ?? index}>
                    {content}
                </TimelineItem>
            )),
            ...React.Children.toArray(children),
        ];
    const hasMore =
        PAGED_VARIANTS.includes(variant) &&
        maxVisibleItems > 0 &&
        entries.length > maxVisibleItems;
    const visibleEntries =
        hasMore && !isExpanded ? entries.slice(0, maxVisibleItems) : entries;
    const hiddenCount = entries.length - maxVisibleItems;
    const moreText =
        typeof showMoreText === 'function'
            ? showMoreText(hiddenCount)
            : `${showMoreText} (${hiddenCount})`;
    const isScrollable = useIsScrollable(
        listRef,
        orientation === 'horizontal',
        visibleEntries.length
    );

    if (!loading && entries.length === 0) {
        return null;
    }

    return (
        <StyledTimeline
            {...slot('root')}
            {...rest}
            ref={ref}
            aria-busy={loading || undefined}
        >
            <TimelineContext.Provider value={contextValue}>
                {Variant && !loading ? (
                    <Variant
                        id={listId}
                        entries={visibleEntries as TimelineEntry[]}
                        tracks={tracks}
                        activeIndex={activeIndex}
                        defaultActiveIndex={defaultActiveIndex}
                        onActiveIndexChange={onActiveIndexChange}
                        formatDate={formatDate}
                        ariaLabel={ariaLabel}
                    />
                ) : (
                    <StyledTimelineList
                        {...slot('list')}
                        ref={listRef}
                        id={listId}
                        role="list"
                        aria-label={ariaLabel}
                        tabIndex={isScrollable ? 0 : undefined}
                        $orientation={orientation}
                        $align={align}
                        $size={size}
                        $timestampPosition={timestampPosition}
                        $revealFrom={
                            hasMore && isExpanded
                                ? maxVisibleItems + 1
                                : undefined
                        }
                    >
                        {loading ? (
                            <TimelineSkeleton
                                size={size}
                                label={loadingLabel}
                                count={loadingItemCount}
                            />
                        ) : (
                            (visibleEntries as React.ReactNode[])
                        )}
                    </StyledTimelineList>
                )}
            </TimelineContext.Provider>
            {hasMore && !loading && (
                <StyledTimelineFooter
                    {...slot('footer')}
                    $align={orientation === 'vertical' ? align : 'left'}
                >
                    <Button
                        variant="text"
                        size="small"
                        aria-expanded={isExpanded}
                        aria-controls={listId}
                        onClick={() => setIsExpanded(!isExpanded)}
                    >
                        {isExpanded ? showLessText : moreText}
                    </Button>
                </StyledTimelineFooter>
            )}
        </StyledTimeline>
    );
});

Timeline.displayName = 'NSTimeline';

export default Object.assign(configureTimeline(Timeline), {
    Item: TimelineItem,
});
