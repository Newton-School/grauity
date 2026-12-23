import '@testing-library/jest-dom';

import { act, fireEvent, render, screen } from '@testing-library/react';
import React, { useRef, useState } from 'react';

import {
    useControllableState,
    useCopyToClipboard,
    useDisableBodyScroll,
    useEscapeKey,
    useFocusTrap,
    useMediaQuery,
    useMergedRefs,
    useReturnFocus,
} from '.';

const pressEscape = (init = {}) =>
    fireEvent.keyDown(document, { key: 'Escape', ...init });

describe('useDisableBodyScroll', () => {
    const Lock = ({ isLocked = true }: { isLocked?: boolean }): null => {
        useDisableBodyScroll(isLocked);
        return null;
    };

    afterEach(() => {
        document.body.style.overflow = '';
    });

    it('restores the overflow value that the body had before', () => {
        document.body.style.overflow = 'scroll';
        const { unmount } = render(<Lock />);
        expect(document.body.style.overflow).toBe('hidden');
        unmount();
        expect(document.body.style.overflow).toBe('scroll');
    });

    it('keeps the lock until the last user releases it', () => {
        const first = render(<Lock />);
        const second = render(<Lock />);
        first.unmount();
        expect(document.body.style.overflow).toBe('hidden');
        second.unmount();
        expect(document.body.style.overflow).toBe('');
    });

    it('follows changes of the flag', () => {
        const { rerender } = render(<Lock isLocked={false} />);
        expect(document.body.style.overflow).toBe('');
        rerender(<Lock />);
        expect(document.body.style.overflow).toBe('hidden');
        rerender(<Lock isLocked={false} />);
        expect(document.body.style.overflow).toBe('');
    });
});

describe('useEscapeKey', () => {
    const Layer = ({
        isActive = true,
        onEscape,
    }: {
        isActive?: boolean;
        onEscape: () => void;
    }): null => {
        useEscapeKey(isActive, onEscape);
        return null;
    };

    it('calls the handler only while it is active', () => {
        const onEscape = jest.fn();
        const { rerender, unmount } = render(
            <Layer isActive={false} onEscape={onEscape} />
        );
        pressEscape();
        expect(onEscape).not.toHaveBeenCalled();
        rerender(<Layer onEscape={onEscape} />);
        pressEscape();
        expect(onEscape).toHaveBeenCalledTimes(1);
        unmount();
        pressEscape();
        expect(onEscape).toHaveBeenCalledTimes(1);
    });

    it('calls only the layer on top', () => {
        const onBottom = jest.fn();
        const onTop = jest.fn();
        render(<Layer onEscape={onBottom} />);
        const top = render(<Layer onEscape={onTop} />);
        pressEscape();
        expect(onTop).toHaveBeenCalledTimes(1);
        expect(onBottom).not.toHaveBeenCalled();
        top.unmount();
        pressEscape();
        expect(onBottom).toHaveBeenCalledTimes(1);
    });

    it('uses the latest handler', () => {
        const first = jest.fn();
        const second = jest.fn();
        const { rerender } = render(<Layer onEscape={first} />);
        rerender(<Layer onEscape={second} />);
        pressEscape();
        expect(first).not.toHaveBeenCalled();
        expect(second).toHaveBeenCalledTimes(1);
    });

    it('ignores other keys and an Escape that ends an IME composition', () => {
        const onEscape = jest.fn();
        render(<Layer onEscape={onEscape} />);
        fireEvent.keyDown(document, { key: 'Enter' });
        pressEscape({ isComposing: true });
        expect(onEscape).not.toHaveBeenCalled();
    });
});

