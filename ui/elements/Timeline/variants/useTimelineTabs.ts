import React, { useRef } from 'react';
import { flushSync } from 'react-dom';

import { useControllableState } from '../../../../hooks';
import { clamp } from '../../../../hooks/useSwipe';
import { TimelineVariantProps } from '../types';
import { getStartIndex } from '../utils';

const useTimelineTabs = ({
    id,
    entries,
    activeIndex,
    defaultActiveIndex,
    onActiveIndexChange,
}: TimelineVariantProps) => {
    const lastIndex = entries.length - 1;
    const tabs = useRef<HTMLElement[]>([]);
    const [index, setIndex] = useControllableState(
        activeIndex,
        defaultActiveIndex ?? getStartIndex(entries),
        onActiveIndexChange
    );
    const currentIndex = clamp(index, 0, lastIndex);

    const select = (nextIndex: number) => {
        const target = clamp(Math.round(nextIndex), 0, lastIndex);
        if (target !== currentIndex) {
            setIndex(target);
        }
        return target;
    };

    const handleKeyDown = (event: React.KeyboardEvent) => {
        const targets: Record<string, number> = {
            ArrowRight: currentIndex + 1,
            ArrowDown: currentIndex + 1,
            ArrowLeft: currentIndex - 1,
            ArrowUp: currentIndex - 1,
            Home: 0,
            End: lastIndex,
        };
        if (event.key in targets) {
            event.preventDefault();
            const target = flushSync(() => select(targets[event.key]));
            tabs.current[target]?.focus({ preventScroll: true });
        }
    };

    const getPanelId = (position: number) =>
        entries[position].id ?? `${id}-panel-${position}`;

    const getTabProps = (position: number) => ({
        id: `${id}-tab-${position}`,
        ref: (element: HTMLElement | null) => {
            tabs.current[position] = element;
        },
        type: 'button' as const,
        role: 'tab',
        'aria-selected': position === currentIndex,
        'aria-controls': getPanelId(position),
        tabIndex: position === currentIndex ? 0 : -1,
        onClick: () => select(position),
        onKeyDown: handleKeyDown,
    });

    const getPanelProps = (position: number) => ({
        id: getPanelId(position),
        role: 'tabpanel',
        'aria-labelledby': `${id}-tab-${position}`,
        'aria-hidden': position !== currentIndex || undefined,
    });

    return { currentIndex, select, getTabProps, getPanelProps };
};

export default useTimelineTabs;
