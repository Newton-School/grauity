import '@testing-library/jest-dom';

import { fireEvent, render, screen } from '@testing-library/react';
import React, { useEffect } from 'react';
import { renderToString } from 'react-dom/server';

import EmptyState from '../EmptyState';
import Skeleton from '../Skeleton';
import AsyncState from './AsyncState';
import { getAsyncStatus } from './utils';

describe('getAsyncStatus', () => {
    it.each([
        [{}, 'content'],
        [{ isLoading: true }, 'loading'],
        [{ isLoading: true, error: 'x', isEmpty: true }, 'loading'],
        [{ error: 'x', isEmpty: true }, 'error'],
        [{ error: new Error('x') }, 'error'],
        [{ error: null }, 'content'],
        [{ error: false }, 'content'],
        [{ isEmpty: true }, 'empty'],
        [{ isLoading: true, isRefreshing: true }, 'content'],
        [{ isLoading: true, isRefreshing: true, isEmpty: true }, 'empty'],
        [{ isRefreshing: true, error: 'x' }, 'error'],
    ] as const)('turns %j into %s', (props, status) => {
        expect(getAsyncStatus(props)).toBe(status);
    });
});

describe('AsyncState', () => {
    it('renders the content and stays silent at first', () => {
        render(<AsyncState>Assignments</AsyncState>);

        expect(screen.getByText('Assignments')).toBeInTheDocument();
        expect(screen.getByRole('status')).toBeEmptyDOMElement();
    });

    it('shows a spinner and not the content while it loads', () => {
        const { container } = render(
            <AsyncState isLoading loadingLabel="Loading assignments">
                Assignments
            </AsyncState>
        );

        expect(screen.queryByText('Assignments')).not.toBeInTheDocument();
        expect(screen.getAllByRole('status')).toHaveLength(1);
        expect(screen.getByRole('status')).toHaveTextContent(
            'Loading assignments'
        );
        expect(
            container.querySelector('div[aria-hidden="true"] span')
        ).toBeInTheDocument();
    });

    it('shows a custom skeleton with one status only', () => {
        render(
            <AsyncState isLoading skeleton={<Skeleton.Text lines={2} />}>
                Assignments
            </AsyncState>
        );

        expect(screen.getAllByTestId('data-testid-placeholder')).toHaveLength(
            2
        );
        expect(screen.getAllByRole('status')).toHaveLength(1);
    });

    it('announces each change in the same live region', () => {
        const { rerender } = render(<AsyncState isLoading>Data</AsyncState>);
        const region = screen.getByRole('status');
        expect(region).toHaveTextContent('Loading');

        rerender(<AsyncState>Data</AsyncState>);
        expect(region).toHaveTextContent('Content loaded');

        rerender(<AsyncState isEmpty>Data</AsyncState>);
        expect(region).toHaveTextContent('Nothing here yet');

        rerender(<AsyncState error="x">Data</AsyncState>);
        expect(region).toHaveTextContent('Something went wrong');
        expect(screen.getByRole('status')).toBe(region);
    });

    it('announces a change that does not start with loading', () => {
        const { rerender } = render(
            <AsyncState emptyTitle="No matches">Data</AsyncState>
        );
        rerender(
            <AsyncState emptyTitle="No matches" isEmpty>
                Data
            </AsyncState>
        );
        expect(screen.getByRole('status')).toHaveTextContent('No matches');
    });

    it('shows the error and calls onRetry once', () => {
        const handleRetry = jest.fn();
        const { container } = render(
            <AsyncState
                error={new Error('500')}
                errorTitle="We could not load the assignments"
                onRetry={handleRetry}
            >
                Assignments
            </AsyncState>
        );

        expect(screen.queryByText('Assignments')).not.toBeInTheDocument();
        expect(
            screen.getByText('We could not load the assignments')
        ).toBeInTheDocument();
        fireEvent.click(screen.getByRole('button', { name: 'Try again' }));
        expect(handleRetry).toHaveBeenCalledTimes(1);
        expect(handleRetry).toHaveBeenCalledWith();
        expect(container.firstChild).toHaveFocus();
    });

    it('keeps the focus inside after a retry replaces the button', () => {
        const Example = () => {
            const [isLoading, setIsLoading] = React.useState(false);
            return (
                <AsyncState
                    error="x"
                    isLoading={isLoading}
                    onRetry={() => setIsLoading(true)}
                >
                    Data
                </AsyncState>
            );
        };
        const { container } = render(<Example />);

        screen.getByRole('button').focus();
        fireEvent.click(screen.getByRole('button'));
        expect(screen.queryByRole('button')).not.toBeInTheDocument();
        expect(container.firstChild).toHaveFocus();
        expect(container.firstChild).toHaveStyle('outline: none');
    });

    it('disables the retry button while a refresh runs', () => {
        const handleRetry = jest.fn();
        render(
            <AsyncState error="x" isRefreshing onRetry={handleRetry}>
                Data
            </AsyncState>
        );
        const button = screen.getByRole('button', { name: 'Try again' });

        expect(button).toBeDisabled();
        fireEvent.click(button);
        expect(handleRetry).not.toHaveBeenCalled();
    });

    it('shows no retry button without onRetry', () => {
        render(<AsyncState error="x">Data</AsyncState>);
        expect(screen.queryByRole('button')).not.toBeInTheDocument();
    });

    it('shows the custom error and empty states', () => {
        const { rerender } = render(
            <AsyncState error="x" errorState={<p>Custom error</p>}>
                Data
            </AsyncState>
        );
        expect(screen.getByText('Custom error')).toBeInTheDocument();
        expect(screen.getByRole('status')).toBeEmptyDOMElement();

        rerender(
            <AsyncState isEmpty emptyState={<EmptyState title="No courses" />}>
                Data
            </AsyncState>
        );
        expect(screen.getByText('No courses')).toBeInTheDocument();
        expect(screen.queryByText('Data')).not.toBeInTheDocument();
    });

    it('keeps the content mounted during a background refresh', () => {
        const handleMount = jest.fn();
        const handleUnmount = jest.fn();
        const Content = () => {
            useEffect(() => {
                handleMount();
                return handleUnmount;
            }, []);
            return <input aria-label="Answer" defaultValue="" />;
        };
        const { container, rerender, unmount } = render(
            <AsyncState>
                <Content />
            </AsyncState>
        );
        const root = container.firstChild;
        const input = screen.getByRole('textbox');
        fireEvent.change(input, { target: { value: 'draft' } });
        expect(root).not.toHaveAttribute('aria-busy');

        rerender(
            <AsyncState isLoading isRefreshing>
                <Content />
            </AsyncState>
        );
        expect(screen.getByRole('textbox')).toBe(input);
        expect(input).toHaveValue('draft');
        expect(root).toHaveAttribute('aria-busy', 'true');
        expect(root).toHaveStyle('opacity: 0.6');
        expect(screen.getByRole('status')).toBeEmptyDOMElement();

        rerender(
            <AsyncState>
                <Content />
            </AsyncState>
        );
        expect(root).not.toHaveAttribute('aria-busy');
        expect(input).toHaveValue('draft');
        expect(handleMount).toHaveBeenCalledTimes(1);
        expect(handleUnmount).not.toHaveBeenCalled();

        unmount();
        expect(handleUnmount).toHaveBeenCalledTimes(1);
    });

    it('calls a render function only when there is content', () => {
        const renderContent = jest.fn(() => <p>Ready</p>);
        const { rerender } = render(
            <AsyncState isLoading>{renderContent}</AsyncState>
        );
        rerender(<AsyncState error="x">{renderContent}</AsyncState>);
        rerender(<AsyncState isEmpty>{renderContent}</AsyncState>);
        expect(renderContent).not.toHaveBeenCalled();

        rerender(<AsyncState>{renderContent}</AsyncState>);
        expect(screen.getByText('Ready')).toBeInTheDocument();
    });

    it('renders nothing for empty children', () => {
        const { container } = render(<AsyncState>{null}</AsyncState>);
        expect(container).toHaveTextContent('');
    });

    it('forwards the ref, class name, style and DOM props', () => {
        const ref = React.createRef<HTMLDivElement>();
        render(
            <AsyncState
                ref={ref}
                data-testid="root"
                className="custom"
                style={{ minHeight: 100 }}
            >
                Data
            </AsyncState>
        );
        const root = screen.getByTestId('root');

        expect(ref.current).toBe(root);
        expect(root).toHaveClass('custom');
        expect(root).toHaveStyle('min-height: 100px');
    });

    it('renders each state on the server', () => {
        expect(renderToString(<AsyncState>Data</AsyncState>)).toContain('Data');
        expect(
            renderToString(<AsyncState isLoading>Data</AsyncState>)
        ).toContain('Loading');
        expect(
            renderToString(<AsyncState error="x">Data</AsyncState>)
        ).toContain('Something went wrong');
    });
});
