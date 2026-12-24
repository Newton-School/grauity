import React from 'react';

import KbdGlyph from './KbdGlyph';
import { KbdKeyLabels } from './types';

const COMMAND = {
    symbol: (
        <KbdGlyph path="M6 6h4v4H6zM6 6H4.25A1.75 1.75 0 1 1 6 4.25zM10 6V4.25A1.75 1.75 0 1 1 11.75 6zM10 10h1.75A1.75 1.75 0 1 1 10 11.75zM6 10v1.75A1.75 1.75 0 1 1 4.25 10z" />
    ),
    word: 'Command',
};

const ENTER = {
    symbol: (
        <KbdGlyph path="M12.5 3.5v3.75a2 2 0 0 1-2 2h-7M6.25 6.25l-3 3 3 3" />
    ),
    word: 'Enter',
};

const BACKSPACE = {
    symbol: (
        <KbdGlyph path="M6 3.75h6.25a1.25 1.25 0 0 1 1.25 1.25v6a1.25 1.25 0 0 1-1.25 1.25H6L2.25 8zM7.75 6.5l3 3M10.75 6.5l-3 3" />
    ),
    word: 'Backspace',
};

const ESCAPE = { symbol: 'Esc', word: 'Escape' };

const UP = {
    symbol: <KbdGlyph path="M8 13V3.25M4.25 7L8 3.25 11.75 7" />,
    word: 'Up arrow',
};

const DOWN = {
    symbol: <KbdGlyph path="M8 3v9.75M4.25 9L8 12.75 11.75 9" />,
    word: 'Down arrow',
};

const LEFT = {
    symbol: <KbdGlyph path="M13 8H3.25M7 4.25L3.25 8 7 11.75" />,
    word: 'Left arrow',
};

const RIGHT = {
    symbol: <KbdGlyph path="M3 8h9.75M9 4.25L12.75 8 9 11.75" />,
    word: 'Right arrow',
};

const CONTROL = { symbol: 'Ctrl', word: 'Control' };

const ALT = { symbol: 'Alt', word: 'Alt' };

const WINDOWS = { symbol: 'Win', word: 'Windows' };

const COMMON_KEYS: KbdKeyLabels = {
    enter: ENTER,
    return: ENTER,
    backspace: BACKSPACE,
    escape: ESCAPE,
    esc: ESCAPE,
    delete: { symbol: 'Del', word: 'Delete' },
    tab: { symbol: 'Tab', word: 'Tab' },
    space: { symbol: 'Space', word: 'Space' },
    up: UP,
    arrowup: UP,
    down: DOWN,
    arrowdown: DOWN,
    left: LEFT,
    arrowleft: LEFT,
    right: RIGHT,
    arrowright: RIGHT,
    pageup: { symbol: 'PgUp', word: 'Page up' },
    pagedown: { symbol: 'PgDn', word: 'Page down' },
    home: { symbol: 'Home', word: 'Home' },
    end: { symbol: 'End', word: 'End' },
    '/': { symbol: '/', word: 'Slash' },
    '\\': { symbol: '\\', word: 'Backslash' },
    '?': { symbol: '?', word: 'Question mark' },
    '.': { symbol: '.', word: 'Period' },
    ',': { symbol: ',', word: 'Comma' },
    '+': { symbol: '+', word: 'Plus' },
    '-': { symbol: '-', word: 'Minus' },
    '[': { symbol: '[', word: 'Left bracket' },
    ']': { symbol: ']', word: 'Right bracket' },
};

export const APPLE_KEYS: KbdKeyLabels = {
    ...COMMON_KEYS,
    mod: COMMAND,
    command: COMMAND,
    cmd: COMMAND,
    meta: COMMAND,
    shift: {
        symbol: <KbdGlyph path="M8 2.5l5 5.25h-2.5V13h-5V7.75H3z" />,
        word: 'Shift',
    },
    alt: {
        symbol: <KbdGlyph path="M2.5 4h3.25l4.5 8.5h3.25M9.75 4h3.75" />,
        word: 'Option',
    },
    option: {
        symbol: <KbdGlyph path="M2.5 4h3.25l4.5 8.5h3.25M9.75 4h3.75" />,
        word: 'Option',
    },
    control: {
        symbol: <KbdGlyph path="M3.75 9.25L8 5l4.25 4.25" />,
        word: 'Control',
    },
    ctrl: {
        symbol: <KbdGlyph path="M3.75 9.25L8 5l4.25 4.25" />,
        word: 'Control',
    },
};

export const OTHER_KEYS: KbdKeyLabels = {
    ...COMMON_KEYS,
    mod: CONTROL,
    control: CONTROL,
    ctrl: CONTROL,
    command: WINDOWS,
    cmd: WINDOWS,
    meta: WINDOWS,
    alt: ALT,
    option: ALT,
    shift: { symbol: 'Shift', word: 'Shift' },
};
