import '@testing-library/jest-dom';

import { act, fireEvent, render, screen } from '@testing-library/react';
import React from 'react';
import { renderToString } from 'react-dom/server';

import CopyButton from './CopyButton';

const writeText = jest.fn();

const clickAndSettle = async (button = screen.getByRole('button')) => {
    await act(async () => {
        fireEvent.click(button);
    });
};

describe('CopyButton', () => {
    beforeEach(() => {
        jest.useFakeTimers();
        writeText.mockReset().mockResolvedValue(undefined);
        Object.assign(navigator, { clipboard: { writeText } });
    });

    afterEach(() => {
        jest.useRealTimers();
        Object.assign(navigator, { clipboard: undefined });
    });

    it('renders a copy button and says nothing at first', () => {
        const { container } = render(<CopyButton text="NS-2041" />);
        const button = screen.getByRole('button', { name: 'Copy' });

        expect(button).toHaveAttribute('type', 'button');
        expect(
            container.querySelector('.grauity-icon-copy')
        ).toBeInTheDocument();
        expect(screen.getByRole('status')).toBeEmptyDOMElement();
        expect(writeText).not.toHaveBeenCalled();
    });

    it('copies the text, shows and announces it, then resets', async () => {
        const handleCopy = jest.fn();
        const { container } = render(
            <CopyButton text="NS-2041" onCopy={handleCopy} />
        );
        await clickAndSettle();

        expect(writeText).toHaveBeenCalledTimes(1);
        expect(writeText).toHaveBeenCalledWith('NS-2041');
        expect(handleCopy).toHaveBeenCalledTimes(1);
        expect(handleCopy).toHaveBeenCalledWith(true);
        expect(screen.getByRole('button')).toHaveTextContent('Copied');
        expect(screen.getByRole('status')).toHaveTextContent('Copied');
        expect(
            container.querySelector('.grauity-icon-check')
        ).toBeInTheDocument();

        act(() => {
            jest.advanceTimersByTime(2000);
        });
        expect(screen.getByRole('button')).toHaveTextContent('Copy');
        expect(screen.getByRole('status')).toBeEmptyDOMElement();
    });

    it('shows and announces a failed copy, then recovers', async () => {
        const handleCopy = jest.fn();
        writeText.mockRejectedValueOnce(new Error('denied'));
        const { container } = render(
            <CopyButton text="NS-2041" onCopy={handleCopy} />
        );
        await clickAndSettle();

        expect(handleCopy).toHaveBeenLastCalledWith(false);
        expect(screen.getByRole('button')).toHaveTextContent('Could not copy');
        expect(screen.getByRole('status')).toHaveTextContent('Could not copy');
        expect(
            container.querySelector('.grauity-icon-exclamation-circle')
        ).toBeInTheDocument();

        await clickAndSettle();
        expect(handleCopy).toHaveBeenLastCalledWith(true);
        expect(screen.getByRole('status')).toHaveTextContent('Copied');
    });

    it('fails without an error when the browser has no clipboard', async () => {
        Object.assign(navigator, { clipboard: undefined });
        render(<CopyButton text="NS-2041" />);
        await clickAndSettle();

        expect(screen.getByRole('status')).toHaveTextContent('Could not copy');
    });

    it('shows the failure when a copy fails right after a success', async () => {
        render(<CopyButton text="NS-2041" />);
        await clickAndSettle();
        writeText.mockRejectedValueOnce(new Error('denied'));
        await clickAndSettle();

        expect(screen.getByRole('button')).toHaveTextContent('Could not copy');
    });

    it('uses custom labels', async () => {
        render(
            <CopyButton
                text="https://newtonschool.co"
                label="Copy link"
                copiedLabel="Link copied"
            />
        );
        await clickAndSettle(screen.getByRole('button', { name: 'Copy link' }));
        expect(screen.getByRole('button')).toHaveTextContent('Link copied');
    });

    it('keeps a stable name when it is icon only', async () => {
        render(<CopyButton text="NS-2041" isIconOnly label="Copy ID" />);
        const button = screen.getByRole('button', { name: 'Copy ID' });

        expect(button).toHaveTextContent('');
        expect(button).toHaveAttribute('title', 'Copy ID');
        await clickAndSettle(button);
        expect(button).toHaveAccessibleName('Copy ID');
        expect(button).toHaveAttribute('title', 'Copied');
        expect(screen.getByRole('status')).toHaveTextContent('Copied');
    });

    it('uses ariaLabel in both forms', () => {
        const { rerender } = render(
            <CopyButton text="a" ariaLabel="Copy the student ID" />
        );
        expect(
            screen.getByRole('button', { name: 'Copy the student ID' })
        ).toBeInTheDocument();
        rerender(
            <CopyButton text="a" ariaLabel="Copy the student ID" isIconOnly />
        );
        expect(
            screen.getByRole('button', { name: 'Copy the student ID' })
        ).toBeInTheDocument();
    });

    it('does not copy when it is disabled', async () => {
        const handleCopy = jest.fn();
        render(<CopyButton text="NS-2041" isDisabled onCopy={handleCopy} />);

        expect(screen.getByRole('button')).toBeDisabled();
        await clickAndSettle();
        expect(writeText).not.toHaveBeenCalled();
        expect(handleCopy).not.toHaveBeenCalled();
    });

    it('copies an empty text', async () => {
        render(<CopyButton text="" />);
        await clickAndSettle();
        expect(writeText).toHaveBeenCalledWith('');
    });

    it('clears its timer when it unmounts', async () => {
        const { unmount } = render(<CopyButton text="NS-2041" />);
        await clickAndSettle();
        expect(jest.getTimerCount()).toBe(1);
        unmount();
        expect(jest.getTimerCount()).toBe(0);
    });

    it.each([[false], [true]])(
        'forwards the ref and DOM props with isIconOnly=%p',
        (isIconOnly) => {
            const ref = React.createRef<HTMLButtonElement>();
            render(
                <CopyButton
                    ref={ref}
                    text="NS-2041"
                    isIconOnly={isIconOnly}
                    id="copy"
                    className="custom"
                    style={{ margin: 4 }}
                />
            );
            const button = screen.getByRole('button');

            expect(ref.current).toBe(button);
            expect(button).toHaveAttribute('id', 'copy');
            expect(button).toHaveClass('custom');
            expect(button).toHaveStyle('margin: 4px');
        }
    );

    it('renders on the server', () => {
        expect(renderToString(<CopyButton text="NS-2041" />)).toContain('Copy');
    });
});
