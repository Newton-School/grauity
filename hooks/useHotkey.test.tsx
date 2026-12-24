import '@testing-library/jest-dom';

import { act, fireEvent, render, screen } from '@testing-library/react';
import React from 'react';

import { useHotkey, useIsNarrow } from '.';

const setPlatform = (platform: string) =>
    Object.defineProperty(window.navigator, 'platform', {
        value: platform,
        configurable: true,
    });

const Page = ({ keys, onPress }: { keys?: string[]; onPress: () => void }) => {
    useHotkey(keys, onPress);
    return (
        <>
            <input aria-label="Name" />
            <button type="button">Save</button>
        </>
    );
};

describe('useHotkey', () => {
    const originalPlatform = window.navigator.platform;

    afterEach(() => setPlatform(originalPlatform));

    it.each([
        ['MacIntel', { metaKey: true }, { ctrlKey: true }],
        ['Win32', { ctrlKey: true }, { metaKey: true }],
    ])('uses the mod key of %s', (platform, right, wrong) => {
        setPlatform(platform);
        const onPress = jest.fn();
        render(<Page keys={['mod', 'k']} onPress={onPress} />);
        fireEvent.keyDown(document.body, { key: 'k', ...wrong });
        fireEvent.keyDown(document.body, { key: 'k' });
        expect(onPress).not.toHaveBeenCalled();
        fireEvent.keyDown(document.body, { key: 'K', ...right });
        expect(onPress).toHaveBeenCalledTimes(1);
    });

    it('does not take a plain key from a person who types', () => {
        const onPress = jest.fn();
        render(<Page keys={['/']} onPress={onPress} />);
        fireEvent.keyDown(screen.getByRole('textbox'), { key: '/' });
        expect(onPress).not.toHaveBeenCalled();
        fireEvent.keyDown(screen.getByRole('button'), { key: '/' });
        expect(onPress).toHaveBeenCalledTimes(1);
    });

    it('ignores a held key and stops without keys', () => {
        const onPress = jest.fn();
        const { rerender } = render(<Page keys={['g']} onPress={onPress} />);
        fireEvent.keyDown(document.body, { key: 'g', repeat: true });
        rerender(<Page onPress={onPress} />);
        fireEvent.keyDown(document.body, { key: 'g' });
        expect(onPress).not.toHaveBeenCalled();
    });
});

describe('useIsNarrow', () => {
    const originalObserver = window.ResizeObserver;
    const disconnect = jest.fn();
    let resize: (width: number) => void;

    beforeEach(() => {
        disconnect.mockClear();
        (window as any).ResizeObserver = class {
            constructor(callback: (entries: any[]) => void) {
                resize = (width) => callback([{ contentRect: { width } }]);
            }

            observe = jest.fn();

            disconnect = disconnect;
        };
    });

    afterEach(() => {
        window.ResizeObserver = originalObserver;
    });

    const Panel = () => {
        const { ref, isNarrow } = useIsNarrow(400);
        return <div ref={ref}>{isNarrow ? 'narrow' : 'wide'}</div>;
    };

    it('follows the width of the element', () => {
        const { unmount } = render(<Panel />);
        expect(screen.getByText('wide')).toBeInTheDocument();
        act(() => resize(300));
        expect(screen.getByText('narrow')).toBeInTheDocument();
        act(() => resize(800));
        expect(screen.getByText('wide')).toBeInTheDocument();
        act(() => resize(0));
        expect(screen.getByText('wide')).toBeInTheDocument();
        unmount();
        expect(disconnect).toHaveBeenCalled();
    });
});
