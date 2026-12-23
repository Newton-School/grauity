import '@testing-library/jest-dom';

import { fireEvent, render, screen } from '@testing-library/react';
import React from 'react';
import { renderToString } from 'react-dom/server';

import HintLadder, { HintLadderProps } from '.';

const hints: HintLadderProps['hints'] = [
    { content: 'Think about what you have already seen.' },
    { title: 'Data structure', content: 'A hash map helps.', cost: '5 XP' },
];

const solution = {
    content: <pre>return [seen[need], i]</pre>,
    confirmMessage: 'You get no points if you open the solution.',
};

const setup = (props: Partial<HintLadderProps> = {}) => {
    const onReveal = jest.fn();
    const view = render(
        <HintLadder hints={hints} onReveal={onReveal} {...props} />
    );
    return { ...view, onReveal };
};

const click = (name: string) =>
    fireEvent.click(screen.getByRole('button', { name }));

describe('HintLadder', () => {
    it('starts closed and opens one hint at a time', () => {
        const { onReveal } = setup();
        expect(screen.getByText('0 of 2 used')).toBeInTheDocument();
        expect(screen.queryByRole('list')).not.toBeInTheDocument();
        expect(screen.getAllByRole('button')).toHaveLength(1);

        click('Show hint 1');
        expect(onReveal).toHaveBeenCalledTimes(1);
        expect(onReveal).toHaveBeenLastCalledWith(1);
        expect(screen.getByText('1 of 2 used')).toBeInTheDocument();
        expect(screen.getAllByRole('listitem')).toHaveLength(1);
        expect(screen.queryByText('A hash map helps.')).not.toBeInTheDocument();

        click('Show hint 2 (5 XP)');
        expect(onReveal).toHaveBeenLastCalledWith(2);
        expect(screen.getByText('Hint 2: Data structure')).toBeInTheDocument();
        expect(screen.queryByRole('button')).not.toBeInTheDocument();
    });

    it('moves focus to the new hint', () => {
        setup();
        click('Show hint 1');
        expect(screen.getAllByRole('listitem')[0]).toHaveFocus();
        click('Show hint 2 (5 XP)');
        expect(screen.getAllByRole('listitem')[1]).toHaveFocus();
    });

    it('asks before it opens a step with a confirm message', () => {
        const { onReveal } = setup({ solution, defaultRevealedCount: 2 });
        click('Show the solution');
        expect(onReveal).not.toHaveBeenCalled();
        const confirm = screen.getByRole('group', {
            name: 'You get no points if you open the solution.',
        });
        expect(confirm).toHaveFocus();
        expect(screen.queryByText(/seen\[need\]/)).not.toBeInTheDocument();
        click('Show the solution');
        expect(onReveal).toHaveBeenCalledTimes(1);
        expect(onReveal).toHaveBeenCalledWith(3);
        expect(screen.getByText(/seen\[need\]/)).toBeInTheDocument();
        expect(screen.getByText('2 of 2 used')).toBeInTheDocument();
        expect(screen.queryByRole('group')).not.toBeInTheDocument();
    });

    it.each([
        ['the cancel button', () => click('Cancel')],
        ['Escape', () => fireEvent.keyDown(document, { key: 'Escape' })],
    ])('cancels with %s and returns focus', (_, cancel) => {
        const { onReveal } = setup({ hints: [], solution });
        click('Show the solution');
        cancel();
        expect(onReveal).not.toHaveBeenCalled();
        expect(screen.queryByRole('group')).not.toBeInTheDocument();
        expect(
            screen.getByRole('button', { name: 'Show the solution' })
        ).toHaveFocus();
    });

    it('waits for the parent when controlled, then moves focus once', () => {
        const { onReveal, rerender } = setup({ revealedCount: 0 });
        click('Show hint 1');
        expect(onReveal).toHaveBeenCalledWith(1);
        expect(screen.queryByRole('list')).not.toBeInTheDocument();
        rerender(<HintLadder hints={hints} revealedCount={0} isLoading />);
        expect(screen.getByRole('button')).toBeDisabled();
        rerender(<HintLadder hints={hints} revealedCount={1} />);
        expect(screen.getByRole('listitem')).toHaveFocus();
        screen.getByRole('button').focus();
        rerender(<HintLadder hints={hints} revealedCount={2} />);
        expect(screen.getAllByRole('listitem')[1]).not.toHaveFocus();
    });

    it('does not take focus on first render', () => {
        setup({ defaultRevealedCount: 1 });
        expect(document.body).toHaveFocus();
    });

    it.each([{ isDisabled: true }, { isLoading: true }])(
        'does not reveal when %j',
        (props) => {
            const { onReveal } = setup(props);
            const button = screen.getByRole('button');
            expect(button).toBeDisabled();
            fireEvent.click(button);
            expect(onReveal).not.toHaveBeenCalled();
        }
    );

    it.each([
        [-4, 0],
        [99, 3],
    ])('clamps a count of %i to %i items', (count, expected) => {
        setup({ solution, revealedCount: count });
        expect(screen.queryAllByRole('listitem')).toHaveLength(expected);
    });

    it('renders nothing without steps', () => {
        const { container, rerender } = setup({ hints: [] });
        expect(container).toBeEmptyDOMElement();
        rerender(<HintLadder hints={null} />);
        expect(container).toBeEmptyDOMElement();
    });

    it('stops listening for Escape after unmount', () => {
        const { unmount } = setup({ hints: [], solution });
        click('Show the solution');
        unmount();
        expect(() =>
            fireEvent.keyDown(document, { key: 'Escape' })
        ).not.toThrow();
    });

    it('forwards the ref, spreads DOM props and renders on the server', () => {
        const ref = React.createRef<HTMLDivElement>();
        render(<HintLadder ref={ref} hints={hints} id="hints" />);
        expect(ref.current).toHaveAttribute('id', 'hints');
        expect(
            renderToString(
                <HintLadder hints={hints} defaultRevealedCount={1} />
            )
        ).toContain('Think about what you have already seen.');
    });
});
