import '@testing-library/jest-dom';

import { act, fireEvent, render, screen } from '@testing-library/react';
import React from 'react';
import { renderToString } from 'react-dom/server';

import { ConsoleOutput } from '.';

const writeText = jest.fn();

const clickCopy = async (name = 'Copy output') => {
    await act(async () => {
        fireEvent.click(screen.getByRole('button', { name }));
    });
};

describe('ConsoleOutput', () => {
    beforeEach(() => {
        jest.useFakeTimers();
        writeText.mockReset().mockResolvedValue(undefined);
        Object.assign(navigator, { clipboard: { writeText } });
    });

    afterEach(() => {
        jest.useRealTimers();
        Reflect.deleteProperty(navigator, 'clipboard');
    });

    it('shows stdout and a labelled stderr in a focusable region', () => {
        render(<ConsoleOutput stdout="Hello" stderr="TypeError: x" />);
        const region = screen.getByRole('region', { name: 'Console output' });
        expect(region).toHaveAttribute('tabindex', '0');
        expect(region).toHaveTextContent('HelloErrorsTypeError: x');
        expect(screen.getByText('Hello').tagName).toBe('PRE');
    });

    it('shows no error title without stderr', () => {
        render(<ConsoleOutput stdout="Hello" stderr="" />);
        expect(screen.queryByText('Errors')).not.toBeInTheDocument();
    });

    it('copies both streams, confirms it, then resets', async () => {
        render(<ConsoleOutput stdout="Hello" stderr="TypeError: x" />);
        await clickCopy();
        expect(writeText).toHaveBeenCalledTimes(1);
        expect(writeText).toHaveBeenCalledWith('Hello\nTypeError: x');
        expect(
            screen.getByRole('button', { name: 'Copied' })
        ).toBeInTheDocument();
        expect(screen.getByRole('status')).toHaveTextContent('Output copied');
        act(() => {
            jest.advanceTimersByTime(2000);
        });
        expect(
            screen.getByRole('button', { name: 'Copy output' })
        ).toBeInTheDocument();
        expect(screen.getByRole('status')).toBeEmptyDOMElement();
    });

    it('announces a failed copy', async () => {
        writeText.mockRejectedValue(new Error('denied'));
        render(<ConsoleOutput stdout="Hello" />);
        await clickCopy();
        expect(screen.getByRole('status')).toHaveTextContent(
            'Could not copy the output'
        );
    });

    it('shows an empty message and no copy button without output', () => {
        render(<ConsoleOutput emptyMessage="Run your code" />);
        expect(screen.getByText('Run your code')).toBeInTheDocument();
        expect(screen.queryByRole('button')).not.toBeInTheDocument();
        expect(screen.queryByRole('region')).not.toBeInTheDocument();
    });

    it('forwards the ref, spreads DOM props and renders on the server', () => {
        const ref = React.createRef<HTMLDivElement>();
        render(<ConsoleOutput ref={ref} id="console" title="Output" />);
        expect(ref.current).toHaveAttribute('id', 'console');
        expect(renderToString(<ConsoleOutput stdout="Hi" />)).toContain('Hi');
    });
});
