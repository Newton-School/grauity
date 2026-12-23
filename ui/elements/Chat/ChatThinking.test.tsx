import '@testing-library/jest-dom';

import { fireEvent, render, screen } from '@testing-library/react';
import React from 'react';
import { renderToString } from 'react-dom/server';

import { ChatThinking, ChatThinkingStep } from '.';

const steps: ChatThinkingStep[] = [
    { id: 'read', label: 'Read the question', status: 'done' },
    { id: 'search', label: 'Search the notes', status: 'active' },
    { id: 'run', label: 'Run the code', status: 'failed' },
    { id: 'write', label: 'Write the answer', status: 'pending' },
];

describe('ChatThinking', () => {
    it('announces the label but not the elapsed time', () => {
        render(<ChatThinking elapsedSeconds={12} />);
        expect(screen.getByRole('status')).toHaveTextContent(/^Thinking$/);
        expect(screen.getByText('12s')).toBeInTheDocument();
        expect(screen.queryByRole('button')).not.toBeInTheDocument();
    });

    it('is silent when it is not active', () => {
        render(<ChatThinking label="Thought for 12s" isActive={false} />);
        expect(screen.getByRole('status')).toBeEmptyDOMElement();
        expect(screen.getByText('Thought for 12s')).toBeInTheDocument();
    });

    it.each([
        [0, '0s'],
        [59.9, '59s'],
        [65, '1m 5s'],
        [-3, '0s'],
    ])('formats %s seconds as %s', (elapsedSeconds, text) => {
        render(<ChatThinking elapsedSeconds={elapsedSeconds} />);
        expect(screen.getByText(text)).toBeInTheDocument();
    });

    it('opens and closes the step list', () => {
        const onToggle = jest.fn();
        render(<ChatThinking steps={steps} onToggle={onToggle} />);
        const toggle = screen.getByRole('button', { name: 'Thinking' });
        expect(toggle).toHaveAttribute('aria-expanded', 'false');
        expect(toggle).not.toHaveAttribute('aria-controls');
        expect(screen.queryByRole('list')).not.toBeInTheDocument();

        fireEvent.click(toggle);
        expect(onToggle).toHaveBeenCalledTimes(1);
        expect(onToggle).toHaveBeenLastCalledWith(true);
        expect(toggle).toHaveAttribute('aria-expanded', 'true');
        expect(toggle).toHaveAttribute(
            'aria-controls',
            screen.getByRole('list').id
        );

        fireEvent.click(toggle);
        expect(onToggle).toHaveBeenLastCalledWith(false);
        expect(screen.queryByRole('list')).not.toBeInTheDocument();
    });

    it('gives each step status as text', () => {
        render(<ChatThinking steps={steps} defaultOpen />);
        expect(
            screen.getAllByRole('listitem').map((item) => item.textContent)
        ).toEqual([
            'Read the question, Done',
            'Search the notes, In progress',
            'Run the code, Failed',
            'Write the answer, Not started',
        ]);
    });

    it('supports controlled use', () => {
        const onToggle = jest.fn();
        const { rerender } = render(
            <ChatThinking steps={steps} isOpen={false} onToggle={onToggle} />
        );
        fireEvent.click(screen.getByRole('button'));
        expect(onToggle).toHaveBeenCalledWith(true);
        expect(screen.queryByRole('list')).not.toBeInTheDocument();
        rerender(<ChatThinking steps={steps} isOpen onToggle={onToggle} />);
        expect(screen.getByRole('list')).toBeInTheDocument();
    });

    it('shows no toggle for an empty step list', () => {
        render(<ChatThinking steps={[]} defaultOpen />);
        expect(screen.queryByRole('button')).not.toBeInTheDocument();
        expect(screen.queryByRole('list')).not.toBeInTheDocument();
    });

    it('spreads DOM props, forwards the ref and renders on the server', () => {
        const ref = React.createRef<HTMLDivElement>();
        render(<ChatThinking ref={ref} id="thinking" />);
        expect(ref.current).toHaveAttribute('id', 'thinking');
        expect(
            renderToString(<ChatThinking steps={steps} defaultOpen />)
        ).toContain('Read the question');
    });
});
