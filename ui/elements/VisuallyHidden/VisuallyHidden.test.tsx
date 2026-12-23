import '@testing-library/jest-dom';

import { render, screen } from '@testing-library/react';
import React from 'react';
import { renderToString } from 'react-dom/server';

import VisuallyHidden from './VisuallyHidden';

describe('VisuallyHidden', () => {
    it('hides text visually but keeps it in the accessibility tree', () => {
        render(
            <button type="button">
                <VisuallyHidden>Close dialog</VisuallyHidden>
            </button>
        );
        const text = screen.getByText('Close dialog');

        expect(text.tagName).toBe('SPAN');
        expect(text).toHaveStyle('position: absolute');
        expect(text).toHaveStyle('width: 1px');
        expect(text).toHaveStyle('overflow: hidden');
        expect(
            screen.getByRole('button', { name: 'Close dialog' })
        ).toBeInTheDocument();
    });

    it('renders as another element', () => {
        render(<VisuallyHidden as="h2">Results</VisuallyHidden>);
        expect(
            screen.getByRole('heading', { level: 2, name: 'Results' })
        ).toBeInTheDocument();
    });

    it('shows a focusable element while it has focus', () => {
        render(
            <VisuallyHidden as="a" href="#main" isFocusable>
                Skip to content
            </VisuallyHidden>
        );
        const link = screen.getByRole('link', { name: 'Skip to content' });

        expect(link).toHaveAttribute('href', '#main');
        expect(link).toHaveStyle('position: absolute');
        link.focus();
        expect(link).toHaveFocus();
        expect(link).not.toHaveStyle('position: absolute');
        link.blur();
        expect(link).toHaveStyle('position: absolute');
    });

    it('stays hidden on focus without isFocusable', () => {
        render(
            <VisuallyHidden as="a" href="#main">
                Skip to content
            </VisuallyHidden>
        );
        const link = screen.getByRole('link');

        link.focus();
        expect(link).toHaveStyle('position: absolute');
    });

    it('forwards the ref and DOM props', () => {
        const ref = React.createRef<HTMLElement>();
        render(
            <VisuallyHidden ref={ref} id="hint" role="status">
                Saved
            </VisuallyHidden>
        );
        expect(ref.current).toBe(screen.getByRole('status'));
        expect(ref.current).toHaveAttribute('id', 'hint');
    });

    it('renders on the server', () => {
        expect(renderToString(<VisuallyHidden>Hint</VisuallyHidden>)).toContain(
            'Hint'
        );
    });
});
