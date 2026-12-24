import { useEffect, useRef } from 'react';

import { isApplePlatform } from '../ui/elements/Kbd/useIsApplePlatform';
import { isComposing } from '../ui/helpers';

const EDITABLE_SELECTOR =
    'input, textarea, select, [contenteditable=""], [contenteditable="true"]';

const MODIFIERS = ['mod', 'meta', 'ctrl', 'alt', 'shift'];

const isHotkey = (event: KeyboardEvent, keys: string[]): boolean => {
    const names = keys.map((key) => key.toLowerCase());
    const isApple = isApplePlatform();
    const key = names.find((name) => !MODIFIERS.includes(name));
    const has = (name: string) => names.includes(name);
    const needsMeta = has('meta') || (has('mod') && isApple);
    const needsCtrl = has('ctrl') || (has('mod') && !isApple);

    return (
        event.key?.toLowerCase() === key &&
        event.metaKey === needsMeta &&
        event.ctrlKey === needsCtrl &&
        event.altKey === has('alt') &&
        (event.shiftKey === has('shift') || /^[^a-z0-9]$/.test(key))
    );
};

const isTyping = (event: KeyboardEvent) =>
    !event.metaKey &&
    !event.ctrlKey &&
    event.target instanceof Element &&
    !!event.target.closest(EDITABLE_SELECTOR);

export default (
    keys: string[] | undefined,
    handler: (event: KeyboardEvent) => void
) => {
    const latest = useRef({ keys, handler });
    latest.current = { keys, handler };
    const isActive = !!keys?.length;

    useEffect(() => {
        if (!isActive) {
            return undefined;
        }
        const handleKeyDown = (event: KeyboardEvent) => {
            if (
                !event.defaultPrevented &&
                !event.repeat &&
                !isComposing(event) &&
                !isTyping(event) &&
                isHotkey(event, latest.current.keys)
            ) {
                event.preventDefault();
                latest.current.handler(event);
            }
        };
        document.addEventListener('keydown', handleKeyDown);
        return () => document.removeEventListener('keydown', handleKeyDown);
    }, [isActive]);
};
