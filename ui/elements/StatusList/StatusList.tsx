import React, { forwardRef, useId } from 'react';

import { useControllableState } from '../../../hooks';
import VisuallyHidden from '../VisuallyHidden';
import { configureStatusList, useStatusListSlot } from './config';
import {
    StyledStatusEmpty,
    StyledStatusHeader,
    StyledStatusList,
    StyledStatusRows,
    StyledStatusSummary,
    StyledStatusTitle,
    StyledSummaryBar,
    StyledSummarySegment,
} from './StatusList.styles';
import StatusListRow from './StatusListRow';
import { StatusListItemId, StatusListProps } from './types';
import {
    getDefaultSummary,
    getSegments,
    getStatusConfig,
    hasDetails,
    isRunning,
} from './utils';

const StatusList = forwardRef<HTMLDivElement, StatusListProps>((props, ref) => {
    const {
        items: itemsProp,
        title,
        actions,
        summary,
        getSummary = getDefaultSummary,
        showSummaryBar = true,
        showStatusLabel = true,
        statuses,
        expandedIds: expandedIdsProp,
        defaultExpandedIds = [],
        onExpandedIdsChange,
        isSingleOpen = false,
        expandIcon = 'chevron-down',
        emptyStateMessage = 'Nothing here yet',
        emptyDetailLabel = 'Empty',
        ariaLabel = 'Status list',
        ...rest
    } = props;
    const slot = useStatusListSlot();

    const titleId = useId();
    const [expandedIds, setExpandedIds] = useControllableState(
        expandedIdsProp,
        defaultExpandedIds,
        onExpandedIdsChange
    );

    const items = itemsProp ?? [];
    const hasItems = items.length > 0;
    const summaryText = hasItems ? getSummary(items) : '';
    const visibleSummary = summary === undefined ? summaryText : summary;

    const handleToggle = (id: StatusListItemId) => {
        if (expandedIds.includes(id)) {
            setExpandedIds(expandedIds.filter((openId) => openId !== id));
        } else {
            setExpandedIds(isSingleOpen ? [id] : expandedIds.concat(id));
        }
    };

    return (
        <StyledStatusList {...slot('root')} {...rest} ref={ref}>
            {(title || visibleSummary || actions) && (
                <StyledStatusHeader {...slot('header')}>
                    {title && (
                        <StyledStatusTitle {...slot('title')} id={titleId}>
                            {title}
                        </StyledStatusTitle>
                    )}
                    {visibleSummary && (
                        <StyledStatusSummary {...slot('summary')}>
                            {visibleSummary}
                        </StyledStatusSummary>
                    )}
                    {actions}
                </StyledStatusHeader>
            )}
            <VisuallyHidden role="status">
                {hasItems && !isRunning(items) ? summaryText : ''}
            </VisuallyHidden>
            {showSummaryBar && hasItems && (
                <StyledSummaryBar {...slot('summaryBar')} aria-hidden="true">
                    {getSegments(items, statuses).map(
                        ({ status, count, color }) => (
                            <StyledSummarySegment
                                {...slot('summarySegment', {
                                    style: { flexGrow: count },
                                })}
                                key={status}
                                $status={status}
                                $color={color}
                            />
                        )
                    )}
                </StyledSummaryBar>
            )}
            {hasItems ? (
                <StyledStatusRows
                    {...slot('rows')}
                    aria-label={title ? undefined : ariaLabel}
                    aria-labelledby={title ? titleId : undefined}
                >
                    {items.map((item) => (
                        <StatusListRow
                            key={item.id}
                            item={item}
                            config={getStatusConfig(item, statuses)}
                            isExpanded={expandedIds.includes(item.id)}
                            hasExpandSpace={items.some(hasDetails)}
                            onToggle={() => handleToggle(item.id)}
                            showStatusLabel={showStatusLabel}
                            expandIcon={expandIcon}
                            emptyDetailLabel={emptyDetailLabel}
                        />
                    ))}
                </StyledStatusRows>
            ) : (
                <StyledStatusEmpty {...slot('empty')}>
                    {emptyStateMessage}
                </StyledStatusEmpty>
            )}
        </StyledStatusList>
    );
});

StatusList.displayName = 'NSStatusList';

export default configureStatusList(StatusList);
