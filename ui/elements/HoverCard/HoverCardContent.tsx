import React, { forwardRef, useRef } from 'react';
import ReactDOM from 'react-dom';

import { useMergedRefs } from '../../../hooks';
import { MOTION_TRANSITIONS } from '../../foundations';
import useMenuPosition from '../Menu/useMenuPosition';
import ThemeScope from '../ThemeScope';
import { useHoverCardSlot } from './config';
import { CARD_SCALE } from './constants';
import { StyledHoverCard } from './HoverCard.styles';
import { HoverCardProps } from './types';

const MOTION_PROPS = {
    initial: { opacity: 0, scale: CARD_SCALE },
    animate: {
        opacity: 1,
        scale: 1,
        transition: MOTION_TRANSITIONS.popoverEnter,
    },
    exit: {
        opacity: 0,
        scale: CARD_SCALE,
        pointerEvents: 'none' as const,
        transition: MOTION_TRANSITIONS.popoverExit,
    },
};

interface HoverCardContentProps
    extends Required<
            Pick<
                HoverCardProps,
                'content' | 'placement' | 'offset' | 'maxWidth'
            >
        >,
        Omit<React.HTMLAttributes<HTMLDivElement>, 'content'> {
    trigger: HTMLElement;
}

const HoverCardContent = forwardRef<HTMLDivElement, HoverCardContentProps>(
    (props, ref) => {
        const { trigger, content, placement, offset, maxWidth, ...rest } =
            props;
        const slot = useHoverCardSlot();
        const cardRef = useRef<HTMLDivElement>(null);
        const mergedRef = useMergedRefs(cardRef, ref);

        useMenuPosition(cardRef, trigger, placement, offset);

        return ReactDOM.createPortal(
            <ThemeScope>
                <StyledHoverCard
                    {...slot('root')}
                    tabIndex={-1}
                    {...(rest as object)}
                    {...MOTION_PROPS}
                    ref={mergedRef}
                    $maxWidth={maxWidth}
                >
                    {typeof content === 'function' ? content() : content}
                </StyledHoverCard>
            </ThemeScope>,
            document.body
        );
    }
);

HoverCardContent.displayName = 'HoverCardContent';

export default HoverCardContent;