describe('useFocusTrap', () => {
    const originalGetClientRects = HTMLElement.prototype.getClientRects;

    beforeAll(() => {
        HTMLElement.prototype.getClientRects = () =>
            [{}] as unknown as DOMRectList;
    });

    afterAll(() => {
        HTMLElement.prototype.getClientRects = originalGetClientRects;
    });

    const Trap = ({
        isActive = true,
        children,
    }: {
        isActive?: boolean;
        children?: React.ReactNode;
    }) => {
        const ref = useRef<HTMLDivElement>(null);
        useFocusTrap(ref, isActive);
        return (
            <div ref={ref} data-testid="trap" tabIndex={-1}>
                {children}
            </div>
        );
    };

    const buttons = (
        <>
            <button type="button">First</button>
            <button type="button" disabled>
                Disabled
            </button>
            <button type="button">Last</button>
        </>
    );

    it('moves from the last to the first element with Tab', () => {
        render(<Trap>{buttons}</Trap>);
        screen.getByText('Last').focus();
        fireEvent.keyDown(screen.getByText('Last'), { key: 'Tab' });
        expect(screen.getByText('First')).toHaveFocus();
    });

    it('moves from the first to the last element with Shift+Tab', () => {
        render(<Trap>{buttons}</Trap>);
        screen.getByText('First').focus();
        fireEvent.keyDown(screen.getByText('First'), {
            key: 'Tab',
            shiftKey: true,
        });
        expect(screen.getByText('Last')).toHaveFocus();
    });

    it('does nothing when it is not active', () => {
        render(<Trap isActive={false}>{buttons}</Trap>);
        screen.getByText('Last').focus();
        fireEvent.keyDown(screen.getByText('Last'), { key: 'Tab' });
        expect(screen.getByText('Last')).toHaveFocus();
    });

    it('blocks Tab when nothing can have focus', () => {
        render(<Trap>Text</Trap>);
        const trap = screen.getByTestId('trap');
        trap.focus();
        expect(fireEvent.keyDown(trap, { key: 'Tab' })).toBe(false);
        expect(trap).toHaveFocus();
    });
});

describe('useReturnFocus', () => {
    const Panel = () => {
        const ref = useRef<HTMLDivElement>(null);
        useReturnFocus(ref, true);
        return (
            <div ref={ref}>
                <input aria-label="Inside" {...{ autoFocus: true }} />
            </div>
        );
    };

    const Page = () => {
        const [isOpen, setIsOpen] = useState(false);
        return (
            <>
                <button type="button" onClick={() => setIsOpen(!isOpen)}>
                    Toggle
                </button>
                <input aria-label="Other" />
                {isOpen && <Panel />}
            </>
        );
    };

    it('gives focus back to the trigger, also with autoFocus inside', () => {
        render(<Page />);
        const trigger = screen.getByText('Toggle');
        trigger.focus();
        fireEvent.click(trigger);
        expect(screen.getByLabelText('Inside')).toHaveFocus();
        fireEvent.click(trigger);
        expect(trigger).toHaveFocus();
    });

    it('does not move focus when the user already moved it', () => {
        render(<Page />);
        const trigger = screen.getByText('Toggle');
        trigger.focus();
        fireEvent.click(trigger);
        screen.getByLabelText('Other').focus();
        fireEvent.click(trigger);
        expect(screen.getByLabelText('Other')).toHaveFocus();
    });
});

describe('useControllableState', () => {
    const Counter = ({
        value,
        onChange,
    }: {
        value?: number;
        onChange?: (value: number) => void;
    }) => {
        const [count, setCount] = useControllableState(value, 5, onChange);
        return (
            <button type="button" onClick={() => setCount(count + 1)}>
                {count}
            </button>
        );
    };

    it('keeps its own state when value is undefined', () => {
        const onChange = jest.fn();
        render(<Counter onChange={onChange} />);
        fireEvent.click(screen.getByText('5'));
        expect(screen.getByText('6')).toBeInTheDocument();
        expect(onChange).toHaveBeenCalledWith(6);
    });

    it('follows the parent when value is defined, also for 0', () => {
        const onChange = jest.fn();
        const { rerender } = render(<Counter value={0} onChange={onChange} />);
        fireEvent.click(screen.getByText('0'));
        expect(onChange).toHaveBeenCalledWith(1);
        expect(screen.getByText('0')).toBeInTheDocument();
        rerender(<Counter value={1} onChange={onChange} />);
        expect(screen.getByText('1')).toBeInTheDocument();
    });
});

