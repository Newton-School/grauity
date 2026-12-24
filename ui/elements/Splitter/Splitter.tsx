import React, {
    Children,
    forwardRef,
    Fragment,
    isValidElement,
    useEffect,
    useId,
    useRef,
    useState,
} from 'react';

import { useControllableState, useMergedRefs } from '../../../hooks';
import DragCursor from '../SortableList/DragCursor.styles';
import usePointerDrag from '../SortableList/usePointerDrag';
import { configureSplitter, useSplitterSlot } from './config';
import {
    DEFAULT_GAPS,
    getDefaultLabels,
    HAS_LINE,
    LARGE_STEP_FACTOR,
    RESIZE_CURSORS,
    STEP_ICONS,
} from './constants';
import { StyledSplitter } from './Splitter.styles';
import SplitterHandle from './SplitterHandle';
import SplitterPanel from './SplitterPanel';
import { SplitterPanelProvider } from './SplitterPanelContext';
import { SplitterPanelProps, SplitterProps } from './types';
import {
    getInitialSizes,
    getLimits,
    hasSameSizes,
    isPanelCollapsed,
    resizePanels,
} from './utils';

const SplitterRoot = forwardRef<HTMLDivElement, SplitterProps>((props, ref) => {
    const {
        orientation = 'horizontal',
        variant = 'plain',
        sizes: sizesProp,
        defaultSizes,
        onSizesChange,
        onSizesCommit,
        handle,
        renderHandle,
        showHandleGrip = true,
        handleGripIcon,
        showStepButtons = true,
        stepBackIcon = STEP_ICONS[orientation].back,
        stepForwardIcon = STEP_ICONS[orientation].forward,
        keyboardStep = 5,
        hitAreaSize = 24,
        gap = DEFAULT_GAPS[variant],
        isDisabled = false,
        labels: labelsProp,
        children,
        ...rest
    } = props;
    const slot = useSplitterSlot();

    const id = useId();
    const rootRef = useRef<HTMLDivElement>(null);
    const mergedRef = useMergedRefs(rootRef, ref);
    const { isDragging, start } = usePointerDrag();
    const [activeHandle, setActiveHandle] = useState<number | null>(null);
    const [stepsHandle, setStepsHandle] = useState<number | null>(null);
    const expandedSizes = useRef<Record<number, number>>({});
    const isHorizontal = orientation === 'horizontal';
    const labels = { ...getDefaultLabels(orientation), ...labelsProp };

    const panels = Children.toArray(children).filter(
        isValidElement
    ) as React.ReactElement<SplitterPanelProps>[];
    const limits = panels.map((panel) => getLimits(panel.props));
    const initialSizes = getInitialSizes(
        panels.map(({ props: panelProps }, index) => ({
            defaultSize: defaultSizes?.[index] ?? panelProps.defaultSize,
        }))
    );
    const [storedSizes, setSizes] = useControllableState<number[] | null>(
        sizesProp,
        null,
        onSizesChange
    );
    const sizes =
        storedSizes?.length === panels.length ? storedSizes : initialSizes;
    const isCollapsed = (index: number) =>
        isPanelCollapsed(sizes[index], limits[index]);

    const latest = useRef({ sizes, setSizes, onSizesCommit });
    latest.current = { sizes, setSizes, onSizesCommit };

    const update = (next: number[], from = latest.current.sizes) => {
        if (hasSameSizes(next, latest.current.sizes)) {
            return;
        }
        next.forEach((size, index) => {
            if (
                isPanelCollapsed(size, limits[index]) &&
                !isPanelCollapsed(from[index], limits[index])
            ) {
                expandedSizes.current[index] = from[index];
            }
        });
        latest.current.sizes = next;
        latest.current.setSizes(next);
    };

    const commit = (next: number[]) => {
        if (!hasSameSizes(next, latest.current.sizes)) {
            update(next);
            onSizesCommit?.(next);
        }
    };

    const moveBy = (index: number, delta: number, canSnap = false) =>
        commit(resizePanels(sizes, limits, index, delta, canSnap));

    const step = (index: number, direction: number, amount = keyboardStep) => {
        const growing = direction > 0 ? index : index + 1;
        const jump = isCollapsed(growing)
            ? limits[growing].min - sizes[growing]
            : 0;
        moveBy(index, direction * Math.max(amount, jump), jump > 0);
    };

    const getCollapsibleIndex = (index: number) =>
        [index, index + 1].find((panel) => limits[panel].collapsed !== null);

    const setPanelSize = (index: number, panel: number, size: number) =>
        moveBy(index, (size - sizes[panel]) * (panel === index ? 1 : -1), true);

    const toggleCollapse = (index: number) => {
        const panel = getCollapsibleIndex(index);
        if (panel === undefined) {
            return;
        }
        const { collapsed, min } = limits[panel];
        const expandedSize =
            expandedSizes.current[panel] ?? Math.max(initialSizes[panel], min);
        setPanelSize(
            index,
            panel,
            isCollapsed(panel) ? expandedSize : collapsed
        );
    };

    const reset = (index: number) =>
        setPanelSize(index, index, initialSizes[index]);

    const getMaxValue = (index: number) =>
        resizePanels(sizes, limits, index, 100, false)[index];

    const handleKeyDown = (event: React.KeyboardEvent, index: number) => {
        const amount = keyboardStep * (event.shiftKey ? LARGE_STEP_FACTOR : 1);
        const actions: Record<string, () => void> = {
            [isHorizontal ? 'ArrowLeft' : 'ArrowUp']: () =>
                step(index, -1, amount),
            [isHorizontal ? 'ArrowRight' : 'ArrowDown']: () =>
                step(index, 1, amount),
            Home: () => moveBy(index, limits[index].min - sizes[index]),
            End: () => moveBy(index, getMaxValue(index) - sizes[index]),
            Enter: () => toggleCollapse(index),
        };
        if (actions[event.key]) {
            event.preventDefault();
            actions[event.key]();
        }
    };

    const handlePointerDown = (
        event: React.PointerEvent<HTMLElement>,
        index: number
    ) => {
        const startSizes = sizes;
        let nextSizes = sizes;
        const { offsetWidth, offsetHeight } = event.currentTarget;
        const { clientWidth, clientHeight } = rootRef.current;
        const handleCount = panels.length - 1;
        const length = isHorizontal
            ? clientWidth - offsetWidth * handleCount
            : clientHeight - offsetHeight * handleCount;

        start(event, {
            onStart: () => {
                setActiveHandle(index);
                setStepsHandle(null);
            },
            onMove: ({ x, y }) => {
                const delta = ((isHorizontal ? x : y) / (length || 1)) * 100;
                nextSizes = resizePanels(startSizes, limits, index, delta);
                update(nextSizes, startSizes);
            },
            onEnd: (isCancelled) => {
                setActiveHandle(null);
                if (isCancelled) {
                    update(startSizes);
                } else if (!hasSameSizes(startSizes, nextSizes)) {
                    latest.current.onSizesCommit?.(nextSizes);
                }
            },
        });
    };

    const collapsedPanels = panels.map((_panel, index) => isCollapsed(index));
    const previousCollapsed = useRef(collapsedPanels);

    useEffect(() => {
        panels.forEach((panel, index) => {
            const wasCollapsed = previousCollapsed.current[index] ?? false;
            if (wasCollapsed !== collapsedPanels[index]) {
                panel.props.onCollapsedChange?.(collapsedPanels[index]);
            }
        });
        previousCollapsed.current = collapsedPanels;
    }, [collapsedPanels.join()]);

    const getPanelId = (index: number) =>
        panels[index].props.id ?? `${id}-panel-${index}`;

    const renderSeparator = (index: number) => {
        const minValue = resizePanels(sizes, limits, index, -100)[index];
        const maxValue = getMaxValue(index);
        const cursors = RESIZE_CURSORS[orientation];
        const isActive = isDragging && activeHandle === index;
        const collapsiblePanel = getCollapsibleIndex(index);
        let cursor = cursors.both;
        if (sizes[index] <= minValue) {
            cursor = cursors.forward;
        } else if (sizes[index] >= maxValue) {
            cursor = cursors.back;
        }

        return (
            <>
                {isActive && <DragCursor $cursor={cursor} />}
                <SplitterHandle
                    index={index}
                    orientation={orientation}
                    gap={`var(--spacing-${gap}, ${gap})`}
                    hasLine={
                        HAS_LINE[variant] &&
                        sizes[index] > 0 &&
                        sizes[index + 1] > 0
                    }
                    hitAreaSize={hitAreaSize}
                    cursor={cursor}
                    isDragging={isActive}
                    isDisabled={isDisabled}
                    controls={getPanelId(index)}
                    value={sizes[index]}
                    minValue={minValue}
                    maxValue={maxValue}
                    labels={labels}
                    content={
                        renderHandle?.({
                            index,
                            orientation,
                            isDragging: isActive,
                            isDisabled,
                            canCollapse: collapsiblePanel !== undefined,
                            isCollapsed:
                                collapsiblePanel !== undefined &&
                                collapsedPanels[collapsiblePanel],
                            toggleCollapse: () => toggleCollapse(index),
                            reset: () => reset(index),
                        }) ?? handle
                    }
                    hasGrip={showHandleGrip}
                    gripIcon={handleGripIcon}
                    hasSteps={
                        showStepButtons && !isDisabled && stepsHandle === index
                    }
                    stepBackIcon={stepBackIcon}
                    stepForwardIcon={stepForwardIcon}
                    onStep={(direction) => step(index, direction)}
                    onOpenSteps={() => setStepsHandle(index)}
                    onCloseSteps={() => setStepsHandle(null)}
                    onReset={() => {
                        setStepsHandle(null);
                        reset(index);
                    }}
                    onKeyDown={(event) => handleKeyDown(event, index)}
                    onPointerDown={(event) => handlePointerDown(event, index)}
                />
            </>
        );
    };

    return (
        <StyledSplitter
            {...slot('root')}
            {...rest}
            ref={mergedRef}
            $orientation={orientation}
            $variant={variant}
        >
            {panels.map((panel, index) => (
                <Fragment key={panel.key}>
                    {index > 0 && renderSeparator(index - 1)}
                    <SplitterPanelProvider
                        id={getPanelId(index)}
                        size={sizes[index]}
                        isCollapsed={collapsedPanels[index]}
                        variant={variant}
                    >
                        {panel}
                    </SplitterPanelProvider>
                </Fragment>
            ))}
        </StyledSplitter>
    );
});

SplitterRoot.displayName = 'NSSplitter';

const Splitter = Object.assign(configureSplitter(SplitterRoot), {
    Panel: SplitterPanel,
});

export default Splitter;
