import React, { forwardRef, useEffect, useId, useRef, useState } from 'react';

import { useControllableState } from '../../../hooks';
import { configureReadMore, useReadMoreSlot } from './config';
import {
    StyledReadMore,
    StyledReadMoreContent,
    StyledReadMoreToggle,
} from './ReadMore.styles';
import { ReadMoreProps } from './types';

const hasHiddenText = (element: HTMLElement) =>
    element.scrollHeight - element.clientHeight > 1;

const isOverflowing = (element: HTMLElement) => {
    if (element.getAttribute('data-clamped') === 'true') {
        return hasHiddenText(element);
    }
    const wrapper = element.parentElement;
    const { minHeight } = wrapper.style;
    wrapper.style.minHeight = getComputedStyle(wrapper).height;
    element.setAttribute('data-clamped', 'true');
    const hasOverflow = hasHiddenText(element);
    element.setAttribute('data-clamped', 'false');
    wrapper.style.minHeight = minHeight;
    return hasOverflow;
};

const ReadMore = forwardRef<HTMLDivElement, ReadMoreProps>((props, ref) => {
    const {
        children,
        lines = 3,
        moreText = 'Read more',
        lessText = 'Read less',
        moreIcon = 'chevron-down',
        lessIcon = 'chevron-up',
        showFade = true,
        color = 'brand',
        renderToggle,
        isExpanded,
        defaultExpanded = false,
        onToggle,
        ...rest
    } = props;
    const slot = useReadMoreSlot();

    const contentId = useId();
    const contentRef = useRef<HTMLDivElement>(null);
    const [hasOverflow, setHasOverflow] = useState(false);
    const [isOpen, setIsOpen] = useControllableState(
        isExpanded,
        defaultExpanded,
        onToggle
    );

    useEffect(() => {
        setHasOverflow(isOverflowing(contentRef.current));
    });

    useEffect(() => {
        if (typeof ResizeObserver === 'undefined') {
            return undefined;
        }
        const observer = new ResizeObserver(() => {
            if (contentRef.current) {
                setHasOverflow(isOverflowing(contentRef.current));
            }
        });
        observer.observe(contentRef.current);
        return () => observer.disconnect();
    }, []);

    return (
        <StyledReadMore {...slot('root')} ref={ref} {...rest}>
            <StyledReadMoreContent
                {...slot('content')}
                ref={contentRef}
                id={contentId}
                data-clamped={!isOpen}
                $lines={lines}
                $showFade={showFade && hasOverflow}
            >
                {children}
            </StyledReadMoreContent>
            {hasOverflow &&
                (renderToggle ? (
                    renderToggle({
                        isExpanded: isOpen,
                        toggle: () => setIsOpen(!isOpen),
                        contentId,
                    })
                ) : (
                    <StyledReadMoreToggle
                        {...slot('toggle')}
                        variant="text"
                        color={color}
                        icon={isOpen ? lessIcon : moreIcon}
                        iconSize="16"
                        iconPosition="right"
                        aria-expanded={isOpen}
                        aria-controls={contentId}
                        onClick={() => setIsOpen(!isOpen)}
                    >
                        {isOpen ? lessText : moreText}
                    </StyledReadMoreToggle>
                ))}
        </StyledReadMore>
    );
});

ReadMore.displayName = 'NSReadMore';

export default configureReadMore(ReadMore);
