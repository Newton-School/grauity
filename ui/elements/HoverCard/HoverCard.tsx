import { AnimatePresence } from 'framer-motion';
import React, {
    cloneElement,
    forwardRef,
    useId,
    useRef,
    useState,
} from 'react';

import GrauityLazyMotion from '../../../common/motion';
import { useControllableState, useMergedRefs } from '../../../hooks';
import { getElementRef } from '../Tooltip/utils';
import { configureHoverCard } from './config';
import { CARD_OFFSET, CLOSE_DELAY, OPEN_DELAY } from './constants';
import HoverCardContent from './HoverCardContent';
import { HoverCardProps } from './types';
import useHoverCard from './useHoverCard';

const HoverCard = forwardRef<HTMLDivElement, HoverCardProps>((props, ref) => {
    const {
        children,
        content,
        placement = 'top',
        offset = CARD_OFFSET,
        maxWidth = '320px',
        openDelay = OPEN_DELAY,
        closeDelay = CLOSE_DELAY,
        isOpen: isOpenProp,
        defaultOpen = false,
        onToggle,
        isDisabled = false,
        id,
        ...rest
    } = props;
    const fallbackId = useId();
    const cardId = id ?? fallbackId;
    const cardRef = useRef<HTMLDivElement>(null);
    const mergedCardRef = useMergedRefs(cardRef, ref);
    const [trigger, setTrigger] = useState<HTMLElement | null>(null);
    const triggerRef = useMergedRefs(
        getElementRef(children),
        setTrigger as React.RefCallback<HTMLElement>
    );
    const [isOpen, setIsOpen] = useControllableState(
        isOpenProp,
        defaultOpen,
        onToggle
    );
    const hasContent = Boolean(content) && !isDisabled;
    const isVisible = isOpen && hasContent && trigger !== null;
    const cardHandlers = useHoverCard({
        trigger,
        cardRef,
        isOpen,
        isDisabled: !hasContent,
        openDelay,
        closeDelay,
        onChange: setIsOpen,
        cardProps: rest,
    });
    const describedBy = [
        children.props['aria-describedby'],
        isVisible && cardId,
    ].filter(Boolean);

    return (
        <>
            {cloneElement(children, {
                ref: triggerRef,
                'aria-describedby': describedBy.join(' ') || undefined,
            })}
            <GrauityLazyMotion>
                <AnimatePresence>
                    {isVisible && (
                        <HoverCardContent
                            {...rest}
                            {...cardHandlers}
                            key="card"
                            ref={mergedCardRef}
                            id={cardId}
                            trigger={trigger}
                            content={content}
                            placement={placement}
                            offset={offset}
                            maxWidth={maxWidth}
                        />
                    )}
                </AnimatePresence>
            </GrauityLazyMotion>
        </>
    );
});

HoverCard.displayName = 'NSHoverCard';

export default configureHoverCard(HoverCard);
