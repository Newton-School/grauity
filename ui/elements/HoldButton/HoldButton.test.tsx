import '@testing-library/jest-dom';

import { act, fireEvent, render, screen } from '@testing-library/react';
import React from 'react';
import { renderToString } from 'react-dom/server';

import HoldButton from '.';
import { HoldButtonProps } from './types';

const setup = (props: Partial<HoldButtonProps> = {}) => {
    const onConfirm = jest.fn();
    const onHoldChange = jest.fn();
    const view = render(
        <HoldButton
            icon="bin"
            onConfirm={onConfirm}
            onHoldChange={onHoldChange}
            {...props}
        >
            Delete
        </HoldButton>
    );
    return { ...view, onConfirm, onHoldChange };
};

const getButton = () => screen.getByRole('button');
const wait = (time: number) =>
    act(() => {
        jest.advanceTimersByTime(time);
    });
const press = (button = 0) =>
    fireEvent(
        getButton(),
        new MouseEvent('pointerdown', { bubbles: true, button })
    );
const release = () => fireEvent.pointerUp(getButton());

describe('HoldButton', () => {
    beforeEach(() => jest.useFakeTimers());

    afterEach(() => jest.useRealTimers());

    it('confirms after the full hold and shows the result', () => {
        const { onConfirm, onHoldChange } = setup();
        expect(getButton()).toHaveAccessibleName('Delete');
        expect(getButton()).toHaveAccessibleDescription('Press and hold');
        press();
        expect(getButton()).toHaveAttribute('data-state', 'holding');
        expect(onHoldChange).toHaveBeenLastCalledWith(true);
        wait(899);
        expect(onConfirm).not.toHaveBeenCalled();
        wait(1);
        expect(onConfirm).toHaveBeenCalledTimes(1);
        expect(onHoldChange).toHaveBeenLastCalledWith(false);
        expect(getButton()).toHaveAttribute('data-state', 'done');
        expect(screen.getByRole('status')).toHaveTextContent('Done');
        wait(1600);
        expect(getButton()).toHaveAttribute('data-state', 'idle');
        expect(screen.getByRole('status')).toBeEmptyDOMElement();
    });

    it.each([
        ['release', release],
        ['leave', () => fireEvent.pointerLeave(getButton())],
        ['cancel', () => fireEvent.pointerCancel(getButton())],
        ['blur', () => fireEvent.blur(getButton())],
    ])('stops on %s', (_, stop) => {
        const { onConfirm } = setup();
        press();
        wait(600);
        expect(getButton()).toHaveAttribute('data-state', 'holding');
        stop();
        wait(5000);
        expect(onConfirm).not.toHaveBeenCalled();
        expect(getButton()).toHaveAttribute('data-state', 'idle');
    });

    it.each(['Enter', ' '])('works with the key %p', (key) => {
        const { onConfirm, onHoldChange } = setup({ holdDuration: 300 });
        fireEvent.keyDown(getButton(), { key });
        fireEvent.keyDown(getButton(), { key, repeat: true });
        expect(onHoldChange).toHaveBeenCalledTimes(1);
        fireEvent.keyUp(getButton(), { key });
        wait(300);
        expect(onConfirm).not.toHaveBeenCalled();
        fireEvent.keyDown(getButton(), { key });
        wait(300);
        expect(onConfirm).toHaveBeenCalledTimes(1);
    });

    it('takes two clicks from assistive technology', () => {
        const { onConfirm } = setup();
        fireEvent.click(getButton(), { detail: 1 });
        expect(screen.getByRole('status')).toBeEmptyDOMElement();
        fireEvent.click(getButton(), { detail: 0 });
        expect(onConfirm).not.toHaveBeenCalled();
        expect(screen.getByRole('status')).toHaveTextContent(
            'Press again to confirm'
        );
        fireEvent.click(getButton(), { detail: 0 });
        expect(onConfirm).toHaveBeenCalledTimes(1);
    });

    it('forgets the first click after a while', () => {
        const { onConfirm } = setup();
        fireEvent.click(getButton(), { detail: 0 });
        wait(4000);
        expect(screen.getByRole('status')).toBeEmptyDOMElement();
        fireEvent.click(getButton(), { detail: 0 });
        expect(onConfirm).not.toHaveBeenCalled();
    });

    it.each([{ disabled: true }, { loading: true }])(
        'does nothing with %p',
        (props) => {
            const { onConfirm, onHoldChange } = setup(props);
            press();
            wait(2000);
            expect(onHoldChange).not.toHaveBeenCalled();
            expect(onConfirm).not.toHaveBeenCalled();
        }
    );

    it('ignores the right button', () => {
        const { onHoldChange } = setup();
        press(2);
        expect(onHoldChange).not.toHaveBeenCalled();
    });

    it('takes other labels, slots and button props', () => {
        const ref = React.createRef<HTMLButtonElement>();
        const { container } = render(
            <HoldButton
                ref={ref}
                variant="secondary"
                labels={{ description: 'Maintenir' }}
                classNames={{ fill: 'my-fill' }}
                onConfirm={jest.fn()}
            >
                Supprimer
            </HoldButton>
        );
        expect(ref.current).toBe(getButton());
        expect(getButton()).toHaveAccessibleDescription('Maintenir');
        expect(container.querySelector('.my-fill')).toBeInTheDocument();
    });

    it('leaves no timer after it unmounts', () => {
        const { onConfirm, unmount } = setup();
        press();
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

    it('confirms once while a key stays down', () => {
        const { onConfirm } = setup({ holdDuration: 300, doneDuration: 200 });
        fireEvent.keyDown(getButton(), { key: 'Enter' });
        for (let index = 0; index < 20; index += 1) {
            wait(100);
            const isDefault = fireEvent.keyDown(getButton(), {
                key: 'Enter',
                repeat: true,
            });
            expect(isDefault).toBe(false);
        }
        expect(onConfirm).toHaveBeenCalledTimes(1);

        fireEvent.keyUp(getButton(), { key: 'Enter' });
        fireEvent.keyDown(getButton(), { key: 'Enter' });
        wait(300);
        expect(onConfirm).toHaveBeenCalledTimes(2);
    });

    it('stops when it becomes disabled during a hold', () => {
        const { onConfirm, onHoldChange, rerender } = setup();
        press();
        wait(500);
        rerender(
            <HoldButton
                disabled
                onConfirm={onConfirm}
                onHoldChange={onHoldChange}
            >
                Delete
            </HoldButton>
        );
        wait(2000);
        expect(onHoldChange).toHaveBeenLastCalledWith(false);
        expect(onConfirm).not.toHaveBeenCalled();
    });

    it('keeps the handlers and the description of the consumer', () => {
        const handlers = {
            onPointerDown: jest.fn(),
            onPointerUp: jest.fn(),
            onPointerLeave: jest.fn(),
            onPointerCancel: jest.fn(),
            onContextMenu: jest.fn(),
            onKeyDown: jest.fn(),
            onKeyUp: jest.fn(),
            onBlur: jest.fn(),
        };
        const { onConfirm } = setup({
            ...handlers,
            'aria-describedby': 'warning',
        });
        render(<p id="warning">This has no undo.</p>);
        const button = getButton();

        fireEvent.pointerCancel(button);
        fireEvent.pointerLeave(button);
        fireEvent.contextMenu(button);
        fireEvent.keyDown(button, { key: 'a' });
        fireEvent.keyUp(button, { key: 'a' });
        fireEvent.blur(button);
        press();
        release();
        Object.values(handlers).forEach((handler) =>
            expect(handler).toHaveBeenCalledTimes(1)
        );
        expect(button).toHaveAccessibleDescription(
            'This has no undo. Press and hold'
        );

        press();
        wait(900);
        expect(onConfirm).toHaveBeenCalledTimes(1);
    });
});
