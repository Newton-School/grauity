import React, { forwardRef, useEffect, useId, useRef, useState } from 'react';

import { useControllableState, useEscapeKey } from '../../../hooks';
import Button from '../Button';
import IconTile from '../IconTile';
import { configureRevealList, useRevealListSlot } from './config';
import { DEFAULT_REVEAL_LIST_LABELS, MAX_STACKED_CARDS } from './constants';
import {
    StyledRevealActions,
    StyledRevealBody,
    StyledRevealContent,
    StyledRevealCount,
    StyledRevealHeader,
    StyledRevealItem,
    StyledRevealItemHeader,
    StyledRevealItems,
    StyledRevealItemTitle,
    StyledRevealList,
    StyledRevealMeta,
    StyledRevealNext,
    StyledRevealNextMain,
    StyledRevealNextText,
    StyledRevealPreview,
    StyledRevealStack,
    StyledRevealStackCard,
    StyledRevealTitle,
} from './RevealList.styles';
import { RevealListProps } from './types';

const RevealList = forwardRef<HTMLDivElement, RevealListProps>((props, ref) => {
    const {
        items: itemsProp,
        title,
        revealedCount: revealedCountProp,
        defaultRevealedCount = 0,
        onReveal,
        icon = 'eye-on',
        lockedIcon = 'lock',
        revealIcon,
        color = 'brand',
        showCount = true,
        showStack = true,
        loading = false,
        isDisabled = false,
        labels: labelsProp,
        renderFooter,
        iconPosition = 'left',
        iconAlign = 'center',
        ...rest
    } = props;
    const slot = useRevealListSlot();

    const labels = { ...DEFAULT_REVEAL_LIST_LABELS, ...labelsProp };
    const id = useId();
    const lastItemRef = useRef<HTMLLIElement>(null);
    const confirmRef = useRef<HTMLDivElement>(null);
    const revealButtonRef = useRef<HTMLButtonElement>(null);
    const shouldFocusItem = useRef(false);
    const shouldFocusButton = useRef(false);
    const [isConfirming, setIsConfirming] = useState(false);
    const [newestIndex, setNewestIndex] = useState(-1);
    const [count, setCount] = useControllableState(
        revealedCountProp,
        defaultRevealedCount,
        onReveal
    );

    const items = itemsProp ?? [];
    const revealedCount = Math.min(Math.max(count, 0), items.length);
    const nextItem = items[revealedCount];
    const isBlocked = isDisabled || Boolean(nextItem?.isDisabled);
    const stackDepth = showStack
        ? Math.min(items.length - revealedCount - 1, MAX_STACKED_CARDS)
        : 0;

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
        setNewestIndex(revealedCount);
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

    const getTitle = (index: number) =>
        items[index].title ?? labels.getItemTitle(index);

    const revealButtonText = nextItem?.revealButtonText ?? labels.reveal;

    return (
        <StyledRevealList {...slot('root')} {...rest} ref={ref}>
            {(title || showCount) && (
                <StyledRevealHeader {...slot('header')}>
                    {title && (
                        <StyledRevealTitle {...slot('title')}>
                            {title}
                        </StyledRevealTitle>
                    )}
                    {showCount && (
                        <StyledRevealCount {...slot('count')}>
                            {labels.getCount(revealedCount, items.length)}
                        </StyledRevealCount>
                    )}
                </StyledRevealHeader>
            )}
            {revealedCount > 0 && (
                <StyledRevealItems {...slot('items')}>
                    {items.slice(0, revealedCount).map((item, index) => (
                        <StyledRevealItem
                            {...slot('item')}
                            key={item.id ?? index}
                            ref={
                                index === revealedCount - 1 ? lastItemRef : null
                            }
                            tabIndex={-1}
                            $iconPosition={iconPosition}
                            $iconAlign={iconAlign}
                        >
                            <IconTile
                                icon={
                                    item.icon === undefined ? icon : item.icon
                                }
                                color={item.color ?? color}
                                size="small"
                            />
                            <StyledRevealBody {...slot('body')}>
                                <StyledRevealItemHeader
                                    {...slot('itemHeader')}
                                    $iconPosition={iconPosition}
                                    $iconAlign={iconAlign}
                                >
                                    <StyledRevealItemTitle
                                        {...slot('itemTitle')}
                                    >
                                        {getTitle(index)}
                                    </StyledRevealItemTitle>
                                    {item.meta && (
                                        <StyledRevealMeta {...slot('meta')}>
                                            {item.meta}
                                        </StyledRevealMeta>
                                    )}
                                </StyledRevealItemHeader>
                                <StyledRevealContent
                                    {...slot('content')}
                                    $isNew={index === newestIndex}
                                >
                                    {item.content}
                                </StyledRevealContent>
                            </StyledRevealBody>
                        </StyledRevealItem>
                    ))}
                </StyledRevealItems>
            )}
            {nextItem && (
                <StyledRevealStack {...slot('stack')} $depth={stackDepth}>
                    <StyledRevealNext
                        {...slot('next')}
                        ref={confirmRef}
                        role="group"
                        tabIndex={-1}
                        aria-labelledby={
                            isConfirming ? `${id}-message` : `${id}-title`
                        }
                        $color={nextItem.color ?? color}
                        $isConfirming={isConfirming}
                    >
                        <StyledRevealNextMain
                            {...slot('nextMain')}
                            $iconPosition={iconPosition}
                            $iconAlign={iconAlign}
                        >
                            <IconTile
                                icon={lockedIcon}
                                color={
                                    isConfirming
                                        ? nextItem.color ?? color
                                        : 'neutral'
                                }
                                size="small"
                            />
                            <StyledRevealNextText {...slot('nextText')}>
                                <StyledRevealItemTitle
                                    {...slot('itemTitle')}
                                    id={`${id}-title`}
                                >
                                    {getTitle(revealedCount)}
                                </StyledRevealItemTitle>
                                {isConfirming ? (
                                    <div id={`${id}-message`}>
                                        {nextItem.confirmMessage}
                                    </div>
                                ) : (
                                    nextItem.preview && (
                                        <StyledRevealPreview
                                            {...slot('preview')}
                                        >
                                            {nextItem.preview}
                                        </StyledRevealPreview>
                                    )
                                )}
                            </StyledRevealNextText>
                        </StyledRevealNextMain>
                        {isConfirming ? (
                            <StyledRevealActions {...slot('actions')}>
                                <Button
                                    variant="tertiary"
                                    color="neutral"
                                    size="small"
                                    onClick={cancel}
                                >
                                    {labels.cancel}
                                </Button>
                                <Button
                                    size="small"
                                    disabled={isBlocked}
                                    loading={loading}
                                    onClick={reveal}
                                >
                                    {nextItem.confirmText ?? revealButtonText}
                                </Button>
                            </StyledRevealActions>
                        ) : (
                            <StyledRevealActions {...slot('actions')}>
                                {nextItem.meta && (
                                    <StyledRevealMeta {...slot('meta')}>
                                        {nextItem.meta}
                                    </StyledRevealMeta>
                                )}
                                <Button
                                    ref={revealButtonRef}
                                    variant="secondary"
                                    color="neutral"
                                    size="small"
                                    icon={revealIcon}
                                    iconSize="16"
                                    disabled={isBlocked}
                                    loading={loading}
                                    onClick={handleReveal}
                                >
                                    {revealButtonText}
                                </Button>
                            </StyledRevealActions>
                        )}
                    </StyledRevealNext>
                    {Array.from({ length: stackDepth }, (_, index) => (
                        <StyledRevealStackCard
                            {...slot('stackCard')}
                            key={index}
                            aria-hidden="true"
                            $level={index + 1}
                        />
                    ))}
                </StyledRevealStack>
            )}
            {renderFooter?.(revealedCount, items.length)}
        </StyledRevealList>
    );
});

RevealList.displayName = 'NSRevealList';

export default configureRevealList(RevealList);
