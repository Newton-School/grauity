import React, { forwardRef, useEffect, useId, useRef, useState } from 'react';

import { useControllableState, useEscapeKey } from '../../../hooks';
import Button from '../Button';
import { Icon } from '../Icon';
import {
    StyledConfirm,
    StyledConfirmActions,
    StyledConfirmMessage,
    StyledHintLadder,
    StyledItem,
    StyledItemBody,
    StyledItemIcon,
    StyledItems,
    StyledItemTitle,
    StyledLadderCount,
    StyledLadderHeader,
    StyledLadderTitle,
} from './HintLadder.styles';
import { HintLadderProps } from './types';
import { getItemTitle, getLadderItems, getRevealLabel } from './utils';

const HINT_ICON_COLOR = 'var(--text-emphasis-yellow-default, #d17300)';
const SOLUTION_ICON_COLOR = 'var(--text-emphasis-success-default, #007a51)';

const HintLadder = forwardRef<HTMLDivElement, HintLadderProps>((props, ref) => {
    const {
        hints,
        solution,
        revealedCount: revealedCountProp,
        defaultRevealedCount = 0,
        onReveal,
        title = 'Hints',
        isLoading = false,
        isDisabled = false,
        ...rest
    } = props;

    const confirmMessageId = useId();
    const lastItemRef = useRef<HTMLLIElement>(null);
    const confirmRef = useRef<HTMLDivElement>(null);
    const revealButtonRef = useRef<HTMLButtonElement>(null);
    const shouldFocusItem = useRef(false);
    const shouldFocusButton = useRef(false);
    const [isConfirming, setIsConfirming] = useState(false);
    const [count, setCount] = useControllableState(
        revealedCountProp,
        defaultRevealedCount,
        onReveal
    );

    const items = getLadderItems(hints ?? [], solution);
    const revealedCount = Math.min(Math.max(count, 0), items.length);
    const hintCount = items.filter((item) => !item.isSolution).length;
    const nextItem = items[revealedCount];

    useEffect(() => {
        if (shouldFocusItem.current) {
            shouldFocusItem.current = false;
            lastItemRef.current?.focus();
        }
    }, [revealedCount]);

    useEffect(() => {
        if (isConfirming) {
            confirmRef.current?.focus();
        } else if (shouldFocusButton.current) {
            shouldFocusButton.current = false;
            revealButtonRef.current?.focus();
        }
    }, [isConfirming]);

    const reveal = () => {
        shouldFocusItem.current = true;
        setIsConfirming(false);
        setCount(revealedCount + 1);
    };

    const cancel = () => {
        shouldFocusButton.current = true;
        setIsConfirming(false);
    };

    useEscapeKey(isConfirming, cancel);

    const handleReveal = () => {
        if (nextItem.confirmMessage) {
            setIsConfirming(true);
        } else {
            reveal();
        }
    };

    if (items.length === 0) {
        return null;
    }

    return (
        <StyledHintLadder {...rest} ref={ref}>
            <StyledLadderHeader>
                <StyledLadderTitle>{title}</StyledLadderTitle>
                {hintCount > 0 && (
                    <StyledLadderCount>
                        {`${Math.min(
                            revealedCount,
                            hintCount
                        )} of ${hintCount} used`}
                    </StyledLadderCount>
                )}
            </StyledLadderHeader>
            {revealedCount > 0 && (
                <StyledItems>
                    {items.slice(0, revealedCount).map((item, index) => (
                        <StyledItem
                            key={item.name}
                            ref={
                                index === revealedCount - 1 ? lastItemRef : null
                            }
                            tabIndex={-1}
                        >
                            <StyledItemIcon>
                                <Icon
                                    name={
                                        item.isSolution
                                            ? 'check-circle-filled'
                                            : 'bulb-filled'
                                    }
                                    size="16"
                                    color={
                                        item.isSolution
                                            ? SOLUTION_ICON_COLOR
                                            : HINT_ICON_COLOR
                                    }
                                />
                            </StyledItemIcon>
                            <StyledItemBody>
                                <StyledItemTitle>
                                    {getItemTitle(item)}
                                </StyledItemTitle>
                                {item.content}
                            </StyledItemBody>
                        </StyledItem>
                    ))}
                </StyledItems>
            )}
            {nextItem && !isConfirming && (
                <Button
                    ref={revealButtonRef}
                    variant="secondary"
                    color="neutral"
                    size="small"
                    icon={nextItem.isSolution ? 'eye-on' : 'bulb'}
                    iconSize="16"
                    disabled={isDisabled}
                    loading={isLoading}
                    onClick={handleReveal}
                >
                    {getRevealLabel(nextItem)}
                </Button>
            )}
            {nextItem && isConfirming && (
                <StyledConfirm
                    ref={confirmRef}
                    role="group"
                    tabIndex={-1}
                    aria-labelledby={confirmMessageId}
                >
                    <StyledConfirmMessage id={confirmMessageId}>
                        {nextItem.confirmMessage}
                    </StyledConfirmMessage>
                    <StyledConfirmActions>
                        <Button
                            size="small"
                            disabled={isDisabled}
                            onClick={reveal}
                        >
                            {getRevealLabel(nextItem)}
                        </Button>
                        <Button
                            variant="tertiary"
                            color="neutral"
                            size="small"
                            onClick={cancel}
                        >
                            Cancel
                        </Button>
                    </StyledConfirmActions>
                </StyledConfirm>
            )}
        </StyledHintLadder>
    );
});

HintLadder.displayName = 'HintLadder';

export default HintLadder;
