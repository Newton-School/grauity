import '@testing-library/jest-dom';

import { act, fireEvent, render, screen } from '@testing-library/react';
import React from 'react';
import { renderToString } from 'react-dom/server';

import { ChatMessage, ChatThread } from '.';

let resizeCallbacks: (() => void)[] = [];
const disconnect = jest.fn();

class MockResizeObserver {
    constructor(callback: () => void) {
        resizeCallbacks.push(callback);
    }

    observe = jest.fn();

    disconnect = disconnect;
}

const setMetrics = (
    element: HTMLElement,
    metrics: { scrollHeight?: number; clientHeight?: number }
) => {
    Object.entries(metrics).forEach(([key, value]) => {
        Object.defineProperty(element, key, { value, configurable: true });
    });
};

const scrollTo = (element: HTMLElement, scrollTop: number) => {
    Object.assign(element, { scrollTop });
    fireEvent.scroll(element);
};

const grow = (element: HTMLElement, scrollHeight: number) => {
    setMetrics(element, { scrollHeight });
    act(() => resizeCallbacks.forEach((callback) => callback()));
};

const getJumpButton = () =>
    screen.queryByRole('button', { name: 'Jump to latest' });

const renderThread = () => {
    const view = render(
        <ChatThread>
            <ChatMessage sender="user">What is recursion?</ChatMessage>
            <ChatMessage sender="assistant" isStreaming>
                Recursion
            </ChatMessage>
        </ChatThread>
    );
    const log = screen.getByRole('log');
    setMetrics(log, { scrollHeight: 1000, clientHeight: 400 });
    scrollTo(log, 600);
    return { ...view, log };
};

describe('ChatThread', () => {
    beforeEach(() => {
        resizeCallbacks = [];
        disconnect.mockClear();
        Object.assign(window, { ResizeObserver: MockResizeObserver });
    });

    afterEach(() => {
        Reflect.deleteProperty(window, 'ResizeObserver');
    });

    it('renders a labelled, focusable log that is not live itself', () => {
        const { log } = renderThread();
        expect(log).toHaveAttribute('aria-label', 'Conversation');
        expect(log).toHaveAttribute('aria-live', 'off');
        expect(log).toHaveAttribute('tabindex', '0');
    });

    it('spreads DOM props on the root and forwards the ref', () => {
        const ref = React.createRef<HTMLDivElement>();
        render(
            <ChatThread
                ref={ref}
                id="thread"
                className="custom"
                style={{ height: 300 }}
                ariaLabel="Doubt chat"
            />
        );
        expect(ref.current).toHaveAttribute('id', 'thread');
        expect(ref.current).toHaveClass('custom');
        expect(ref.current).toHaveStyle('height: 300px');
        expect(screen.getByRole('log', { name: 'Doubt chat' })).toBeVisible();
    });

    it('follows new content while the reader is at the bottom', () => {
        const { log } = renderThread();
        grow(log, 1400);
        expect(log.scrollTop).toBe(1400);
        expect(getJumpButton()).not.toBeInTheDocument();
    });

    it('stops following when the reader scrolls up', () => {
        const { log } = renderThread();
        scrollTo(log, 300);
        grow(log, 1400);
        expect(log.scrollTop).toBe(300);
        expect(getJumpButton()).toBeInTheDocument();
    });

    it('releases on a small upward scroll without a jump button yet', () => {
        const { log } = renderThread();
        scrollTo(log, 590);
        expect(getJumpButton()).not.toBeInTheDocument();
        grow(log, 1400);
        expect(log.scrollTop).toBe(590);
        expect(getJumpButton()).toBeInTheDocument();
    });

    it('keeps following when content grows before the scroll event', () => {
        const { log } = renderThread();
        setMetrics(log, { scrollHeight: 1200 });
        fireEvent.scroll(log);
        grow(log, 1300);
        expect(log.scrollTop).toBe(1300);
    });

    it('follows again when the reader scrolls back near the bottom', () => {
        const { log } = renderThread();
        scrollTo(log, 300);
        scrollTo(log, 580);
        expect(getJumpButton()).not.toBeInTheDocument();
        grow(log, 1400);
        expect(log.scrollTop).toBe(1400);
    });

    it('jumps to the latest message and moves focus to the log', () => {
        const { log } = renderThread();
        scrollTo(log, 100);
        fireEvent.click(getJumpButton());
        expect(log.scrollTop).toBe(1000);
        expect(getJumpButton()).not.toBeInTheDocument();
        expect(log).toHaveFocus();
        grow(log, 1500);
        expect(log.scrollTop).toBe(1500);
    });

    it('scrolls to the latest message when the user sends one', () => {
        const { log, rerender } = renderThread();
        scrollTo(log, 100);
        rerender(
            <ChatThread>
                <ChatMessage sender="user">What is recursion?</ChatMessage>
                <ChatMessage sender="assistant">Recursion is</ChatMessage>
                <ChatMessage sender="user">Show an example</ChatMessage>
            </ChatThread>
        );
        expect(log.scrollTop).toBe(1000);
        expect(getJumpButton()).not.toBeInTheDocument();
    });

    it('scrolls when the user message comes with an empty answer', () => {
        const { log, rerender } = renderThread();
        scrollTo(log, 100);
        rerender(
            <ChatThread>
                <ChatMessage sender="user">What is recursion?</ChatMessage>
                <ChatMessage sender="assistant">Recursion is</ChatMessage>
                <ChatMessage sender="user">Show an example</ChatMessage>
                <ChatMessage sender="assistant" isStreaming />
            </ChatThread>
        );
        expect(log.scrollTop).toBe(1000);
        expect(getJumpButton()).not.toBeInTheDocument();
    });

    it('does not move when the first user message loads above', () => {
        const welcome = (
            <ChatMessage key="welcome" sender="assistant">
                Welcome back
            </ChatMessage>
        );
        const { rerender } = render(<ChatThread>{[welcome]}</ChatThread>);
        const log = screen.getByRole('log');
        setMetrics(log, { scrollHeight: 1000, clientHeight: 400 });
        scrollTo(log, 600);
        scrollTo(log, 100);
        rerender(
            <ChatThread>
                {[
                    <ChatMessage key="old" sender="user">
                        Older question
                    </ChatMessage>,
                    welcome,
                ]}
            </ChatThread>
        );
        expect(log.scrollTop).toBe(100);
    });

    it('does not move or announce when older messages load above', () => {
        const latest = [
            <ChatMessage key="question" sender="user">
                What is recursion?
            </ChatMessage>,
            <ChatMessage key="answer" sender="assistant">
                A function that calls itself.
            </ChatMessage>,
        ];
        const { rerender } = render(<ChatThread>{latest}</ChatThread>);
        const log = screen.getByRole('log');
        setMetrics(log, { scrollHeight: 1000, clientHeight: 400 });
        scrollTo(log, 600);
        scrollTo(log, 100);
        rerender(
            <ChatThread>
                {[
                    <ChatMessage key="old-question" sender="user">
                        Older question
                    </ChatMessage>,
                    <ChatMessage key="old-answer" sender="assistant">
                        Older answer
                    </ChatMessage>,
                    ...latest,
                ]}
            </ChatThread>
        );
        expect(log.scrollTop).toBe(100);
        expect(screen.getByRole('status')).toBeEmptyDOMElement();
    });

    it('works without ResizeObserver', () => {
        Reflect.deleteProperty(window, 'ResizeObserver');
        expect(() => renderThread()).not.toThrow();
    });

    it('disconnects the observer on unmount', () => {
        const { unmount } = renderThread();
        unmount();
        expect(disconnect).toHaveBeenCalledTimes(1);
    });

    it('renders on the server', () => {
        expect(
            renderToString(
                <ChatThread>
                    <ChatMessage sender="assistant">Hello</ChatMessage>
                </ChatThread>
            )
        ).toContain('Hello');
    });
});

