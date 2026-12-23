import '@testing-library/jest-dom';

import { fireEvent, render, screen } from '@testing-library/react';
import React from 'react';

import Accordion from './Accordion';

describe('Accordion Component', () => {
    it('renders the correct title', () => {
        render(<Accordion title="Test Title">Test Content</Accordion>);
        expect(screen.getByText('Test Title')).toBeInTheDocument();
    });

    it('renders the correct children when expanded is true', () => {
        render(
            <Accordion title="Test Title" expanded>
                Test Content
            </Accordion>
        );
        expect(screen.getByText('Test Content')).toBeInTheDocument();
    });
    it('renders the correct children when expanded is false', () => {
        render(<Accordion title="Test Title">Test Content</Accordion>);
        expect(screen.queryByText('Test Content')).not.toBeInTheDocument();
    });

    it('toggles expanded state when clicked', async () => {
        render(<Accordion title="Test Title">Test Content</Accordion>);
        const titleElement = screen.getByText('Test Title');
        fireEvent.click(titleElement);
        expect(screen.getByText('Test Content')).toBeInTheDocument();
        fireEvent.click(titleElement);
        await new Promise((r) => setTimeout(r, 3000));
        expect(screen.queryByText('Test Content')).not.toBeInTheDocument();
    }, 5000);

    it('calls onToggle when expanded state changes', () => {
        const handleToggle = jest.fn();
        render(
            <Accordion title="Test Title" onToggle={handleToggle}>
                Test Content
            </Accordion>
        );
        const titleElement = screen.getByText('Test Title');
        fireEvent.click(titleElement);
        expect(handleToggle).toHaveBeenCalledWith(true);
        fireEvent.click(titleElement);
        expect(handleToggle).toHaveBeenCalledWith(false);
    });

    it('has a header that takes focus and tells its state', () => {
        render(<Accordion title="Test Title">Test Content</Accordion>);
        const header = screen.getByRole('button', { name: 'Test Title' });
        expect(header).toHaveAttribute('tabindex', '0');
        expect(header).toHaveAttribute('aria-expanded', 'false');
        expect(header).not.toHaveAttribute('aria-controls');
        fireEvent.click(header);
        expect(header).toHaveAttribute('aria-expanded', 'true');
        expect(
            document.getElementById(header.getAttribute('aria-controls'))
        ).toHaveTextContent('Test Content');
    });

    it.each(['Enter', ' '])('toggles with the key "%s"', (key) => {
        const handleToggle = jest.fn();
        render(
            <Accordion title="Test Title" onToggle={handleToggle}>
                Test Content
            </Accordion>
        );
        const header = screen.getByRole('button');
        expect(fireEvent.keyDown(header, { key })).toBe(false);
        expect(handleToggle.mock.calls).toEqual([[true]]);
        fireEvent.keyDown(header, { key });
        expect(handleToggle.mock.calls).toEqual([[true], [false]]);
    });

    it('ignores other keys and keys from a control in the header', () => {
        const handleToggle = jest.fn();
        render(
            <Accordion
                title={<input aria-label="name" />}
                onToggle={handleToggle}
            >
                Test Content
            </Accordion>
        );
        fireEvent.keyDown(screen.getByRole('button'), { key: 'a' });
        expect(
            fireEvent.keyDown(screen.getByLabelText('name'), { key: ' ' })
        ).toBe(true);
        expect(handleToggle).not.toHaveBeenCalled();
    });

    it('does not toggle when it is disabled', () => {
        const handleToggle = jest.fn();
        render(
            <Accordion title="Test Title" isDisabled onToggle={handleToggle}>
                Test Content
            </Accordion>
        );
        const header = screen.getByRole('button');
        expect(header).toHaveAttribute('aria-disabled', 'true');
        expect(header).toHaveAttribute('tabindex', '-1');
        fireEvent.click(header);
        fireEvent.keyDown(header, { key: 'Enter' });
        expect(handleToggle).not.toHaveBeenCalled();
        expect(screen.queryByText('Test Content')).not.toBeInTheDocument();
    });

    it('follows the expanded prop', () => {
        const { rerender } = render(
            <Accordion title="Test Title">Test Content</Accordion>
        );
        rerender(
            <Accordion title="Test Title" expanded>
                Test Content
            </Accordion>
        );
        expect(screen.getByText('Test Content')).toBeInTheDocument();
        expect(screen.getByRole('button')).toHaveAttribute(
            'aria-expanded',
            'true'
        );
    });

    it('gives each content its own id', () => {
        render(
            <>
                <Accordion title="One" expanded>
                    1
                </Accordion>
                <Accordion title="Two" expanded>
                    2
                </Accordion>
            </>
        );
        const [one, two] = screen.getAllByRole('button');
        expect(one.getAttribute('aria-controls')).not.toBe(
            two.getAttribute('aria-controls')
        );
    });
});
