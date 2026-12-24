import { useEffect, useRef, useState } from 'react';

const ALIASES: Record<string, string> = {
    ' ': 'space',
    esc: 'escape',
    return: 'enter',
    del: 'delete',
    up: 'arrowup',
    down: 'arrowdown',
    left: 'arrowleft',
    right: 'arrowright',
    ctrl: 'control',
    cmd: 'meta',
    command: 'meta',
    win: 'meta',
    option: 'alt',
};

const NO_KEYS: string[] = [];

const toKey = (name: string, isApple: boolean) => {
    const key = name.length > 1 ? name.trim().toLowerCase() : name;
    if (key === 'mod') {
        return isApple ? 'meta' : 'control';
    }
    return (ALIASES[key] ?? key).toLowerCase();
};

const usePressedKeys = (
    names: string[],
    isActive: boolean,
    isApple: boolean
) => {
    const [pressedKeys, setPressedKeys] = useState(NO_KEYS);
    const watched = useRef(NO_KEYS);
    watched.current = isActive
        ? names.map((name) => toKey(name, isApple))
        : NO_KEYS;

    useEffect(() => {
        if (!isActive) {
            return undefined;
        }
        const clear = () => setPressedKeys(NO_KEYS);
        const press = ({ key, repeat }: KeyboardEvent) => {
            const name = toKey(key ?? '', isApple);
            if (!repeat && watched.current.includes(name)) {
                setPressedKeys((keys) =>
                    keys.includes(name) ? keys : [...keys, name]
                );
            }
        };
        const release = ({ key }: KeyboardEvent) => {
            const name = toKey(key ?? '', isApple);
            if (name === 'meta') {
                clear();
            } else if (watched.current.includes(name)) {
                setPressedKeys((keys) => keys.filter((item) => item !== name));
            }
        };
        window.addEventListener('keydown', press, true);
        window.addEventListener('keyup', release, true);
        window.addEventListener('blur', clear);
        return () => {
            window.removeEventListener('keydown', press, true);
            window.removeEventListener('keyup', release, true);
            window.removeEventListener('blur', clear);
        };
    }, [isActive, isApple]);

    return (index: number) => pressedKeys.includes(watched.current[index]);
};

export default usePressedKeys;
