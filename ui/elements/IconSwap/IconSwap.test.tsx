import '@testing-library/jest-dom';

import { act, render } from '@testing-library/react';
import React from 'react';

import IconSwap from './IconSwap';

const getIcons = (container: HTMLElement) =>
    Array.from(container.querySelectorAll('.grauity-icon')).map(
        (icon) => icon.className.match(/grauity-icon-([\w-]+)/)?.[1]
    );

describe('IconSwap', () => {
    beforeEach(() => jest.useFakeTimers());

    afterEach(() => jest.useRealTimers());

    it('keeps the old icon only while it leaves', () => {
        const { container, rerender } = render(<IconSwap icon="play" />);
        expect(getIcons(container)).toEqual(['play']);
        rerender(<IconSwap icon="pause" />);
        expect(getIcons(container)).toEqual(['play', 'pause']);
        act(() => {
            jest.runAllTimers();
        });
        expect(getIcons(container)).toEqual(['pause']);
    });

    it('swaps nodes by key and icons by swapKey', () => {
        const { container, rerender } = render(
            <IconSwap icon={<b key="one">1</b>} />
        );
        rerender(<IconSwap icon={<b key="one">1</b>} />);
        expect(container).toHaveTextContent(/^1$/);
        rerender(<IconSwap icon={<b key="two">2</b>} />);
        expect(container).toHaveTextContent('12');
        rerender(<IconSwap icon="star" swapKey="a" />);
        act(() => {
            jest.runAllTimers();
        });
        rerender(<IconSwap icon="star" swapKey="b" />);
        expect(getIcons(container)).toEqual(['star', 'star']);
    });

    it('draws a mark only after a swap', () => {
        const { container, rerender } = render(
            <IconSwap icon="check" isDrawn />
        );
        expect(container.querySelector('[data-mark]')).toBeNull();
        rerender(<IconSwap icon="copy" isDrawn />);
        rerender(<IconSwap icon="check" isDrawn />);
        expect(
            container.querySelector('[data-mark="check"]')
        ).toBeInTheDocument();
    });

    it('takes no icon', () => {
        const { container, rerender } = render(<IconSwap icon={null} />);
        rerender(<IconSwap icon="check" />);
        rerender(<IconSwap icon={null} />);
        act(() => {
            jest.runAllTimers();
        });
        expect(getIcons(container)).toEqual([]);
    });
});
