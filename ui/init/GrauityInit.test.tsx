import '@testing-library/jest-dom';

import { fireEvent, render, screen } from '@testing-library/react';
import React, { useEffect, useState } from 'react';
import { renderToString } from 'react-dom/server';

import GrauityInit from './GrauityInit';

const Counter = ({ onMount }: { onMount: () => void }) => {
    const [count, setCount] = useState(0);
    useEffect(onMount, []);
    return (
        <button type="button" onClick={() => setCount(count + 1)}>
            {count}
        </button>
    );
};

describe('GrauityInit', () => {
    it('keeps the state of its children when it renders again', () => {
        const handleMount = jest.fn();
        const { rerender } = render(
            <GrauityInit>
                <Counter onMount={handleMount} />
            </GrauityInit>
        );
        const button = screen.getByRole('button');
        fireEvent.click(button);
        rerender(
            <GrauityInit fontSize="18px">
                <Counter onMount={handleMount} />
            </GrauityInit>
        );
        expect(screen.getByRole('button')).toBe(button);
        expect(button).toHaveTextContent('1');
        expect(handleMount).toHaveBeenCalledTimes(1);
    });

    it('sets the class, the font size and the multiplier', () => {
        const { container } = render(
            <GrauityInit multiplier={2} style={{ color: 'red' }}>
                App
            </GrauityInit>
        );
        const root = container.firstElementChild as HTMLElement;
        expect(root.tagName).toBe('DIV');
        expect(root).toHaveClass('grauity-init');
        expect(root).toHaveStyle({ fontSize: '16px', color: 'red' });
        expect(root.style.getPropertyValue('--multiplier')).toBe('2');
    });

    it.each([
        ['main', 'MAIN'],
        [null, 'DIV'],
    ])('renders as %s', (as, tagName) => {
        const { container } = render(<GrauityInit as={as}>App</GrauityInit>);
        expect(container.firstElementChild.tagName).toBe(tagName);
    });

    it('renders on the server', () => {
        expect(renderToString(<GrauityInit>App</GrauityInit>)).toContain('App');
    });
});
