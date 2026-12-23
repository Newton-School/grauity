import '@testing-library/jest-dom';

import { fireEvent, render, screen } from '@testing-library/react';
import React from 'react';
import { renderToString } from 'react-dom/server';

import { ChatMessage } from '.';

describe('ChatMessage', () => {
    it.each([
        ['user', 'You'],
        ['assistant', 'Assistant'],
        ['system', 'System'],
    ] as const)('labels a %s message as %s', (sender, label) => {
        render(<ChatMessage sender={sender}>Hello</ChatMessage>);
        expect(screen.getByRole('article', { name: label })).toHaveTextContent(
            'Hello'
        );
    });

    it('accepts any node, an avatar, a custom label and DOM props', () => {
        const ref = React.createRef<HTMLElement>();
        render(
            <ChatMessage
                ref={ref}
                sender="assistant"
                ariaLabel="Newton tutor"
                avatar={<img alt="Tutor" src="tutor.png" />}
                id="message-1"
                className="custom"
            >
                <pre>const a = 1;</pre>
            </ChatMessage>
        );
        const message = screen.getByRole('article', { name: 'Newton tutor' });
        expect(ref.current).toBe(message);
        expect(message).toHaveAttribute('id', 'message-1');
        expect(message).toHaveClass('custom');
        expect(screen.getByRole('img', { name: 'Tutor' })).toBeInTheDocument();
        expect(screen.getByText('const a = 1;').tagName).toBe('PRE');
    });

    it('keeps line breaks of plain text only', () => {
        const { rerender } = render(
            <ChatMessage sender="user">{'line 1\nline 2'}</ChatMessage>
        );
        expect(screen.getByText(/line 1/)).toHaveStyle('white-space: pre-wrap');
        rerender(
            <ChatMessage sender="user">
                <p>block</p>
            </ChatMessage>
        );
        expect(screen.getByText('block').parentElement).not.toHaveStyle(
            'white-space: pre-wrap'
        );
    });

    it('is busy and hides actions while it streams', () => {
        const { rerender } = render(
            <ChatMessage
                sender="assistant"
                isStreaming
                actions={<button type="button">Copy</button>}
            >
                Part
            </ChatMessage>
        );
        expect(screen.getByRole('article')).toHaveAttribute(
            'aria-busy',
            'true'
        );
        expect(screen.queryByRole('button')).not.toBeInTheDocument();
        rerender(
            <ChatMessage
                sender="assistant"
                actions={<button type="button">Copy</button>}
            >
                Part two
            </ChatMessage>
        );
        expect(screen.getByRole('article')).toHaveAttribute(
            'aria-busy',
            'false'
        );
        expect(
            screen.getByRole('button', { name: 'Copy' })
        ).toBeInTheDocument();
    });

    it('shows the error with a retry button and keeps the text', () => {
        const onRetry = jest.fn();
        render(
            <ChatMessage
                sender="user"
                errorMessage="Message was not sent"
                onRetry={onRetry}
            >
                My draft
            </ChatMessage>
        );
        expect(screen.getByText('My draft')).toBeInTheDocument();
        expect(screen.getByRole('alert')).toHaveTextContent(
            'Message was not sent'
        );
        fireEvent.click(screen.getByRole('button', { name: 'Retry' }));
        expect(onRetry).toHaveBeenCalledTimes(1);
        expect(onRetry).toHaveBeenCalledWith();
    });

    it('shows no retry button without onRetry', () => {
        render(<ChatMessage sender="user" errorMessage="Not sent" />);
        expect(screen.queryByRole('button')).not.toBeInTheDocument();
    });

    it('renders with null content', () => {
        render(<ChatMessage sender="assistant">{null}</ChatMessage>);
        expect(screen.getByRole('article')).toHaveTextContent('');
    });

    it('renders on the server', () => {
        expect(
            renderToString(
                <ChatMessage sender="assistant" isStreaming>
                    Hi
                </ChatMessage>
            )
        ).toContain('aria-busy="true"');
    });
});
