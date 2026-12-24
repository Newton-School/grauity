import { AnimatePresence, m } from 'framer-motion';
import React, { forwardRef, useEffect, useId, useState } from 'react';

import GrauityLazyMotion from '../../../common/motion';
import { useMediaQuery } from '../../../hooks';
import { withDefaultProps } from '../../config';
import { Icon } from '../Icon';
import {
    StyledAccordionContent,
    StyledAccordionHeader,
    StyledAccordionHeaderSuffix,
    StyledAccordionWrapper,
    StyledLine,
} from './Accordion.styles';
import { AccordionProps } from './types';

export const Accordion = forwardRef<HTMLDivElement, AccordionProps>(
    (
        {
            title,
            expanded = false,
            onToggle = () => {},
            children,
            suffix = null,
            headerBackgroundColor = 'var(--bg-subtle-secondary-default, #f6f7f9)',
            contentBackgroundColor = 'var(--bg-subtle-secondary-default, #f6f7f9)',
            iconColor = 'var(--text-emphasis-primary-default, #16191d)',
            style = {},
            className = '',
            iconSize = '16',
            showSeparator = true,
            isDisabled = false,
        },
        ref
    ) => {
        const [isExpanded, setIsExpanded] = useState(expanded);
        const contentId = `accordion-content-${useId()}`;
        const isMotionReduced = useMediaQuery(
            '(prefers-reduced-motion: reduce)'
        );

        const handleToggle = () => {
            if (isDisabled) {
                return;
            }
            setIsExpanded(!isExpanded);
            onToggle(!isExpanded);
        };

        const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
            if (event.target !== event.currentTarget) {
                return;
            }
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                handleToggle();
            }
        };

        useEffect(() => {
            setIsExpanded(expanded);
        }, [expanded]);

        const motionProps = {
            initial: 'hidden',
            animate: 'visible',
            exit: 'exit',
            variants: {
                hidden: { height: 0 },
                visible: { height: 'auto' },
                exit: { height: 0 },
            },
            transition: { duration: isMotionReduced ? 0 : 0.3 },
        };

        return (
            <GrauityLazyMotion>
                <StyledAccordionWrapper
                    ref={ref}
                    style={style}
                    className={className}
                >
                    <StyledAccordionHeader
                        role="button"
                        tabIndex={isDisabled ? -1 : 0}
                        aria-expanded={isExpanded}
                        aria-controls={isExpanded ? contentId : undefined}
                        aria-disabled={isDisabled || undefined}
                        onClick={handleToggle}
                        onKeyDown={handleKeyDown}
                        $isDisabled={isDisabled}
                        $headerBackgroundColor={headerBackgroundColor}
                        className="ns-accordion-header"
                    >
                        {title}
                        <StyledAccordionHeaderSuffix>
                            {suffix}
                            <Icon
                                color={
                                    isDisabled
                                        ? 'var(--text-emphasis-primary-disabled, #8c95a6)'
                                        : iconColor
                                }
                                name={
                                    isExpanded ? 'chevron-up' : 'chevron-down'
                                }
                                size={iconSize}
                                className="ns-accordion-icon"
                            />
                        </StyledAccordionHeaderSuffix>
                    </StyledAccordionHeader>
                    <AnimatePresence>
                        {isExpanded && (
                            <m.div id={contentId} {...motionProps}>
                                <StyledAccordionContent
                                    $contentBackgroundColor={
                                        contentBackgroundColor
                                    }
                                    className="ns-accordion-content"
                                >
                                    {showSeparator && <StyledLine />}
                                    {children}
                                </StyledAccordionContent>
                            </m.div>
                        )}
                    </AnimatePresence>
                </StyledAccordionWrapper>
            </GrauityLazyMotion>
        );
    }
);

Accordion.displayName = 'Accordion';

export default withDefaultProps('Accordion', Accordion);
