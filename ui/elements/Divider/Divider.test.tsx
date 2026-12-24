import '@testing-library/jest-dom';

import { render, screen } from '@testing-library/react';
import React from 'react';
import { renderToString } from 'react-dom/server';

import Divider from './Divider';
import { DividerProps } from './types';

describe('Divider', () => {
    it('renders a horizontal separator without a name by default', () => {
        render(<Divider />);
        const divider = screen.getByRole('separator');

        expect(divider).toHaveAttribute('aria-orientation', 'horizontal');
        expect(divider).not.toHaveAttribute('aria-labelledby');
        expect(divider).toBeEmptyDOMElement();
        expect(divider).toHaveStyle('width: 100%');
    });

    it('renders a vertical separator', () => {
        render(<Divider orientation="vertical" />);
        const divider = screen.getByRole('separator');

        expect(divider).toHaveAttribute('aria-orientation', 'vertical');
        expect(divider).toHaveStyle('align-self: stretch');
        expect(divider).toHaveStyle('flex-direction: column');
    });

    it('shows the label and uses it as the accessible name', () => {
        render(<Divider label="or" />);

        expect(screen.getByText('or')).toBeInTheDocument();
        expect(
            screen.getByRole('separator', { name: 'or' })
        ).toBeInTheDocument();
    });

    it('accepts a node as the label', () => {
        render(<Divider label={<b>24 December</b>} />);
        expect(
            screen.getByRole('separator', { name: '24 December' })
        ).toBeInTheDocument();
    });

    it('prefers aria-label over the visible label', () => {
        render(<Divider label="or" aria-label="Other sign-in options" />);
        expect(
            screen.getByRole('separator', { name: 'Other sign-in options' })
        ).toBeInTheDocument();
    });

    it('treats an empty label as no label', () => {
        render(<Divider label="" />);
        expect(screen.getByRole('separator')).toBeEmptyDOMElement();
    });

    it('forwards the ref, class name, style and DOM props', () => {
        const ref = React.createRef<HTMLDivElement>();
        render(
            <Divider
                ref={ref}
                id="line"
                className="custom"
                style={{ marginTop: 8 }}
            />
        );
        const divider = screen.getByRole('separator');

        expect(ref.current).toBe(divider);
        expect(divider).toHaveAttribute('id', 'line');
        expect(divider).toHaveClass('custom');
        expect(divider).toHaveStyle('margin-top: 8px');
    });

    it('renders on the server', () => {
        const html = renderToString(<Divider label="or" />);
        expect(html).toContain('role="separator"');
        expect(html).toContain('or');
    });

    it('changes the line and the place of the label', () => {
        const { rerender } = render(<Divider label="or" />);
        const getClass = () => screen.getByRole('separator').className;
        const classes = new Set([getClass()]);
        [
            { variant: 'dashed' },
            { variant: 'fade' },
            { align: 'start' },
            { align: 'end' },
            { color: 'red' },
        ].forEach((props) => {
            rerender(<Divider label="or" {...(props as DividerProps)} />);
            classes.add(getClass());
        });
        expect(classes.size).toBe(6);
    });
});
