import React, { KeyboardEvent, useEffect, useRef, useState } from 'react';

import { TabProps } from '../Tab/types';
import { TAB_LIST_VARIANT_ENUM } from './constants';
import { StyledTabList, StyledTabListIndicator } from './index.styles';
import { TabListProps } from './types';

const getTabElements = (container: HTMLElement | null) =>
    Array.from(container?.querySelectorAll<HTMLElement>('[role="tab"]') ?? []);

const isTabElementDisabled = (tab: HTMLElement) =>
    tab.hasAttribute('disabled') ||
    tab.getAttribute('aria-disabled') === 'true';

function TabList(props: TabListProps) {
    const {
        children = null,
        activeIndex = 0,
        onChange = () => {},
        variant = TAB_LIST_VARIANT_ENUM.BORDERED,
        className = '',
        ariaLabel = 'Tab list',
        size = 'medium',
    } = props;

    const containerRef = useRef<HTMLDivElement>(null);
    const [indicatorStyle, setIndicatorStyle] = useState({ left: 0, width: 0 });
    const [isOverflowing, setIsOverflowing] = useState(false);
    const [focusedIndex, setFocusedIndex] = useState(-1);

    const tabs = React.Children.toArray(children);

    const isEnabled = (index: number) => {
        const tab = tabs[index];
        return React.isValidElement<TabProps>(tab) && !tab.props.disabled;
    };

    const getTabStop = () => {
        if (isEnabled(focusedIndex)) {
            return focusedIndex;
        }
        if (isEnabled(activeIndex)) {
            return activeIndex;
        }
        return tabs.findIndex((_, index) => isEnabled(index));
    };

    const tabStop = getTabStop();

    const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
        const tabElements = getTabElements(containerRef.current);
        const activeElementIndex = tabElements.findIndex(
            (tab) => tab === document.activeElement
        );
        const currentIndex =
            activeElementIndex === -1 ? tabStop : activeElementIndex;

        const focusFrom = (start: number, step: number) => {
            const count = tabElements.length;
            for (let i = 0; i < count; i += 1) {
                const index = (start + i * step + count * count) % count;
                if (!isTabElementDisabled(tabElements[index])) {
                    tabElements[index].focus();
                    return;
                }
            }
        };

        switch (e.key) {
            case 'ArrowRight':
                e.preventDefault();
                focusFrom(currentIndex + 1, 1);
                break;
            case 'ArrowLeft':
                e.preventDefault();
                focusFrom(currentIndex - 1, -1);
                break;
            case 'Home':
                e.preventDefault();
                focusFrom(0, 1);
                break;
            case 'End':
                e.preventDefault();
                focusFrom(tabElements.length - 1, -1);
                break;
            case ' ':
            case 'Enter':
                e.preventDefault();
                tabElements[currentIndex]?.click();
                break;
            default:
        }
    };

    useEffect(() => {
        setFocusedIndex(activeIndex);
    }, [activeIndex]);

    useEffect(() => {
        const container = containerRef.current;
        if (!container) {
            return undefined;
        }
        const tabElements = getTabElements(container);

        const measure = () => {
            const activeTab = tabElements[activeIndex];
            if (activeTab) {
                const { offsetLeft: left, offsetWidth: width } = activeTab;
                setIndicatorStyle((previous) =>
                    previous.left === left && previous.width === width
                        ? previous
                        : { left, width }
                );
            }
            setIsOverflowing(container.scrollWidth > container.clientWidth);
        };

        measure();

        if (typeof ResizeObserver === 'undefined') {
            return undefined;
        }
        const observer = new ResizeObserver(measure);
        [container, ...tabElements].forEach((element) =>
            observer.observe(element)
        );
        return () => observer.disconnect();
    }, [activeIndex, children, size, variant]);

    useEffect(() => {
        const container = containerRef.current;
        const activeTab = getTabElements(container)[activeIndex];
        if (!isOverflowing || !activeTab) {
            return;
        }
        const start = activeTab.offsetLeft;
        const end = start + activeTab.offsetWidth;
        if (start < container.scrollLeft) {
            container.scrollLeft = start;
        } else if (end > container.scrollLeft + container.clientWidth) {
            container.scrollLeft = end - container.clientWidth;
        }
    }, [activeIndex, isOverflowing]);

    const handleFocus = (e: React.FocusEvent<HTMLDivElement>) => {
        const index = getTabElements(containerRef.current).findIndex((tab) =>
            tab.contains(e.target)
        );
        if (index !== -1) {
            setFocusedIndex(index);
        }
    };

    const handleBlur = (e: React.FocusEvent<HTMLDivElement>) => {
        if (!containerRef.current?.contains(e.relatedTarget)) {
            setFocusedIndex(-1);
        }
    };

    return (
        <StyledTabList
            ref={containerRef}
            role="tablist"
            className={className}
            onKeyDown={handleKeyDown}
            aria-label={ariaLabel}
            $variant={variant}
            $isOverflowing={isOverflowing}
            onFocus={handleFocus}
            onBlur={handleBlur}
        >
            {tabs.map((child, index) => {
                if (React.isValidElement<TabProps>(child)) {
                    return React.cloneElement(child, {
                        ...child.props,
                        variant,
                        size,
                        isActive: index === activeIndex,
                        onClick: () => {
                            child.props.onClick?.();
                            onChange(index);
                        },
                        tabIndex: index === tabStop ? 0 : -1,
                    });
                }
                return <React.Fragment key={index}>{child}</React.Fragment>;
            })}
            {variant === TAB_LIST_VARIANT_ENUM.BORDERED && (
                <StyledTabListIndicator
                    className="ns-tab-indicator"
                    style={{
                        left: indicatorStyle.left,
                        width: indicatorStyle.width,
                    }}
                />
            )}
        </StyledTabList>
    );
}

export default TabList;