describe('ChatThread announcements', () => {
    const question = <ChatMessage sender="user">What is a stack?</ChatMessage>;

    it('announces an answer only after it stops streaming', () => {
        const { rerender } = render(
            <ChatThread>
                {question}
                <ChatMessage sender="assistant" isStreaming>
                    A stack
                </ChatMessage>
            </ChatThread>
        );
        const status = screen.getByRole('status');
        expect(status).toBeEmptyDOMElement();
        rerender(
            <ChatThread>
                {question}
                <ChatMessage sender="assistant" isStreaming>
                    A stack is last in,
                </ChatMessage>
            </ChatThread>
        );
        expect(status).toBeEmptyDOMElement();
        rerender(
            <ChatThread>
                {question}
                <ChatMessage sender="assistant">
                    A stack is last in, first out.
                </ChatMessage>
            </ChatThread>
        );
        expect(status).toHaveTextContent('A stack is last in, first out.');
    });

    it('stays silent for messages that exist on first render', () => {
        render(
            <ChatThread>
                {question}
                <ChatMessage sender="assistant">Saved answer</ChatMessage>
            </ChatThread>
        );
        expect(screen.getByRole('status')).toBeEmptyDOMElement();
    });

    it('stays silent when saved history loads into an empty thread', () => {
        const { rerender } = render(<ChatThread />);
        rerender(
            <ChatThread>
                {question}
                <ChatMessage sender="assistant">Saved answer</ChatMessage>
            </ChatThread>
        );
        expect(screen.getByRole('status')).toBeEmptyDOMElement();
    });

    it('announces a complete answer that is added at the end', () => {
        const { rerender } = render(<ChatThread>{question}</ChatThread>);
        rerender(
            <ChatThread>
                {question}
                <ChatMessage sender="assistant">
                    Last in, first out.
                </ChatMessage>
            </ChatThread>
        );
        expect(screen.getByRole('status')).toHaveTextContent(
            'Last in, first out.'
        );
    });

    it('does not announce a failed answer as finished', () => {
        const { rerender } = render(
            <ChatThread>
                {question}
                <ChatMessage sender="assistant" isStreaming>
                    A stack
                </ChatMessage>
            </ChatThread>
        );
        rerender(
            <ChatThread>
                {question}
                <ChatMessage sender="assistant" errorMessage="Connection lost">
                    A stack
                </ChatMessage>
            </ChatThread>
        );
        expect(screen.getByRole('status')).toBeEmptyDOMElement();
        expect(screen.getByRole('alert')).toHaveTextContent('Connection lost');
    });

    it('announces the same text again as a new node', () => {
        const thread = (isStreaming: boolean) => (
            <ChatThread>
                {question}
                <ChatMessage sender="assistant" isStreaming={isStreaming}>
                    Yes
                </ChatMessage>
            </ChatThread>
        );
        const { rerender } = render(thread(true));
        rerender(thread(false));
        const first = screen.getByRole('status').firstChild;
        rerender(thread(true));
        rerender(thread(false));
        expect(screen.getByRole('status')).toHaveTextContent('Yes');
        expect(screen.getByRole('status').firstChild).not.toBe(first);
    });
});
