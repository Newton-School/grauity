import React, {
    forwardRef,
    useEffect,
    useId,
    useLayoutEffect,
    useRef,
    useState,
} from 'react';

import {
    useControllableState,
    useEscapeKey,
    useMergedRefs,
    useReturnFocus,
    useScrollFocus,
} from '../../../hooks';
import { isMotionReduced, MOTION_TRANSITIONS } from '../../foundations';
import { IconSlot, IconValue } from '../Icon';
import Menu from '../Menu';
import DragCursor from '../SortableList/DragCursor.styles';
import usePointerDrag from '../SortableList/usePointerDrag';
import { isInteractiveTarget } from '../SortableList/utils';
import VisuallyHidden from '../VisuallyHidden';
import { useFloatingPanelSlot } from './config';
import {
    DEFAULT_LABELS,
    DEFAULT_MIN_SIZE,
    DEFAULT_SIZE,
    EDGES,
    HEADER_HEIGHT,
    LARGE_STEP_FACTOR,
    PLACEMENTS,
    RESIZE_CURSORS,
    SIZE_STEP,
} from './constants';
import CornerArc from './CornerArc';
import {
    StyledFloatingPanel,
    StyledFloatingPanelBody,
    StyledFloatingPanelButton,
    StyledFloatingPanelControls,
    StyledFloatingPanelCorner,
    StyledFloatingPanelEdge,
    StyledFloatingPanelGrip,
    StyledFloatingPanelHeader,
    StyledFloatingPanelSurface,
    StyledFloatingPanelTitle,
} from './FloatingPanel.styles';
import {
    FloatingPanelPosition,
    FloatingPanelRect,
    FloatingPanelSize,
    FloatingPanelWindowProps,
    ResizeDirection,
} from './types';
import usePanelOrder from './usePanelOrder';
import {
    addSample,
    fitPosition,
    fitSize,
    getArrowOffset,
    getBounds,
    getPlacementPosition,
    getRestingPosition,
    getVelocity,
    isSameSize,
    PanelArea,
    resizeRect,
} from './utils';

const GLIDE_DURATION = 600;
const GLIDE_TRANSITION = `translate ${GLIDE_DURATION}ms var(--motion-spring-standard, ease-out)`;

const HIDDEN = { opacity: 0, scale: 0.96 };

const MOTION_PROPS = {
    initial: HIDDEN,
    animate: {
        opacity: 1,
        scale: 1,
        transition: MOTION_TRANSITIONS.modalEnter,
    },
    exit: {
        ...HIDDEN,
        pointerEvents: 'none' as const,
        transition: MOTION_TRANSITIONS.popoverExit,
    },
};

const FloatingPanelWindow = forwardRef<
    HTMLDivElement,
    FloatingPanelWindowProps
