import '@testing-library/jest-dom';

import { fireEvent, render, screen } from '@testing-library/react';
import React from 'react';
import { renderToString } from 'react-dom/server';

import { ChatSource, ChatSources, ChatSuggestions } from '.';

const sources: ChatSource[] = [
    {
        id: 'mdn',
        title: 'Array.prototype.map()',
        url: 'https://www.developer.mozilla.org/map',
        description: 'Reference page',
    },
    { id: 'lesson', title: 'Lesson 4', url: '/lessons/4' },
];

describe('ChatSources', () => {
    it('renders a numbered list of links', () => {
        render(<ChatSources sources={sources} />);
        expect(
            screen.getByRole('region', { name: 'Sources' })
        ).toBeInTheDocument();
        expect(screen.getAllByRole('listitem')).toHaveLength(2);
        const link = screen.getByRole('link', {
            name: 'Array.prototype.map() (opens in a new tab)',
        });
        expect(link).toHaveAttribute(
            'href',
            'https://www.developer.mozilla.org/map'
        );
        expect(link).toHaveAttribute('target', '_blank');
        expect(link).toHaveAttribute('rel', 'noopener noreferrer');
        expect(screen.getByText('1')).toBeInTheDocument();
        expect(screen.getByText('2')).toBeInTheDocument();
        expect(screen.getByText('developer.mozilla.org')).toBeInTheDocument();
        expect(screen.getByText('Reference page')).toBeInTheDocument();
        expect(screen.queryByText('relative.invalid')).not.toBeInTheDocument();
    });

    it('calls onSourceClick once with the source and index', () => {
        const onSourceClick = jest.fn();
        render(<ChatSources sources={sources} onSourceClick={onSourceClick} />);
        fireEvent.click(screen.getByRole('link', { name: /Lesson 4/ }));
        expect(onSourceClick).toHaveBeenCalledTimes(1);
        expect(onSourceClick).toHaveBeenCalledWith(sources[1], 1);
    });

    it.each([
        ['javascript', 'alert(1)'].join(':'),
        ' java\nscript:alert(1)',
        'data:text/html,hi',
        'http://',
    ])('shows an unsafe or broken url as text: %s', (url) => {
        render(<ChatSources sources={[{ title: 'Bad', url }]} />);
        expect(screen.getByText('Bad')).toBeInTheDocument();
        expect(screen.queryByRole('link')).not.toBeInTheDocument();
    });

    it('renders nothing for an empty or missing list', () => {
        const { container, rerender } = render(<ChatSources sources={[]} />);
        expect(container).toBeEmptyDOMElement();
        rerender(<ChatSources sources={null} />);
        expect(container).toBeEmptyDOMElement();
    });

    it('renders on the server', () => {
        expect(renderToString(<ChatSources sources={sources} />)).toContain(
            'Lesson 4'
        );
    });
});

describe('ChatSuggestions', () => {
    const suggestions = [
        { label: 'Explain with an example', icon: 'bulb' as const },
        { label: 'Give me a hint' },
    ];

    it('renders each suggestion as a button and reports the choice', () => {
        const onSelect = jest.fn();
        render(
            <ChatSuggestions suggestions={suggestions} onSelect={onSelect} />
        );
        expect(
            screen.getByRole('list', { name: 'Suggestions' })
        ).toBeInTheDocument();
        fireEvent.click(screen.getByRole('button', { name: 'Give me a hint' }));
        expect(onSelect).toHaveBeenCalledTimes(1);
        expect(onSelect).toHaveBeenCalledWith(suggestions[1], 1);
    });

    it('does not report a choice when disabled', () => {
        const onSelect = jest.fn();
        render(
            <ChatSuggestions
                suggestions={suggestions}
                onSelect={onSelect}
                isDisabled
            />
        );
        screen.getAllByRole('button').forEach((button) => {
            expect(button).toBeDisabled();
            fireEvent.click(button);
        });
        expect(onSelect).not.toHaveBeenCalled();
    });

    it('renders nothing for an empty list', () => {
        const { container } = render(
            <ChatSuggestions suggestions={[]} onSelect={jest.fn()} />
        );
        expect(container).toBeEmptyDOMElement();
    });

    it('renders on the server', () => {
        expect(
            renderToString(
                <ChatSuggestions
                    suggestions={suggestions}
                    onSelect={jest.fn()}
                />
            )
        ).toContain('Give me a hint');
    });
});
