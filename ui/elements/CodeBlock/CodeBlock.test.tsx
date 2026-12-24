import '@testing-library/jest-dom';

import { act, fireEvent, render, screen } from '@testing-library/react';
import React from 'react';

import CodeBlock from '.';

const mockClipboard = () => {
    const writeText = jest.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
        value: { writeText },
        configurable: true,
    });
    return writeText;
};

describe('CodeBlock', () => {
    it('shows the lines in a named region that takes focus', () => {
        render(<CodeBlock title="sum.js" code={'a\nb\n'} showLineNumbers />);
        const region = screen.getByRole('region', { name: 'sum.js' });
        expect(region).toHaveTextContent('1a 2b');
        expect(region).toHaveAttribute('tabindex', '0');
    });

    it('marks the highlighted lines', () => {
        const { container } = render(
            <CodeBlock code={'a\nb\nc'} highlightedLines={[2]} />
        );
        const marked = container.querySelectorAll('[data-highlighted]');
        expect(marked).toHaveLength(1);
        expect(marked[0]).toHaveTextContent('b');
    });

    it('copies all sections or the given text', async () => {
        const writeText = mockClipboard();
        const onCopy = jest.fn();
        const sections = [
            { code: 'one', label: 'Output' },
            { code: '' },
            { code: 'two', label: 'Errors', color: 'error' as const },
        ];
        const { rerender } = render(
            <CodeBlock sections={sections} onCopy={onCopy} />
        );
        await act(async () => {
            fireEvent.click(screen.getByRole('button'));
        });
        expect(writeText).toHaveBeenLastCalledWith('one\ntwo');
        expect(onCopy).toHaveBeenLastCalledWith(true);

        rerender(<CodeBlock sections={sections} copyText="all" />);
        await act(async () => {
            fireEvent.click(screen.getByRole('button'));
        });
        expect(writeText).toHaveBeenLastCalledWith('all');
    });

    it('shows the empty message without a copy button', () => {
        render(<CodeBlock code="" emptyStateMessage="No output" />);
        expect(screen.getByText('No output')).toBeVisible();
        expect(screen.queryByRole('button')).toBeNull();
    });

    it('takes an own renderer', () => {
        render(
            <CodeBlock
                code="a"
                renderCode={(code) => <mark>{code.toUpperCase()}</mark>}
            />
        );
        expect(screen.getByText('A').tagName).toBe('MARK');
    });
});
