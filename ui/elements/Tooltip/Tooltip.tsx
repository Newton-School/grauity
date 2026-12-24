import {
    arrow,
    autoUpdate,
    computePosition,
    flip,
    hide,
    offset,
    shift,
    size,
} from '@floating-ui/dom';
import React, {
    cloneElement,
    useCallback,
    useEffect,
    useId,
    useRef,
    useState,
} from 'react';
import ReactDOM from 'react-dom';

import { useEscapeKey, useMergedRefs } from '../../../hooks';
import { withDefaultProps } from '../../config';
import ThemeScope from '../ThemeScope';
import { StyledTooltipArrow, StyledTooltipWrapper } from './Tooltip.styles';
import { TooltipProps } from './types';
import { getElementRef, isFocusVisible } from './utils';

const Tooltip = (props: TooltipProps) => {
    const {
        placement = 'top',
        fixedPositioning = false,
        content,
        className = '',
        config,
        hidden = false,
        hideArrow = false,
        recomputedTrigger,
        defaultOpen = false,
        isOpen = null,
        color = 'var(--text-emphasis-invert-primary-default, #ffffff)',
        backgroundColor = 'var(--bg-subtle-invert-primary-default, #0b0c0e)',
        children,
        delay = 0,
        isPortaled = false,
    } = props;
    const isControlled = isOpen !== null;
    const tooltipId = useId();
    const delayTimer = useRef<ReturnType<typeof setTimeout>>();
    const [referenceNode, setReferenceNode] = useState<HTMLElement | null>(
        null
    );
    const [showTooltip, setShowTooltip] = useState(isOpen || defaultOpen);
    const floatingEl = useRef<HTMLDivElement>(null);
    const referenceEl = useRef<HTMLElement>(null);
    const arrowEl = useRef<HTMLDivElement>(null);

    const showTooltipHandler = useCallback(() => {
        clearTimeout(delayTimer.current);
        if (delay > 0) {
            delayTimer.current = setTimeout(() => setShowTooltip(true), delay);
        } else {
            setShowTooltip(true);
        }
    }, [delay]);

    const hideTooltipHandler = useCallback(() => {
        clearTimeout(delayTimer.current);
        setShowTooltip(false);
    }, []);

    useEscapeKey(
        !isControlled && !!showTooltip && !hidden && !!content,
        hideTooltipHandler
    );

    useEffect(() => () => clearTimeout(delayTimer.current), []);

    useEffect(() => {
        setShowTooltip(isOpen || defaultOpen);
    }, [isOpen, defaultOpen]);

    useEffect(() => {
        const onClickOutSide = (e: Event) => {
            if (
                floatingEl.current &&
                !floatingEl.current.contains(e.target as Node) &&
                referenceEl.current &&
                !referenceEl.current.contains(e.target as Node) &&
                isOpen === null
            ) {
                setShowTooltip(false);
            }
        };
        document.addEventListener('click', onClickOutSide);
        return () => {
            document.removeEventListener('click', onClickOutSide);
        };
    }, [isOpen]);

    useEffect(() => {
        let cleanup: () => void;
        if (showTooltip && floatingEl.current && referenceEl.current) {
            cleanup = autoUpdate(
                referenceEl.current,
                floatingEl.current,
                () => {
                    if (!referenceEl?.current) {
                        return;
                    }
                    computePosition(referenceEl.current, floatingEl.current, {
                        placement,
                        strategy: fixedPositioning ? 'fixed' : 'absolute',
                        middleware: [
                            offset(8),
                            flip(),
                            shift({ padding: 2 }),
                            !hideArrow &&
                                arrow({ element: arrowEl.current, padding: 4 }),
                            size({
                                apply({
                                    availableWidth,
                                    availableHeight,
                                    elements,
                                }: {
                                    availableWidth: number;
                                    availableHeight: number;
                                    elements: { floating: HTMLElement };
                                }) {
                                    Object.assign(elements.floating.style, {
                                        maxWidth: `${
                                            config?.tooltip?.maxWidth ||
                                            availableWidth
                                        }px`,
                                        maxHeight: `${availableHeight}px`,
                                    });
                                },
                            }),
                            hidden && hide(),
                        ],
                    })
                        .then(
                            ({
                                x,
                                y,
                                middlewareData,
                                placement: _placement,
                            }) => {
                                if (floatingEl.current) {
                                    Object.assign(floatingEl.current.style, {
                                        left: `${x}px`,
                                        top: `${y}px`,
                                        position: fixedPositioning
                                            ? 'fixed'
                                            : 'absolute',
                                    });
                                }

                                if (!hideArrow) {
                                    const { x: arrowX, y: arrowY } =
                                        middlewareData.arrow;
                                    const staticSide = {
                                        top: 'bottom',
                                        right: 'left',
                                        bottom: 'top',
                                        left: 'right',
                                    }[_placement.split('-')[0]];
                                    if (arrowEl?.current?.style) {
                                        Object.assign(arrowEl.current.style, {
                                            left:
                                                arrowX != null
                                                    ? `${arrowX}px`
                                                    : '',
                                            top:
                                                arrowY != null
                                                    ? `${arrowY}px`
                                                    : '',
                                            right: '',
                                            bottom: '',
                                            [staticSide]: '-4px',
                                        });
                                    }
                                }
                            }
                        )
                        .catch(() => {
                            // eslint-disable-next-line no-console
                            console.log('error in computePosition');
                        });
                }
            );
        }
        return () => {
            if (typeof cleanup === 'function') {
                cleanup();
            }
        };
    }, [
        showTooltip,
        fixedPositioning,
        recomputedTrigger,
        content,
        placement,
        hideArrow,
        isPortaled,
    ]);

    useEffect(() => {
        if (!referenceNode || isControlled) {
            return undefined;
        }
        const handleFocusIn = (event: FocusEvent) => {
            if (isFocusVisible(event.target as Element)) {
                showTooltipHandler();
            }
        };
        referenceNode.addEventListener('mouseenter', showTooltipHandler);
        referenceNode.addEventListener('mouseleave', hideTooltipHandler);
        referenceNode.addEventListener('focusin', handleFocusIn);
        referenceNode.addEventListener('focusout', hideTooltipHandler);
        return () => {
            referenceNode.removeEventListener('mouseenter', showTooltipHandler);
            referenceNode.removeEventListener('mouseleave', hideTooltipHandler);
            referenceNode.removeEventListener('focusin', handleFocusIn);
            referenceNode.removeEventListener('focusout', hideTooltipHandler);
        };
    }, [referenceNode, isControlled, showTooltipHandler, hideTooltipHandler]);

    const isVisible = !!showTooltip && !!content && !hidden;
    const child = React.isValidElement(children)
        ? (children as React.ReactElement<any>)
        : null;
    const mergedRef = useMergedRefs<HTMLElement>(
        referenceEl,
        setReferenceNode,
        getElementRef(child)
    );

    const renderTrigger = () => {
        if (!child) {
            return children;
        }
        const describedBy = [
            child.props['aria-describedby'],
            isVisible && tooltipId,
        ].filter(Boolean);
        return cloneElement(child, {
            ref: mergedRef,
            style: { position: 'relative', ...child.props.style },
            'aria-describedby': describedBy.join(' ') || undefined,
        });
    };

    const tooltip = isVisible && (
        <StyledTooltipWrapper
            ref={floatingEl}
            id={tooltipId}
            role="tooltip"
            $padding={config?.tooltip?.padding}
            $backgroundColor={backgroundColor}
            $color={color}
            className={className}
        >
            {content}
            {!hideArrow && (
                <StyledTooltipArrow
                    ref={arrowEl}
                    data-testid="testid-tooltip-arrow"
                    $backgroundColor={backgroundColor}
                />
            )}
        </StyledTooltipWrapper>
    );

    const renderTooltip = () => {
        if (!isPortaled || !tooltip) {
            return tooltip;
        }
        if (typeof document === 'undefined') {
            return null;
        }
        return ReactDOM.createPortal(
            <ThemeScope>{tooltip}</ThemeScope>,
            document.body
        );
    };

    return (
        <>
            {renderTrigger()}
            {renderTooltip()}
        </>
    );
};

export default withDefaultProps('Tooltip', Tooltip);
