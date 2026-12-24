import '@testing-library/jest-dom';

import { fireEvent, render, screen } from '@testing-library/react';
import React, { useRef } from 'react';

import { StyledGlide, useGlide } from './index';

interface ListProps {
    active?: string;
    isFollowingPointer?: boolean;
}

const List = ({ active, isFollowingPointer }: ListProps) => {
    const listRef = useRef<HTMLDivElement>(null);
    const { glideRef } = useGlide(listRef, {
        selector: isFollowingPointer
            ? 'button:not(:disabled)'
            : '[data-active]',
        isFollowingPointer,
    });
    return (
        <div ref={listRef} data-testid="list">
            <StyledGlide ref={glideRef} data-testid="glide" />
            {['One', 'Two', 'Three'].map((name) => (
                <button
                    key={name}
                    type="button"
                    disabled={name === 'Three'}
                    data-active={name === active || undefined}
                    data-glide-color={name === 'Two' ? 'error' : undefined}
                >
                    {name}
                </button>
            ))}
        </div>
    );
};

describe('useGlide', () => {
    beforeEach(() => {
        jest.spyOn(
            HTMLElement.prototype,
            'offsetTop',
            'get'
        ).mockImplementation(function getTop(this: HTMLElement) {
            return { One: 0, Two: 40, Three: 80 }[this.textContent] ?? 0;
        });
    });

    afterEach(() => jest.restoreAllMocks());

    const getGlide = () => screen.getByTestId('glide');

    it('follows the active item', () => {
        const { rerender } = render(<List />);
        expect(getGlide()).toHaveStyle({ opacity: 0 });
        expect(screen.getByTestId('list')).not.toHaveAttribute('data-glide');
        rerender(<List active="One" />);
        expect(getGlide()).toHaveStyle({ opacity: 1 });
        expect(screen.getByTestId('list')).toHaveAttribute('data-glide');
        rerender(<List active="Two" />);
        expect(getGlide()).toHaveAttribute('data-color', 'error');
        rerender(<List />);
        expect(getGlide()).toHaveStyle({ opacity: 0 });
    });

    it('follows the pointer and the focus', () => {
        render(<List isFollowingPointer />);
        const list = screen.getByTestId('list');
        const over = (name: string) =>
            fireEvent.pointerOver(screen.getByText(name));
        over('One');
        expect(getGlide()).toHaveStyle({ opacity: 1 });
        over('Three');
        expect(getGlide()).toHaveStyle({ opacity: 0 });
        over('Two');
        expect(getGlide()).toHaveAttribute('data-color', 'error');
        fireEvent(list, new MouseEvent('pointerleave'));
        expect(getGlide()).toHaveStyle({ opacity: 0 });
        screen.getByText('One').focus();
        expect(getGlide()).toHaveStyle({ opacity: 1 });
        screen.getByText('One').blur();
        expect(getGlide()).toHaveStyle({ opacity: 0 });
    });
});
