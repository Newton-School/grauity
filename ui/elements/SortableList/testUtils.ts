import { act, fireEvent } from '@testing-library/react';

interface Point {
    x: number;
    y: number;
}

const firePointer = (
    target: Element | Window,
    type: string,
    { x, y }: Point,
    pointerType = 'mouse'
) => {
    const event = new MouseEvent(type, {
        bubbles: true,
        cancelable: true,
        clientX: x,
        clientY: y,
    });
    fireEvent(
        target,
        Object.assign(event, { pointerId: 1, pointerType, isPrimary: true })
    );
};

export const press = (element: Element, point: Point, pointerType?: string) =>
    firePointer(element, 'pointerdown', point, pointerType);

export const moveTo = (point: Point) =>
    firePointer(window, 'pointermove', point);

export const release = () => {
    firePointer(window, 'pointerup', { x: 0, y: 0 });
    act(() => {
        jest.advanceTimersByTime(0);
    });
};

export const drag = (element: Element, from: Point, to: Point) => {
    press(element, from);
    moveTo(to);
    release();
};
