import '@testing-library/jest-dom';

import { render, screen } from '@testing-library/react';
import React from 'react';
import { renderToString } from 'react-dom/server';

import Spinner from './Spinner';

const getCss = () =>
    Array.from(document.querySelectorAll('style'))
        .map((style) => style.textContent)
        .join('')
        .replace(/\s+/g, '');

describe('Spinner', () => {
    it('renders a status with a default label for screen readers', () => {
        render(<Spinner />);
        const spinner = screen.getByRole('status');

        expect(spinner).toHaveTextContent('Loading');
        expect(spinner).toHaveStyle('width: 24px');
        expect(spinner).toHaveStyle('height: 24px');
        expect(spinner).not.toHaveAttribute('aria-hidden');
    });

    it('uses a custom label', () => {
        render(<Spinner label="Loading tasks" />);
        expect(screen.getByRole('status')).toHaveTextContent('Loading tasks');
    });

    it.each([
        ['small', '16px'],
        ['medium', '24px'],
        ['large', '40px'],
    ] as const)('renders the %s size', (size, diameter) => {
        render(<Spinner size={size} />);
        expect(screen.getByRole('status')).toHaveStyle(`width: ${diameter}`);
    });

    it('applies a CSS colour', () => {
        render(<Spinner color="rgb(1, 2, 3)" />);
        expect(screen.getByRole('status')).toHaveStyle('color: rgb(1, 2, 3)');
    });

    it.each([[null], ['']])(
        'is hidden from screen readers when the label is %p',
        (label) => {
            const { container } = render(<Spinner label={label} />);

            expect(screen.queryByRole('status')).not.toBeInTheDocument();
            expect(container.firstChild).toHaveAttribute('aria-hidden', 'true');
            expect(container).toHaveTextContent('');
        }
    );

    it('turns more slowly for reduced motion', () => {
        render(<Spinner />);
        expect(getCss()).toMatch(
            /@media\(prefers-reduced-motion:reduce\)\{[^}]*animation-duration:var\(--motion-duration-3200ms,3200ms\)/
        );
    });

    it('forwards the ref, class name, style and DOM props', () => {
        const ref = React.createRef<HTMLSpanElement>();
        render(
            <Spinner
                ref={ref}
                id="spinner"
                className="custom"
                style={{ margin: 4 }}
            />
        );
        const spinner = screen.getByRole('status');

        expect(ref.current).toBe(spinner);
        expect(spinner).toHaveAttribute('id', 'spinner');
        expect(spinner).toHaveClass('custom');
        expect(spinner).toHaveStyle('margin: 4px');
    });

    it('renders on the server', () => {
        expect(renderToString(<Spinner />)).toContain('Loading');
    });
});