>((props, ref) => {
    const {
        onClose,
        title,
        icon,
        actions,
        position: positionProp,
        defaultPosition = 'center',
        onPositionChange,
        size: sizeProp,
        defaultSize = DEFAULT_SIZE,
        onSizeChange,
        minSize,
        maxSize,
        isDraggable = true,
        shouldUseMomentum = true,
        snapTo = 'none',
        isResizable = true,
        isMinimized: isMinimizedProp,
        defaultMinimized = false,
        onMinimizedChange,
        showMinimizeButton = true,
        showCloseButton = !!onClose,
        closeOnEscape = true,
        shouldFocusOnOpen = true,
        boundaryPadding = 12,
        contentPadding = '16px',
        keyboardStep = 16,
        moveIcon = 'grip-vertical',
        resizeIcon = <CornerArc />,
        minimizeIcon = 'remove',
        restoreIcon = 'expand',
        closeIcon = 'close',
        labels: labelsProp,
        ariaLabel,
        isFixed,
        style,
        children,
        onFocus,
        onBlur,
        onKeyDownCapture,
        onPointerDownCapture,
        ...rest
    } = props;
    const slot = useFloatingPanelSlot();

    const id = useId();
    const windowRef = useRef<HTMLDivElement>(null);
    const gripRef = useRef<HTMLButtonElement>(null);
    const cornerRef = useRef<HTMLButtonElement>(null);
    const mergedRef = useMergedRefs(windowRef, ref);
    const bodyRef = useScrollFocus();
    const labels = { ...DEFAULT_LABELS, ...labelsProp };
    const { level, isFront, bringToFront } = usePanelOrder(id);
    const { isDragging, start } = usePointerDrag();

    const [bounds, setBounds] = useState<FloatingPanelSize | null>(null);
    const [cursor, setCursor] = useState('grabbing');
    const [isGliding, setIsGliding] = useState(false);
    const [hasFocus, setHasFocus] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const [message, setMessage] = useState('');
    const [position, setPosition] = useControllableState<
        FloatingPanelPosition | undefined
    >(positionProp, undefined, onPositionChange);
    const [size, setSize] = useControllableState(
        sizeProp,
        defaultSize,
        onSizeChange
    );
    const [isMinimized, setIsMinimized] = useControllableState(
        isMinimizedProp,
        defaultMinimized,
        onMinimizedChange
    );

    const area: PanelArea = {
        bounds: bounds ?? { width: 0, height: 0 },
        padding: boundaryPadding,
        min: { ...DEFAULT_MIN_SIZE, ...minSize },
        max: { width: Infinity, height: Infinity, ...maxSize },
    };
    const fittedSize = fitSize(size, area);
    const visibleSize = isMinimized
        ? { width: fittedSize.width, height: HEADER_HEIGHT }
        : fittedSize;
    const wantedPosition = position ?? defaultPosition;
    const rect: FloatingPanelRect = {
        ...visibleSize,
        ...(typeof wantedPosition === 'string'
            ? getPlacementPosition(wantedPosition, visibleSize, area)
            : fitPosition(wantedPosition, visibleSize, area)),
    };

    const latest = useRef({ position, setPosition, setSize });
    latest.current = { position, setPosition, setSize };

    const moveTo = (next: FloatingPanelPosition) => {
        const fitted = fitPosition(next, visibleSize, area);
        latest.current.setPosition(fitted);
        return fitted;
    };

    const changeRect = (next: FloatingPanelRect) => {
        latest.current.setSize({ width: next.width, height: next.height });
        const { position: current } = latest.current;
        if (next.x !== current?.x || next.y !== current?.y) {
            latest.current.setPosition({ x: next.x, y: next.y });
        }
    };

    const announceSize = (next: FloatingPanelSize) =>
        setMessage(labels.resized(next));

    const resizeTo = (next: FloatingPanelSize) => {
        const fitted = fitSize(next, area);
        latest.current.setSize(fitted);
        announceSize(fitted);
    };

    const resizeBy = (offset: FloatingPanelPosition) => {
        const next = resizeRect(rect, 'bottom-right', offset, area);
        changeRect(next);
        announceSize(next);
    };

    const startMove = (event: React.PointerEvent<HTMLElement>) => {
        const samples = [{ x: 0, y: 0, time: event.timeStamp }];
        start(event, {
            onStart: () => {
                setIsGliding(false);
                setCursor('grabbing');
            },
            onMove: ({ x, y }, { timeStamp }) => {
                addSample(samples, { x, y, time: timeStamp });
                moveTo({ x: rect.x + x, y: rect.y + y });
            },
            onEnd: (isCancelled) => {
                if (isCancelled) {
                    moveTo(rect);
                    return;
                }
                const isStill = isMotionReduced(windowRef.current);
                const { x, y } = samples[samples.length - 1];
                const velocity =
                    shouldUseMomentum && !isStill
                        ? getVelocity(samples)
                        : { x: 0, y: 0 };
                if (snapTo === 'none' && !velocity.x && !velocity.y) {
                    return;
                }
                setIsGliding(!isStill);
                moveTo(
                    getRestingPosition(
                        { x: rect.x + x, y: rect.y + y },
                        velocity,
                        visibleSize,
                        area,
                        snapTo
                    )
                );
            },
        });
    };

    const startResize = (
        event: React.PointerEvent<HTMLElement>,
        direction: ResizeDirection
    ) =>
        start(event, {
            onStart: () => setCursor(RESIZE_CURSORS[direction]),
            onMove: (offset) =>
                changeRect(resizeRect(rect, direction, offset, area)),
            onEnd: (isCancelled) => {
                if (isCancelled) {
                    changeRect(rect);
                }
            },
        });

    const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
        onKeyDownCapture?.(event);
        const offset = getArrowOffset(
            event.key,
            keyboardStep * (event.shiftKey ? LARGE_STEP_FACTOR : 1)
        );
        const isOnGrip = event.target === gripRef.current;
        const isOnCorner = event.target === cornerRef.current;
        if (!offset || (!isOnGrip && !isOnCorner)) {
            return;
        }
        event.preventDefault();
        event.stopPropagation();
        if (isOnGrip) {
            const next = moveTo({ x: rect.x + offset.x, y: rect.y + offset.y });
            setMessage(labels.moved(next));
        } else {
            resizeBy(offset);
        }
    };

    useLayoutEffect(() => {
        const boundary = isFixed ? null : windowRef.current.offsetParent;
        const measure = () => {
            const next = getBounds(boundary);
            setBounds((current) =>
                isSameSize(current, next) ? current : next
            );
        };
        measure();
        window.addEventListener('resize', measure);
        const observer =
            boundary && typeof ResizeObserver !== 'undefined'
                ? new ResizeObserver(measure)
                : null;
        observer?.observe(boundary);
        return () => {
            window.removeEventListener('resize', measure);
            observer?.disconnect();
        };
    }, [isFixed]);

    useEffect(() => {
        if (!isGliding) {
            return undefined;
        }
        const timer = setTimeout(() => setIsGliding(false), GLIDE_DURATION);
        return () => clearTimeout(timer);
    }, [isGliding]);

    useReturnFocus(windowRef, shouldFocusOnOpen);
    useEscapeKey(hasFocus && closeOnEscape && !!onClose, onClose);

    useEffect(() => {
        const hasFocusInside = windowRef.current.contains(
            document.activeElement
        );
        if (shouldFocusOnOpen && !hasFocusInside) {
            windowRef.current.focus({ preventScroll: true });
        }
    }, []);

    const renderButton = (
        label: string,
        buttonIcon: IconValue,
        onClick: () => void
    ) => (
        <StyledFloatingPanelButton
            {...slot('button')}
            type="button"
            aria-label={label}
            onClick={onClick}
        >
            <IconSlot icon={buttonIcon} size="20" color="currentColor" />
        </StyledFloatingPanelButton>
    );

    return (
        <StyledFloatingPanel
            {...slot('root')}
            role="dialog"
            aria-modal="false"
            aria-label={ariaLabel}
            aria-labelledby={title && !ariaLabel ? `${id}-title` : undefined}
            tabIndex={-1}
            data-minimized={isMinimized || undefined}
            data-front={isFront || undefined}
            {...(rest as object)}
            {...MOTION_PROPS}
            ref={mergedRef}
            style={{
                width: rect.width,
                height: rect.height,
                translate: `${rect.x}px ${rect.y}px`,
                transition: isGliding ? GLIDE_TRANSITION : undefined,
                ...style,
            }}
            onFocus={(event: React.FocusEvent<HTMLDivElement>) => {
                onFocus?.(event);
                setHasFocus(true);
                bringToFront();
            }}
            onBlur={(event: React.FocusEvent<HTMLDivElement>) => {
                onBlur?.(event);
                if (!windowRef.current?.contains(event.relatedTarget)) {
                    setHasFocus(false);
                }
            }}
            onPointerDownCapture={(
                event: React.PointerEvent<HTMLDivElement>
            ) => {
                onPointerDownCapture?.(event);
                bringToFront();
            }}
            onKeyDownCapture={handleKeyDown}
            $isFixed={isFixed}
            $level={level}
            $isFront={isFront}
            $isMoving={isDragging && cursor === 'grabbing'}
        >
            {isDragging && <DragCursor $cursor={cursor} />}
            <StyledFloatingPanelSurface
                {...slot('surface')}
                $isMinimized={isMinimized}
            >
                <StyledFloatingPanelHeader
                    {...slot('header')}
                    $isDraggable={isDraggable}
                    $isFront={isFront}
                    $hasLine={isScrolled && !isMinimized}
                    $isMinimized={isMinimized}
                    onPointerDown={(event) => {
                        if (
                            isDraggable &&
                            !isInteractiveTarget(
                                event.target,
                                event.currentTarget
                            )
                        ) {
                            startMove(event);
                        }
                    }}
                    onDoubleClick={(event) => {
                        if (
                            showMinimizeButton &&
                            !isInteractiveTarget(
                                event.target,
                                event.currentTarget
                            )
                        ) {
                            setIsMinimized(!isMinimized);
                        }
                    }}
                >
                    {isDraggable && (
                        <Menu
                            trigger={
                                <StyledFloatingPanelGrip
                                    {...slot('grip')}
                                    ref={gripRef}
                                    type="button"
                                    aria-label={labels.move}
                                    aria-describedby={`${id}-move-help`}
                                    onPointerDown={startMove}
                                >
                                    <IconSlot
                                        icon={moveIcon}
                                        size="20"
                                        color="currentColor"
                                    />
                                </StyledFloatingPanelGrip>
                            }
                            items={[
                                {
                                    type: 'group',
                                    label: labels.moveMenu,
                                    items: PLACEMENTS.map(
                                        ({ placement, icon: itemIcon }) => ({
                                            label: labels.placements[placement],
                                            icon: itemIcon,
                                            onSelect: () =>
                                                setMessage(
                                                    labels.moved(
                                                        moveTo(
                                                            getPlacementPosition(
                                                                placement,
                                                                visibleSize,
                                                                area
                                                            )
                                                        )
                                                    )
                                                ),
                                        })
                                    ),
                                },
                            ]}
                        />
                    )}
                    <IconSlot icon={icon} size="20" color="currentColor" />
                    <StyledFloatingPanelTitle
                        {...slot('title')}
                        id={`${id}-title`}
                    >
                        {title}
                    </StyledFloatingPanelTitle>
                    <StyledFloatingPanelControls {...slot('controls')}>
                        {actions}
                        {showMinimizeButton &&
                            renderButton(
                                isMinimized ? labels.restore : labels.minimize,
                                isMinimized ? restoreIcon : minimizeIcon,
                                () => setIsMinimized(!isMinimized)
                            )}
                        {showCloseButton &&
                            renderButton(labels.close, closeIcon, () =>
                                onClose?.()
                            )}
                    </StyledFloatingPanelControls>
                </StyledFloatingPanelHeader>
                <StyledFloatingPanelBody
                    {...slot('body')}
                    ref={bodyRef}
                    $isMinimized={isMinimized}
                    $padding={`var(--spacing-${contentPadding}, ${contentPadding})`}
                    onScroll={(event) =>
                        setIsScrolled(event.currentTarget.scrollTop > 0)
                    }
                >
                    {children}
                </StyledFloatingPanelBody>
            </StyledFloatingPanelSurface>
            {isResizable && !isMinimized && (
                <>
                    {EDGES.map((direction) => (
                        <StyledFloatingPanelEdge
                            {...slot('edge')}
                            key={direction}
                            aria-hidden="true"
                            $direction={direction}
                            onPointerDown={(event) =>
                                startResize(event, direction)
                            }
                        />
                    ))}
                    <Menu
                        placement="top-end"
                        trigger={
                            <StyledFloatingPanelCorner
                                {...slot('corner')}
                                ref={cornerRef}
                                type="button"
                                aria-label={labels.resize}
                                aria-describedby={`${id}-resize-help`}
                                onPointerDown={(event) =>
                                    startResize(event, 'bottom-right')
                                }
                            >
                                <IconSlot
                                    icon={resizeIcon}
                                    size="16"
                                    color="currentColor"
                                />
                            </StyledFloatingPanelCorner>
                        }
                        items={[
                            {
                                type: 'group',
                                label: labels.sizeMenu,
                                items: [
                                    {
                                        label: labels.larger,
                                        icon: 'expand',
                                        onSelect: () =>
                                            resizeTo({
                                                width: rect.width + SIZE_STEP,
                                                height: rect.height + SIZE_STEP,
                                            }),
                                    },
                                    {
                                        label: labels.smaller,
                                        icon: 'contract',
                                        onSelect: () =>
                                            resizeTo({
                                                width: rect.width - SIZE_STEP,
                                                height: rect.height - SIZE_STEP,
                                            }),
                                    },
                                    {
                                        label: labels.defaultSize,
                                        icon: 'refresh',
                                        onSelect: () => resizeTo(defaultSize),
                                    },
                                ],
                            },
                        ]}
                    />
                </>
            )}
            <VisuallyHidden id={`${id}-move-help`} hidden>
                {labels.moveHelp}
            </VisuallyHidden>
            <VisuallyHidden id={`${id}-resize-help`} hidden>
                {labels.resizeHelp}
            </VisuallyHidden>
            <VisuallyHidden role="status">{message}</VisuallyHidden>
        </StyledFloatingPanel>
    );
});

FloatingPanelWindow.displayName = 'FloatingPanelWindow';

export default FloatingPanelWindow;
