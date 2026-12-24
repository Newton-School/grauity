import '@testing-library/jest-dom';

import { act, render, screen } from '@testing-library/react';
import React from 'react';
import { renderToString } from 'react-dom/server';

import AnimatedNumber from './AnimatedNumber';
import RollingValue from './RollingValue';

const getStrips = (container: HTMLElement) =>
    Array.from(
        container.querySelectorAll<HTMLElement>('[style*="translateY"]')
    );

const getPositions = (container: HTMLElement) =>
    getStrips(container).map((strip) => {
        const [, offset] = strip.style.transform.match(/\((-?\d+)%/) ?? [];
        return Math.abs(Number(offset) / 10);
    });

const getCharacters = (container: HTMLElement) =>
    Array.from(
        container.querySelectorAll('[aria-hidden="true"] > [data-character]'),
        (node) => node.getAttribute('data-character')
    ).join('');

const getCss = () =>
    Array.from(document.querySelectorAll('style'), (style) => style.textContent)
        .join('')
        .replace(/\s+/g, '');

const isPoppingIn = (element: Element) => {
    const selectors = Array.from(element.classList, (name) => `.${name}{`);
    return getCss()
        .split('}')
        .some(
            (rule) =>
                rule.includes('var(--motion-mark-enter') &&
                selectors.some((selector) => rule.includes(selector))
        );
};

const getFirstCharacter = (container: HTMLElement) =>
    container.querySelector('[aria-hidden="true"]').firstElementChild;

describe('AnimatedNumber', () => {
    beforeEach(() => jest.useFakeTimers());
    afterEach(() => jest.useRealTimers());

    it('gives the formatted text once to a screen reader', () => {
        const { container, rerender } = render(
            <AnimatedNumber
                value={1234.5}
                format={{ style: 'currency', currency: 'USD' }}
            />
        );
        expect(screen.getByText('$1,234.50')).toBeInTheDocument();
        expect(container).toHaveTextContent(/^\$1,234\.50$/);
        expect(getCharacters(container)).toBe('$1,234.50');
        rerender(<AnimatedNumber value={90} suffix="%" ariaLabel="Done" />);
        expect(screen.getByText('Done')).toBeInTheDocument();
    });

    it('rolls only the digits that change', () => {
        const { container, rerender } = render(<AnimatedNumber value={128} />);
        expect(getStrips(container)).toHaveLength(0);
        rerender(<AnimatedNumber value={1129} />);
        expect(getPositions(container)).toEqual([9]);
        const [strip] = getStrips(container);
        rerender(<AnimatedNumber value={1125} />);
        expect(getStrips(container)).toEqual([strip]);
        expect(getPositions(container)).toEqual([5]);
    });

    it('removes the digit strips when the roll ends', () => {
        const { container, rerender } = render(<AnimatedNumber value={10} />);
        rerender(<AnimatedNumber value={45} />);
        expect(getStrips(container)).toHaveLength(2);
        act(() => {
            jest.advanceTimersByTime(1000);
        });
        expect(getStrips(container)).toHaveLength(0);
        expect(getCharacters(container)).toBe('45');
    });

    it('takes text, a formatter and a locale', () => {
        const { rerender } = render(<AnimatedNumber value="4h 12m" />);
        expect(screen.getByText('4h 12m')).toBeInTheDocument();
        rerender(
            <AnimatedNumber value={3} formatValue={(value) => `No. ${value}`} />
        );
        expect(screen.getByText('No. 3')).toBeInTheDocument();
        rerender(<AnimatedNumber value={1234} locale="de-DE" prefix="+" />);
        expect(screen.getByText('+1.234')).toBeInTheDocument();
    });

    it('starts from zero only when asked', () => {
        const still = renderToString(<AnimatedNumber value={7} />);
        const rolling = renderToString(
            <AnimatedNumber value={7} shouldAnimateOnMount />
        );
        expect(still).not.toContain('translateY');
        expect(rolling).toContain('translateY(0%)');
        expect(rolling).toContain('7');
    });

    it('rolls only values with digits', () => {
        const { container, rerender } = render(<RollingValue>42</RollingValue>);
        expect(getCharacters(container)).toBe('42');
        rerender(<RollingValue>None</RollingValue>);
        expect(getCharacters(container)).toBe('');
        rerender(<RollingValue isAnimated={false}>42</RollingValue>);
        expect(getCharacters(container)).toBe('');
        rerender(
            <RollingValue>
                <b>42</b>
            </RollingValue>
        );
        expect(getCharacters(container)).toBe('');
        expect(container).toHaveTextContent('42');
    });

    it.each([false, true])(
        'pops a new digit in only once with shouldAnimateOnMount=%p',
        (shouldAnimateOnMount) => {
            const settle = () =>
                act(() => {
                    jest.advanceTimersByTime(1000);
                });
            const getNumber = (value: number) => (
                <AnimatedNumber
                    value={value}
                    shouldAnimateOnMount={shouldAnimateOnMount}
                />
            );
            const { container, rerender } = render(getNumber(5));
            settle();
            rerender(getNumber(15));
            expect(isPoppingIn(getFirstCharacter(container))).toBe(true);
            settle();
            const isStatic = !shouldAnimateOnMount;
            expect(isPoppingIn(getFirstCharacter(container))).toBe(isStatic);

            rerender(getNumber(25));
            expect(getStrips(container)).toHaveLength(1);
            expect(isPoppingIn(getFirstCharacter(container))).toBe(false);
            settle();
            expect(getStrips(container)).toHaveLength(0);
            expect(isPoppingIn(getFirstCharacter(container))).toBe(false);
        }
    );

    it('has no roll time when the motion tokens are zero', () => {
        const { rerender } = render(<AnimatedNumber value={10} />);
        rerender(<AnimatedNumber value={20} />);
        const limit = 'calc(var(--motion-duration-3200ms,3200ms)*1000)';
        expect(getCss()).toContain(`transition:transformmin(600ms,${limit})`);
        expect(getCss()).toContain(`min(40ms,${limit});`);
    });
});
