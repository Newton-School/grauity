import '@testing-library/jest-dom';

import { render, screen } from '@testing-library/react';
import React from 'react';
import { renderToString } from 'react-dom/server';

import ProgressBar from './ProgressBar';

const getCss = () =>
    Array.from(document.querySelectorAll('style'))
        .map((style) => style.textContent)
        .join('')
        .replace(/\s+/g, '');

const getFill = () => screen.getByRole('progressbar').firstChild;

describe('ProgressBar', () => {
    it('renders an empty bar by default', () => {
        render(<ProgressBar ariaLabel="Upload" />);
        const bar = screen.getByRole('progressbar', { name: 'Upload' });

        expect(bar).toHaveAttribute('aria-valuemin', '0');
        expect(bar).toHaveAttribute('aria-valuemax', '100');
        expect(bar).toHaveAttribute('aria-valuenow', '0');
        expect(bar).not.toHaveAttribute('aria-valuetext');
        expect(getFill()).toHaveStyle('transform: translateX(-100%)');
    });

    it('shows the label and the value text and gives both to screen readers', () => {
        render(
            <ProgressBar
                value={6}
                max={8}
                label="Project progress"
                valueText="6 of 8 files"
            />
        );
        const bar = screen.getByRole('progressbar', {
            name: 'Project progress',
        });

        expect(bar).toHaveAttribute('aria-valuenow', '6');
        expect(bar).toHaveAttribute('aria-valuemax', '8');
        expect(bar).toHaveAttribute('aria-valuetext', '6 of 8 files');
        expect(screen.getByText('6 of 8 files')).toBeVisible();
        expect(getFill()).toHaveStyle('transform: translateX(-25%)');
    });

    it.each([
        [150, 100, '100', 'translateX(0%)'],
        [-5, 100, '0', 'translateX(-100%)'],
        [NaN, 100, '0', 'translateX(-100%)'],
        [null, 100, '0', 'translateX(-100%)'],
        [5, 0, '0', 'translateX(-100%)'],
        [0.5, 1, '0.5', 'translateX(-50%)'],
    ])('keeps value=%p with max=%p in range', (value, max, now, transform) => {
        render(<ProgressBar ariaLabel="Upload" value={value} max={max} />);

        expect(screen.getByRole('progressbar')).toHaveAttribute(
            'aria-valuenow',
            now
        );
        expect(getFill()).toHaveStyle(`transform: ${transform}`);
    });

    it('gives no value when it is indeterminate', () => {
        render(<ProgressBar label="Preparing" value={40} isIndeterminate />);
        const bar = screen.getByRole('progressbar', { name: 'Preparing' });

        expect(bar).not.toHaveAttribute('aria-valuenow');
        expect(bar).not.toHaveAttribute('aria-valuemin');
        expect(bar).not.toHaveAttribute('aria-valuemax');
        expect(getFill()).not.toHaveAttribute('style');
        expect(getCss()).toMatch(/animation:[\w-]+var\(--motion-shimmer/);
        expect(getCss()).toMatch(
            /@media\(prefers-reduced-motion:reduce\)\{[^}]*transform:none/
        );
    });

    it('moves when the value changes', () => {
        const { rerender } = render(
            <ProgressBar ariaLabel="Upload" value={10} />
        );
        rerender(<ProgressBar ariaLabel="Upload" value={90} />);
        expect(getFill()).toHaveStyle('transform: translateX(-10%)');
    });

    it.each([
        ['small', '4px'],
        ['medium', '8px'],
        ['large', '12px'],
    ] as const)('renders the %s size', (size, height) => {
        render(<ProgressBar ariaLabel="Upload" size={size} />);
        expect(screen.getByRole('progressbar')).toHaveStyle(
            `height: ${height}`
        );
    });

    it.each([
        ['brand'],
        ['success'],
        ['warning'],
        ['error'],
        ['yellow'],
        ['purple'],
    ] as const)('uses the %s theme colour', (color) => {
        render(<ProgressBar ariaLabel="Upload" color={color} />);
        expect(getCss()).toContain(
            `transparent),var(--bg-emphasis-${color}-default`
        );
    });

    it('prefers ariaLabel over the visible label', () => {
        render(<ProgressBar label="Progress" ariaLabel="Project progress" />);
        expect(
            screen.getByRole('progressbar', { name: 'Project progress' })
        ).toBeInTheDocument();
    });

    it('forwards the ref, class name, style and DOM props to the root', () => {
        const ref = React.createRef<HTMLDivElement>();
        render(
            <ProgressBar
                ref={ref}
                ariaLabel="Upload"
                data-testid="root"
                className="custom"
                style={{ maxWidth: 200 }}
            />
        );
        const root = screen.getByTestId('root');

        expect(ref.current).toBe(root);
        expect(root).toHaveClass('custom');
        expect(root).toHaveStyle('max-width: 200px');
    });

    it('renders on the server', () => {
        const html = renderToString(<ProgressBar label="Upload" value={30} />);
        expect(html).toContain('aria-valuenow="30"');
    });
});
