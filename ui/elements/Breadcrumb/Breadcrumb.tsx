import React, { forwardRef, useEffect, useRef, useState } from 'react';

import { Icon } from '../Icon';
import {
    BREADCRUMB_LINK_CLASS,
    StyledBreadcrumbExpand,
    StyledBreadcrumbItem,
    StyledBreadcrumbList,
    StyledBreadcrumbText,
} from './Breadcrumb.styles';
import { BreadcrumbItem, BreadcrumbProps } from './types';
import { getHiddenRange, renderAnchor } from './utils';

const Breadcrumb = forwardRef<HTMLElement, BreadcrumbProps>((props, ref) => {
    const {
        items = [],
        maxItems,
        renderLink = renderAnchor,
        ariaLabel = 'Breadcrumb',
        ...rest
    } = props;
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
                {item.icon && (
                    <Icon name={item.icon} size="16" color="currentColor" />
                )}
                {item.label}
            </>
        );
        if (isCurrent || (!item.href && !item.onClick)) {
            return (
                <StyledBreadcrumbText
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
        <nav aria-label={ariaLabel} {...rest} ref={ref}>
            <StyledBreadcrumbList ref={listRef} role="list">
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
                        <StyledBreadcrumbItem key={key}>
                            {hiddenRange?.start === index ? (
                                <StyledBreadcrumbExpand
                                    type="button"
                                    className={BREADCRUMB_LINK_CLASS}
                                    aria-label={`Show ${
                                        hiddenRange.end - hiddenRange.start
                                    } more pages`}
                                    onClick={() => setIsExpanded(true)}
                                >
                                    <Icon
                                        name="kebab-horizontal"
                                        size="16"
                                        color="currentColor"
                                    />
                                </StyledBreadcrumbExpand>
                            ) : (
                                renderContent(item, isCurrent)
                            )}
                            {!isCurrent && (
                                <Icon
                                    name="chevron-right"
                                    size="16"
                                    color="currentColor"
                                />
                            )}
                        </StyledBreadcrumbItem>
                    );
                })}
            </StyledBreadcrumbList>
        </nav>
    );
});

Breadcrumb.displayName = 'Breadcrumb';

export default Breadcrumb;
