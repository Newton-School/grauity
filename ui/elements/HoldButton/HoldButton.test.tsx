import '@testing-library/jest-dom';

import { act, fireEvent, render, screen } from '@testing-library/react';
import React from 'react';
import { renderToString } from 'react-dom/server';

import HoldButton from '.';
import { HoldButtonProps } from './types';

const setup = (props: Partial<HoldButtonProps> = {}) => {
    const handlers = {
        onConfirm: jest.fn(),
        onHoldStart: jest.fn(),
        onHoldCancel: jest.fn(),
    };
    const view = render(
        <HoldButton {...handlers} {...props}>
            Delete
        </HoldButton>
    );
    return { ...view, ...handlers };
};

const getButton = () => screen.getByRole('button');
const wait = (time: number) =>
    act(() => {
        jest.advanceTimersByTime(time);
    });
const sendPointer = (type: string, init: Partial<MouseEvent> = {}) =>
    fireEvent(getButton(), new MouseEvent(type, { bubbles: true, ...init }));

describe('HoldButton', () => {
    beforeEach(() => jest.useFakeTimers());

    afterEach(() => jest.useRealTimers());

    it('confirms once after the full hold', () => {
        const { onConfirm, onHoldStart, onHoldCancel } = setup();
        expect(getButton()).toHaveAccessibleName('Delete');
        expect(getButton()).toHaveAccessibleDescription('Press and hold');
        sendPointer('pointerdown');
        expect(onHoldStart).toHaveBeenCalledTimes(1);
        expect(getButton()).toHaveAttribute('data-state', 'holding');
        wait(999);
        expect(onConfirm).not.toHaveBeenCalled();
        wait(1);
        expect(onConfirm).toHaveBeenCalledTimes(1);
        expect(getButton()).toHaveAttribute('data-state', 'confirmed');
        sendPointer('pointerup');
        wait(5000);
        expect(getButton()).toHaveAttribute('data-state', 'idle');
        expect(onConfirm).toHaveBeenCalledTimes(1);
        expect(onHoldCancel).not.toHaveBeenCalled();
    });

    it.each([
        ['release', () => sendPointer('pointerup')],
        ['leave', () => fireEvent.pointerLeave(getButton())],
        ['cancel', () => sendPointer('pointercancel')],
        ['blur', () => fireEvent.blur(getButton())],
        [
            'a finger that slides off',
            () => sendPointer('pointermove', { clientX: 40, clientY: 40 }),
        ],
    ])('stops on %s', (_, stop) => {
        const { onConfirm, onHoldCancel } = setup();
        sendPointer('pointerdown');
        wait(600);
        stop();
        expect(onHoldCancel).toHaveBeenCalledTimes(1);
        expect(getButton()).toHaveAttribute('data-state', 'idle');
        wait(5000);
        expect(onConfirm).not.toHaveBeenCalled();
    });

    it('goes on when the pointer moves inside the button', () => {
        const { onConfirm } = setup();
        sendPointer('pointerdown');
        sendPointer('pointermove', { clientX: 0, clientY: 0 });
        wait(1000);
        expect(onConfirm).toHaveBeenCalledTimes(1);
    });

    it.each(['Enter', ' '])('works with the key %p', (key) => {
        const { onConfirm, onHoldStart } = setup({ holdDuration: 300 });
        expect(fireEvent.keyDown(getButton(), { key })).toBe(false);
        fireEvent.keyDown(getButton(), { key, repeat: true });
        expect(onHoldStart).toHaveBeenCalledTimes(1);
        expect(fireEvent.keyUp(getButton(), { key })).toBe(false);
        wait(300);
        expect(onConfirm).not.toHaveBeenCalled();
        fireEvent.keyDown(getButton(), { key });
        wait(300);
        fireEvent.keyDown(getButton(), { key, repeat: true });
        wait(1000);
        expect(onConfirm).toHaveBeenCalledTimes(1);
    });

    it('does not act on a mouse click', () => {
        const { onConfirm } = setup();
        fireEvent.click(getButton(), { detail: 1 });
        fireEvent.click(getButton(), { detail: 1 });
        expect(onConfirm).not.toHaveBeenCalled();
        expect(screen.getByRole('status')).toBeEmptyDOMElement();
    });

    it('takes two clicks from assistive technology', () => {
        const { onConfirm } = setup();
        fireEvent.click(getButton(), { detail: 0 });
        expect(onConfirm).not.toHaveBeenCalled();
        expect(screen.getByRole('status')).toHaveTextContent(
            'Press again to confirm'
        );
        expect(getButton()).toHaveAccessibleName('Delete');
        fireEvent.click(getButton(), { detail: 0 });
        expect(onConfirm).toHaveBeenCalledTimes(1);
        expect(screen.getByRole('status')).toBeEmptyDOMElement();
    });

    it('forgets the first click after a while', () => {
        const { onConfirm } = setup();
        fireEvent.click(getButton(), { detail: 0 });
        wait(4000);
        fireEvent.click(getButton(), { detail: 0 });
        expect(onConfirm).not.toHaveBeenCalled();
    });

    it.each([{ disabled: true }, { loading: true }])(
        'does nothing with %p',
        (props) => {
            const { onConfirm, onHoldStart } = setup(props);
            sendPointer('pointerdown');
            wait(2000);
            expect(onHoldStart).not.toHaveBeenCalled();
            expect(onConfirm).not.toHaveBeenCalled();
        }
    );

    it('stops when it becomes disabled during a hold', () => {
        const { onConfirm, onHoldCancel, rerender } = setup();
        sendPointer('pointerdown');
        wait(500);
        rerender(
            <HoldButton
                disabled
                onConfirm={onConfirm}
                onHoldCancel={onHoldCancel}
            >
                Delete
            </HoldButton>
        );
        wait(2000);
        expect(onHoldCancel).toHaveBeenCalledTimes(1);
        expect(onConfirm).not.toHaveBeenCalled();
    });

    it('ignores the right button', () => {
        const { onHoldStart } = setup();
        sendPointer('pointerdown', { button: 2 });
        expect(onHoldStart).not.toHaveBeenCalled();
    });

    it('shows the holding text only during the hold', () => {
        setup({ holdingText: 'Keep holding' });
        expect(screen.getByText('Keep holding')).toHaveStyle('opacity: 0');
        expect(screen.getByText('Delete')).toHaveStyle('opacity: 1');
        sendPointer('pointerdown');
        expect(screen.getByText('Keep holding')).toHaveStyle('opacity: 1');
        expect(screen.getByText('Delete')).toHaveStyle('opacity: 0');
        expect(getButton()).toHaveAccessibleName('Delete');
    });

    it('takes button props, labels, slots and a ref', () => {
        const ref = React.createRef<HTMLButtonElement>();
        const onKeyDown = jest.fn();
        const { container } = render(
            <>
                <p id="warning">This has no undo.</p>
                <HoldButton
                    ref={ref}
                    icon="bin"
                    variant="secondary"
                    labels={{ description: 'Maintenir' }}
                    classNames={{ fill: 'my-fill' }}
                    aria-describedby="warning"
                    onKeyDown={onKeyDown}
                    onConfirm={jest.fn()}
                >
                    Supprimer
                </HoldButton>
            </>
        );
        expect(ref.current).toBe(getButton());
        expect(getButton()).toHaveAccessibleDescription(
            'This has no undo. Maintenir'
        );
        expect(container.querySelector('.my-fill')).toBeInTheDocument();
        fireEvent.keyDown(getButton(), { key: 'a' });
        expect(onKeyDown).toHaveBeenCalledTimes(1);
    });

    it('leaves no timer after it unmounts', () => {
        const { onConfirm, unmount } = setup();
        sendPointer('pointerdown');
        unmount();
        wait(5000);
        expect(onConfirm).not.toHaveBeenCalled();
    });

    it('renders on the server', () => {
        expect(
            renderToString(
                <HoldButton onConfirm={jest.fn()}>Delete</HoldButton>
            )
        ).toContain('Press and hold');
    });
});
