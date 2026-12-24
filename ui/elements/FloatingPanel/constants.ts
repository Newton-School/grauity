import { IconValue } from '../Icon';
import {
    FloatingPanelLabels,
    FloatingPanelPlacement,
    FloatingPanelSize,
    ResizeDirection,
} from './types';

export const HEADER_HEIGHT = 48;
export const LARGE_STEP_FACTOR = 4;
export const SIZE_STEP = 80;

export const DEFAULT_SIZE: FloatingPanelSize = { width: 380, height: 420 };
export const DEFAULT_MIN_SIZE: FloatingPanelSize = { width: 240, height: 160 };

export const PLACEMENTS: {
    placement: FloatingPanelPlacement;
    icon: IconValue;
}[] = [
    { placement: 'top-left', icon: 'arrow-up-left' },
    { placement: 'top-right', icon: 'arrow-up-right' },
    { placement: 'bottom-left', icon: 'arrow-down-left' },
    { placement: 'bottom-right', icon: 'arrow-down-right' },
    { placement: 'center', icon: 'minimize' },
];

export const EDGES: ResizeDirection[] = [
    'top',
    'right',
    'bottom',
    'left',
    'top-left',
    'top-right',
    'bottom-left',
    'bottom-right',
];

export const RESIZE_CURSORS: Record<ResizeDirection, string> = {
    top: 'ns-resize',
    bottom: 'ns-resize',
    left: 'ew-resize',
    right: 'ew-resize',
    'top-left': 'nwse-resize',
    'bottom-right': 'nwse-resize',
    'top-right': 'nesw-resize',
    'bottom-left': 'nesw-resize',
};

export const DEFAULT_LABELS: FloatingPanelLabels = {
    move: 'Move panel',
    resize: 'Resize panel',
    minimize: 'Minimize',
    restore: 'Restore',
    close: 'Close',
    moveHelp: 'Use the arrow keys to move the panel. Press Enter for places.',
    resizeHelp:
        'Use the arrow keys to resize the panel. Press Enter for sizes.',
    moveMenu: 'Move to',
    placements: {
        'top-left': 'Top left',
        'top-right': 'Top right',
        'bottom-left': 'Bottom left',
        'bottom-right': 'Bottom right',
        center: 'Center',
    },
    sizeMenu: 'Size',
    larger: 'Larger',
    smaller: 'Smaller',
    defaultSize: 'Default size',
    moved: ({ x, y }) => `Panel moved. ${x} from the left, ${y} from the top.`,
    resized: ({ width, height }) =>
        `Panel resized. Width ${width}, height ${height}.`,
};
