import React, { forwardRef, useEffect, useId, useRef, useState } from 'react';

import { useControllableState } from '../../../hooks';
import {
    StyledReadMore,
    StyledReadMoreContent,
    StyledReadMoreToggle,
} from './ReadMore.styles';
import { ReadMoreProps } from './types';

const isOverflowing = (element: HTMLElement) => {
    const wasClamped = element.getAttribute('data-clamped');
    element.setAttribute('data-clamped', 'true');
    const hasOverflow = element.scrollHeight - element.clientHeight > 1;
    element.setAttribute('data-clamped', wasClamped);
    return hasOverflow;
};

const ReadMore = forwardRef<HTMLDivElement, ReadMoreProps>((props, ref) => {
    const {
        children,
        lines = 3,
        moreLabel = 'Read more',
        lessLabel = 'Read less',
        isExpanded,
        defaultExpanded = false,
        onToggle,
        ...rest
    } = props;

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
        <StyledReadMore ref={ref} {...rest}>
            <StyledReadMoreContent
                ref={contentRef}
                id={contentId}
                data-clamped={!isOpen}
                $lines={lines}
            >
                {children}
            </StyledReadMoreContent>
            {hasOverflow && (
                <StyledReadMoreToggle
                    variant="text"
                    aria-expanded={isOpen}
                    aria-controls={contentId}
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? lessLabel : moreLabel}
                </StyledReadMoreToggle>
            )}
        </StyledReadMore>
    );
});

ReadMore.displayName = 'ReadMore';

export default ReadMore;
