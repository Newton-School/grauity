import React, { forwardRef, useEffect, useRef, useState } from 'react';

import { IconSlot } from '../Icon';
import {
    BREADCRUMB_LINK_CLASS,
    StyledBreadcrumbExpand,
    StyledBreadcrumbItem,
    StyledBreadcrumbList,
    StyledBreadcrumbSeparator,
    StyledBreadcrumbText,
} from './Breadcrumb.styles';
import { configureBreadcrumb, useBreadcrumbSlot } from './config';
import { BreadcrumbItem, BreadcrumbProps } from './types';
import { getHiddenRange, renderAnchor } from './utils';

const getDefaultExpandLabel = (hiddenCount: number) =>
    `Show ${hiddenCount} more pages`;

const Breadcrumb = forwardRef<HTMLElement, BreadcrumbProps>((props, ref) => {
    const {
        items = [],
        maxItems,
        renderLink = renderAnchor,
        separator = 'chevron-right',
        expandIcon = 'kebab-horizontal',
        getExpandLabel = getDefaultExpandLabel,
        ariaLabel = 'Breadcrumb',
        ...rest
    } = props;
    const slot = useBreadcrumbSlot();

    const listRef = useRef<HTMLOListElement>(null);
    const [isExpanded, setIsExpanded] = useState(false);
    const hiddenRange = isExpanded
        ? null
        : getHiddenRange(items.length, maxItems);

    useEffect(() => {
        if (isExpanded) {
            listRef.current?.children[1]
                ?.querySelector<HTMLElement>(`.${BREADCRUMB_LINK_CLASS}`)
                ?.focus();
        }
    }, [isExpanded]);

    const renderContent = (item: BreadcrumbItem, isCurrent: boolean) => {
        const content = (
            <>
                <IconSlot icon={item.icon} size="16" color="currentColor" />
                {item.label}
            </>
        );
        if (isCurrent || (!item.href && !item.onClick)) {
            return (
                <StyledBreadcrumbText
                    {...slot('text')}
                    $isCurrent={isCurrent}
                    aria-current={isCurrent ? 'page' : undefined}
                >
                    {content}
                </StyledBreadcrumbText>
            );
        }
        if (!item.href) {
            return (
                <button
                    type="button"
                    className={BREADCRUMB_LINK_CLASS}
                    onClick={item.onClick}
                >
                    {content}
                </button>
            );
        }
        return renderLink({
            href: item.href,
            className: BREADCRUMB_LINK_CLASS,
            onClick: item.onClick,
            children: content,
        });
    };

    return (
        <nav {...slot('root')} aria-label={ariaLabel} {...rest} ref={ref}>
            <StyledBreadcrumbList {...slot('list')} ref={listRef} role="list">
                {items.map((item, index) => {
                    const isCurrent = index === items.length - 1;
                    const key = `${index}-${item.href ?? ''}`;

                    if (
                        hiddenRange &&
                        index > hiddenRange.start &&
                        index < hiddenRange.end
                    ) {
                        return null;
                    }

                    return (
                        <StyledBreadcrumbItem {...slot('item')} key={key}>
                            {hiddenRange?.start === index ? (
                                <StyledBreadcrumbExpand
                                    {...slot('expand', {
                                        className: BREADCRUMB_LINK_CLASS,
                                    })}
                                    type="button"
                                    aria-label={getExpandLabel(
                                        hiddenRange.end - hiddenRange.start
                                    )}
                                    onClick={() => setIsExpanded(true)}
                                >
                                    <IconSlot
                                        icon={expandIcon}
                                        size="16"
                                        color="currentColor"
                                    />
                                </StyledBreadcrumbExpand>
                            ) : (
                                renderContent(item, isCurrent)
                            )}
                            {!isCurrent && (
                                <StyledBreadcrumbSeparator
                                    {...slot('separator')}
                                    aria-hidden="true"
                                >
                                    <IconSlot
                                        icon={separator}
                                        size="16"
                                        color="currentColor"
                                    />
                                </StyledBreadcrumbSeparator>
                            )}
                        </StyledBreadcrumbItem>
                    );
                })}
            </StyledBreadcrumbList>
        </nav>
    );
});

Breadcrumb.displayName = 'NSBreadcrumb';

export default configureBreadcrumb(Breadcrumb);
