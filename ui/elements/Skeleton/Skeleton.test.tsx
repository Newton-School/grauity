import '@testing-library/jest-dom';

import { render, screen, within } from '@testing-library/react';
import React from 'react';
import { renderToString } from 'react-dom/server';

import Skeleton from './Skeleton';

const PLACEHOLDER = 'data-testid-placeholder';

const expectOneHiddenBlock = (container: HTMLElement, label = 'Loading') => {
    const blocks = container.querySelectorAll<HTMLElement>(
        'div[aria-hidden="true"]'
    );

    expect(screen.getAllByRole('status')).toHaveLength(1);
    expect(screen.getByRole('status')).toHaveTextContent(label);
    expect(blocks).toHaveLength(1);
    expect(within(blocks[0]).getAllByTestId(PLACEHOLDER)).toHaveLength(
        screen.getAllByTestId(PLACEHOLDER).length
    );
};

describe('Skeleton.Text', () => {
    it('renders three lines and a shorter last line by default', () => {
        const { container } = render(<Skeleton.Text />);
        const lines = screen.getAllByTestId(PLACEHOLDER);

        expect(lines).toHaveLength(3);
        expect(lines[0]).toHaveStyle('width: 100%');
        expect(lines[1]).toHaveStyle('width: 100%');
        expect(lines[2]).toHaveStyle('width: 60%');
        expectOneHiddenBlock(container);
    });

    it('keeps a single line at full width', () => {
        render(<Skeleton.Text lines={1} />);
        expect(screen.getByTestId(PLACEHOLDER)).toHaveStyle('width: 100%');
    });

    it.each([[0], [-2]])('renders no lines for lines=%p', (lines) => {
        render(<Skeleton.Text lines={lines} />);
        expect(screen.queryByTestId(PLACEHOLDER)).not.toBeInTheDocument();
        expect(screen.getByRole('status')).toBeInTheDocument();
    });
});

describe('Skeleton.Avatar', () => {
    it('renders a circle with the size of Avatar', () => {
        const { container } = render(<Skeleton.Avatar size="large" />);
        const circle = screen.getByTestId(PLACEHOLDER);

        expect(circle).toHaveStyle('width: 56px');
        expect(circle).toHaveStyle('height: 56px');
        expect(circle).toHaveStyle('border-radius: 50%');
        expectOneHiddenBlock(container);
    });
});

describe('Skeleton.Card', () => {
    it('renders an avatar, a heading and the text lines with one status', () => {
        const { container } = render(
            <Skeleton.Card lines={4} label="Loading project" />
        );

        expect(screen.getAllByTestId(PLACEHOLDER)).toHaveLength(7);
        expectOneHiddenBlock(container, 'Loading project');
    });
});

describe('Skeleton.TableRows', () => {
    it('renders rows and columns', () => {
        const { container } = render(
            <Skeleton.TableRows rows={3} columns={6} />
        );

        expect(screen.getAllByTestId(PLACEHOLDER)).toHaveLength(18);
        expectOneHiddenBlock(container);
    });

    it('renders 5 rows with 4 columns by default', () => {
        render(<Skeleton.TableRows />);
        expect(screen.getAllByTestId(PLACEHOLDER)).toHaveLength(20);
    });

    it('renders nothing visible for zero rows', () => {
        render(<Skeleton.TableRows rows={0} />);
        expect(screen.queryByTestId(PLACEHOLDER)).not.toBeInTheDocument();
    });
});

describe('Skeleton', () => {
    it('merges composed parts into one hidden block with one status', () => {
        const { container } = render(
            <Skeleton label="Loading profile">
                <Skeleton.Avatar label="Ignored" />
                <Skeleton.Text lines={2} />
                <Skeleton.TableRows rows={1} columns={2} />
            </Skeleton>
        );

        expect(screen.getAllByTestId(PLACEHOLDER)).toHaveLength(5);
        expectOneHiddenBlock(container, 'Loading profile');
        expect(screen.queryByText('Ignored')).not.toBeInTheDocument();
    });

    it('forwards the ref, class name, style and DOM props', () => {
        const ref = React.createRef<HTMLDivElement>();
        render(
            <Skeleton.Text
                ref={ref}
                data-testid="skeleton"
                className="custom"
                style={{ width: 120 }}
            />
        );
        const skeleton = screen.getByTestId('skeleton');

        expect(ref.current).toBe(skeleton);
        expect(skeleton).toHaveClass('custom');
        expect(skeleton).toHaveStyle('width: 120px');
    });

    it('forwards the ref of a nested part', () => {
        const ref = React.createRef<HTMLDivElement>();
        render(
            <Skeleton>
                <Skeleton.Avatar ref={ref} data-testid="nested" />
            </Skeleton>
        );
        expect(ref.current).toBe(screen.getByTestId('nested'));
    });

    it('renders on the server', () => {
        const html = renderToString(<Skeleton.Card />);
        expect(html).toContain('Loading');
        expect(html).toContain('aria-hidden="true"');
    });

    it('takes the width of each line and another animation', () => {
        const { container } = render(
            <Skeleton.Text widths={['40%', '90%']} animation="pulse" />
        );
        const lines = screen.getAllByTestId('data-testid-placeholder');
        expect(lines).toHaveLength(2);
        expect(lines[0]).toHaveStyle({ width: '40%' });
        expect(lines[1]).toHaveStyle({ width: '90%' });
        const { className } = container.firstElementChild;
        render(<Skeleton.Text data-testid="shimmer" />);
        expect(screen.getByTestId('shimmer').className).not.toBe(className);
    });
});
