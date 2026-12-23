import '@testing-library/jest-dom';

import { fireEvent, render, screen } from '@testing-library/react';
import React from 'react';
import { renderToString } from 'react-dom/server';

import { Grid, Inline, Stack } from './index';

const getCss = () =>
    Array.from(document.querySelectorAll('style'))
        .map((style) => style.textContent)
        .join('')
        .replace(/\s+/g, '');

const getCssOf = (element: HTMLElement) => {
    const className = element.className.split(' ').pop();
    return getCss()
        .split('}')
        .filter((rule) => rule.includes(`.${className}`))
        .join('}');
};

describe('Stack', () => {
    it('renders children in a vertical flex container with the default gap', () => {
        render(
            <Stack data-testid="stack">
                <p>One</p>
                <p>Two</p>
            </Stack>
        );
        const stack = screen.getByTestId('stack');

        expect(stack.tagName).toBe('DIV');
        expect(stack.children).toHaveLength(2);
        expect(stack).toHaveStyle('display: flex');
        expect(stack).toHaveStyle('flex-direction: column');
        expect(getCssOf(stack)).toContain('gap:var(--spacing-16px,16px)');
        expect(getCssOf(stack)).toContain('align-items:stretch');
    });

    it('applies gap, align and justify', () => {
        render(
            <Stack data-testid="stack" gap="24px" align="end" justify="between">
                Item
            </Stack>
        );
        const css = getCssOf(screen.getByTestId('stack'));

        expect(css).toContain('gap:var(--spacing-24px,24px)');
        expect(css).toContain('align-items:flex-end');
        expect(css).toContain('justify-content:space-between');
    });

    it('renders as another element and forwards the ref and DOM props', () => {
        const ref = React.createRef<HTMLElement>();
        const handleClick = jest.fn();
        render(
            <Stack
                as="ul"
                ref={ref}
                id="steps"
                className="custom"
                style={{ padding: 4 }}
                aria-label="Steps"
                onClick={handleClick}
            >
                <li>One</li>
            </Stack>
        );
        const list = screen.getByRole('list', { name: 'Steps' });

        expect(ref.current).toBe(list);
        expect(list).toHaveAttribute('id', 'steps');
        expect(list).toHaveClass('custom');
        expect(list).toHaveStyle('padding: 4px');
        fireEvent.click(list);
        expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it('renders without children', () => {
        render(<Stack data-testid="stack">{null}</Stack>);
        expect(screen.getByTestId('stack')).toBeEmptyDOMElement();
    });
});

describe('Inline', () => {
    it('renders children in a wrapping row with the default gap', () => {
        render(<Inline data-testid="inline">Item</Inline>);
        const inline = screen.getByTestId('inline');

        expect(inline).toHaveStyle('display: flex');
        expect(inline).toHaveStyle('flex-wrap: wrap');
        expect(inline).not.toHaveStyle('flex-direction: column');
        expect(getCssOf(inline)).toContain('gap:var(--spacing-8px,8px)');
        expect(getCssOf(inline)).toContain('align-items:center');
    });

    it('applies gap, align, justify and as', () => {
        const ref = React.createRef<HTMLElement>();
        render(
            <Inline as="nav" ref={ref} gap="0px" align="baseline" justify="end">
                Item
            </Inline>
        );
        const nav = screen.getByRole('navigation');
        const css = getCssOf(nav);

        expect(ref.current).toBe(nav);
        expect(css).toContain('gap:var(--spacing-0px,0px)');
        expect(css).toContain('align-items:baseline');
        expect(css).toContain('justify-content:flex-end');
    });
});

describe('Grid', () => {
    it('renders one column by default', () => {
        render(<Grid data-testid="grid">Item</Grid>);
        const grid = screen.getByTestId('grid');

        expect(grid).toHaveStyle('display: grid');
        expect(getCssOf(grid)).toContain('repeat(1,minmax(0,1fr))');
        expect(getCssOf(grid)).not.toContain('@media');
    });

    it('renders a fixed number of columns', () => {
        render(
            <Grid data-testid="grid" columns={3} align="start" justify="center">
                Item
            </Grid>
        );
        const css = getCssOf(screen.getByTestId('grid'));

        expect(css).toContain('grid-template-columns:repeat(3,minmax(0,1fr))');
        expect(css).toContain('align-items:flex-start');
        expect(css).toContain('justify-items:center');
    });

    it('changes the columns at each breakpoint', () => {
        render(
            <Grid
                data-testid="grid"
                columns={{ mobile: 1, tablet: 2, laptop: 3, desktop: 4 }}
            >
                Item
            </Grid>
        );
        const css = getCssOf(screen.getByTestId('grid'));
        const base = css.indexOf('repeat(1,');
        const tablet = css.indexOf('(min-width:601px)');
        const laptop = css.indexOf('(min-width:769px)');
        const desktop = css.indexOf('(min-width:1025px)');

        expect(base).toBeGreaterThan(-1);
        expect(tablet).toBeGreaterThan(base);
        expect(laptop).toBeGreaterThan(tablet);
        expect(desktop).toBeGreaterThan(laptop);
        expect(css.slice(tablet, laptop)).toContain('repeat(2,');
        expect(css.slice(laptop, desktop)).toContain('repeat(3,');
        expect(css.slice(desktop)).toContain('repeat(4,');
    });

    it('uses one mobile column and skips breakpoints that are not set', () => {
        render(
            <Grid data-testid="grid" columns={{ laptop: 5 }}>
                Item
            </Grid>
        );
        const css = getCssOf(screen.getByTestId('grid'));

        expect(css).toContain('repeat(1,');
        expect(css).toContain('repeat(5,');
        expect(css).not.toContain('601px');
        expect(css).not.toContain('1025px');
    });

    it('fits as many columns as possible with minColumnWidth', () => {
        render(
            <Grid data-testid="grid" columns={4} minColumnWidth="240px">
                Item
            </Grid>
        );
        const css = getCssOf(screen.getByTestId('grid'));

        expect(css).toContain(
            'grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr))'
        );
        expect(css).not.toContain('repeat(4,');
    });

    it('forwards the ref and DOM props', () => {
        const ref = React.createRef<HTMLElement>();
        render(
            <Grid as="section" ref={ref} aria-label="Courses">
                Item
            </Grid>
        );
        expect(ref.current).toBe(
            screen.getByRole('region', { name: 'Courses' })
        );
    });
});

describe('Layout server render', () => {
    it('renders every layout part on the server', () => {
        const html = renderToString(
            <Stack>
                <Inline>Row</Inline>
                <Grid columns={{ mobile: 1, tablet: 2 }}>Cell</Grid>
            </Stack>
        );
        expect(html).toContain('Row');
        expect(html).toContain('Cell');
    });
});