describe('useMergedRefs', () => {
    it('sets object refs and callback refs, and clears them on unmount', () => {
        const objectRef = React.createRef<HTMLDivElement>();
        const callbackRef = jest.fn();
        const Merged = () => (
            <div ref={useMergedRefs(objectRef, callbackRef, undefined)}>
                Box
            </div>
        );
        const { unmount } = render(<Merged />);
        expect(objectRef.current).toBe(screen.getByText('Box'));
        expect(callbackRef).toHaveBeenCalledWith(objectRef.current);
        unmount();
        expect(objectRef.current).toBeNull();
        expect(callbackRef).toHaveBeenLastCalledWith(null);
    });
});

describe('useMediaQuery', () => {
    const originalMatchMedia = window.matchMedia;

    afterEach(() => {
        window.matchMedia = originalMatchMedia;
    });

    const Probe = () => <p>{String(useMediaQuery('(max-width: 600px)'))}</p>;

    it('returns false when matchMedia does not exist', () => {
        window.matchMedia = undefined;
        render(<Probe />);
        expect(screen.getByText('false')).toBeInTheDocument();
    });

    it('follows the media query and removes its listener', () => {
        const listeners = new Set<() => void>();
        const list = {
            matches: false,
            addEventListener: (_: string, fn: () => void) => listeners.add(fn),
            removeEventListener: (_: string, fn: () => void) =>
                listeners.delete(fn),
        };
        window.matchMedia = jest.fn(() => list as unknown as MediaQueryList);
        const { unmount } = render(<Probe />);
        expect(screen.getByText('false')).toBeInTheDocument();
        act(() => {
            list.matches = true;
            listeners.forEach((fn) => fn());
        });
        expect(screen.getByText('true')).toBeInTheDocument();
        unmount();
        expect(listeners.size).toBe(0);
    });
});

describe('useCopyToClipboard', () => {
    const Copy = ({ onDone }: { onDone: (isDone: boolean) => void }) => {
        const { isCopied, copy } = useCopyToClipboard(1000);
        return (
            <button
                type="button"
                onClick={async () => onDone(await copy('text'))}
            >
                {isCopied ? 'Copied' : 'Copy'}
            </button>
        );
    };

    const setClipboard = (writeText: jest.Mock) =>
        Object.defineProperty(navigator, 'clipboard', {
            configurable: true,
            value: { writeText },
        });

    beforeEach(() => jest.useFakeTimers());
    afterEach(() => jest.useRealTimers());

    it('sets isCopied and resets it after the delay', async () => {
        const writeText = jest.fn().mockResolvedValue(undefined);
        const onDone = jest.fn();
        setClipboard(writeText);
        render(<Copy onDone={onDone} />);
        await act(async () => {
            fireEvent.click(screen.getByText('Copy'));
        });
        expect(writeText).toHaveBeenCalledWith('text');
        expect(onDone).toHaveBeenCalledWith(true);
        expect(screen.getByText('Copied')).toBeInTheDocument();
        act(() => {
            jest.advanceTimersByTime(1000);
        });
        expect(screen.getByText('Copy')).toBeInTheDocument();
    });

    it('returns false when the browser refuses', async () => {
        const onDone = jest.fn();
        setClipboard(jest.fn().mockRejectedValue(new Error('denied')));
        render(<Copy onDone={onDone} />);
        await act(async () => {
            fireEvent.click(screen.getByText('Copy'));
        });
        expect(onDone).toHaveBeenCalledWith(false);
        expect(screen.getByText('Copy')).toBeInTheDocument();
    });
});
