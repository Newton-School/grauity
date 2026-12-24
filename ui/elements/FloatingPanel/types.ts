import React from 'react';

import { type SlotProps } from '../../config';
import { IconValue } from '../Icon';
import { SpacingValue } from '../Layout/types';
import { type FloatingPanelSlot } from './config';

export interface FloatingPanelPosition {
    x: number;
    y: number;
}

export interface FloatingPanelSize {
    width: number;
    height: number;
}

export type FloatingPanelRect = FloatingPanelPosition & FloatingPanelSize;

export type FloatingPanelPlacement =
    | 'top-left'
    | 'top-right'
    | 'bottom-left'
    | 'bottom-right'
    | 'center';

export type FloatingPanelBoundary =
    | 'window'
    | 'parent'
    | React.RefObject<HTMLElement>;

export type ResizeDirection =
    | 'top'
    | 'right'
    | 'bottom'
    | 'left'
    | 'top-left'
    | 'top-right'
    | 'bottom-left'
    | 'bottom-right';

export type FloatingPanelSnap = 'none' | 'edges' | 'corners';

export interface FloatingPanelLabels {
    move: string;
    resize: string;
    minimize: string;
    restore: string;
    close: string;
    moveHelp: string;
    resizeHelp: string;
    moveMenu: string;
    placements: Record<FloatingPanelPlacement, string>;
    sizeMenu: string;
    larger: string;
    smaller: string;
    defaultSize: string;
    moved: (position: FloatingPanelPosition) => string;
    resized: (size: FloatingPanelSize) => string;
}

export interface FloatingPanelProps
    extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'>,
        SlotProps<FloatingPanelSlot> {
    isOpen: boolean;
    onClose?: () => void;
    title?: React.ReactNode;
    icon?: IconValue;
    actions?: React.ReactNode;
    position?: FloatingPanelPosition;
    defaultPosition?: FloatingPanelPosition | FloatingPanelPlacement;
    onPositionChange?: (position: FloatingPanelPosition) => void;
    size?: FloatingPanelSize;
    defaultSize?: FloatingPanelSize;
    onSizeChange?: (size: FloatingPanelSize) => void;
    minSize?: Partial<FloatingPanelSize>;
    maxSize?: Partial<FloatingPanelSize>;
    isDraggable?: boolean;
    shouldUseMomentum?: boolean;
    snapTo?: FloatingPanelSnap;
    isResizable?: boolean;
    isMinimized?: boolean;
    defaultMinimized?: boolean;
    onMinimizedChange?: (isMinimized: boolean) => void;
    showMinimizeButton?: boolean;
    showCloseButton?: boolean;
    closeOnEscape?: boolean;
    shouldFocusOnOpen?: boolean;
    boundary?: FloatingPanelBoundary;
    boundaryPadding?: number;
    contentPadding?: SpacingValue;
    keyboardStep?: number;
    moveIcon?: IconValue;
    resizeIcon?: IconValue;
    minimizeIcon?: IconValue;
    restoreIcon?: IconValue;
    closeIcon?: IconValue;
    labels?: Partial<FloatingPanelLabels>;
    ariaLabel?: string;
}

export interface FloatingPanelWindowProps
    extends Omit<FloatingPanelProps, 'isOpen' | 'boundary'> {
    isFixed: boolean;
}
