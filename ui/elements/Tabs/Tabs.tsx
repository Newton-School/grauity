import React, { useEffect, useRef, useState } from 'react';

import { useControllableState } from '../../../hooks';
import { withDefaultProps } from '../../config';
import {
    StyledTabContainer,
    StyledTabItemContainer,
    StyledTabItemText,
} from './Tabs.styles';
import { TabsProps } from './types';

function Tabs(props: TabsProps) {
    const {
        tabItems = [],
        backgroundColor = null,
        onTabFocusChange = () => {},
        activeTab: activeTabProp,
        initialActiveTab = 0,
        focusBackgroundColor = null,
        focusColor = null,
        color = null,
        className = '',
    } = props;

    const isControlled = activeTabProp !== undefined;
    const [activeTab, setActiveTab] = useControllableState(
        activeTabProp,
        initialActiveTab,
        isControlled ? onTabFocusChange : undefined
    );
    const [focusedTab, setFocusedTab] = useState<number | null>(null);
    const tabRefs = useRef<HTMLDivElement[]>([]);

    const lastIndex = (tabItems?.length ?? 0) - 1;
    const tabStop = focusedTab ?? Math.min(Math.max(activeTab, 0), lastIndex);

    const handleItemClick = (activeTabIndex: number) => {
        if (activeTabIndex !== activeTab) {
            setActiveTab(activeTabIndex);
        }
    };

    const handleKeyDown = (
        event: React.KeyboardEvent<HTMLDivElement>,
        index: number
    ) => {
        if (event.target !== event.currentTarget) {
            return;
        }
        const targets: Record<string, number> = {
            ArrowRight: index === lastIndex ? 0 : index + 1,
            ArrowLeft: index === 0 ? lastIndex : index - 1,
            Home: 0,
            End: lastIndex,
        };
        if (event.key in targets) {
            event.preventDefault();
            tabRefs.current[targets[event.key]]?.focus();
        } else if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            handleItemClick(index);
        }
    };

    useEffect(() => {
        if (!isControlled) {
            onTabFocusChange(activeTab);
        }
    }, [activeTab]);

    return (
        <StyledTabContainer
            $backgroundColor={backgroundColor}
            className={className}
            role="tablist"
        >
            {tabItems?.map((item, idx) => (
                <StyledTabItemContainer
                    ref={(node) => {
                        tabRefs.current[idx] = node;
                    }}
                    role="tab"
                    aria-selected={activeTab === idx}
                    tabIndex={tabStop === idx ? 0 : -1}
                    onClick={() => handleItemClick(idx)}
                    onKeyDown={(event) => handleKeyDown(event, idx)}
                    onFocus={() => setFocusedTab(idx)}
                    onBlur={() => setFocusedTab(null)}
                    $isActive={activeTab === idx}
                    $color={color}
                    $focusBackgroundColor={focusBackgroundColor}
                    $focusColor={focusColor}
                    key={typeof item === 'string' ? item : String(item) + idx}
                >
                    {typeof item === 'string' ? (
                        <StyledTabItemText>{item}</StyledTabItemText>
                    ) : (
                        item
                    )}
                </StyledTabItemContainer>
            ))}
        </StyledTabContainer>
    );
}

export default withDefaultProps('Tabs', Tabs);
