import '@testing-library/jest-dom';

import { fireEvent, render, screen, within } from '@testing-library/react';
import React from 'react';

import StatusList from '.';
import { StatusListItem } from './types';

const ITEMS: StatusListItem[] = [
    {
        id: 1,
        status: 'success',
        title: 'Collect',
        details: [
            { label: 'Input', value: '1 2', isCode: true },
            { label: 'Output', value: '' },
        ],
    },
    { id: 2, status: 'error', title: 'Check', content: 'It stopped' },
    { id: 3, status: 'pending', title: 'Share' },
];

describe('StatusList', () => {
    it('shows each status and a summary', () => {
        render(<StatusList title="Steps" items={ITEMS} />);
        const rows = within(
            screen.getByRole('list', { name: 'Steps' })
        ).getAllByRole('listitem');
        expect(rows).toHaveLength(3);
        expect(rows[1]).toHaveTextContent('Failed');
        expect(screen.getByRole('status')).toHaveTextContent('1 of 3 done');
    });

    it('announces the summary only after the run', () => {
        const running = [{ ...ITEMS[2], status: 'running' as const }];
        const { rerender } = render(<StatusList items={running} />);
        expect(screen.getByRole('status')).toBeEmptyDOMElement();
        rerender(<StatusList items={[{ ...ITEMS[2], status: 'success' }]} />);
        expect(screen.getByRole('status')).toHaveTextContent('1 of 1 done');
    });

    it('opens rows that have details', () => {
        const onExpandedChange = jest.fn();
        render(
            <StatusList items={ITEMS} onExpandedIdsChange={onExpandedChange} />
        );
        expect(screen.getAllByRole('button')).toHaveLength(2);

        fireEvent.click(screen.getByRole('button', { name: /Collect/ }));
        expect(
            screen.getByRole('region', { name: 'Input Collect' })
        ).toHaveTextContent('1 2');
        expect(screen.getByText('Empty')).toBeVisible();

        fireEvent.click(screen.getByRole('button', { name: /Check/ }));
        expect(onExpandedChange).toHaveBeenLastCalledWith([1, 2]);

        fireEvent.click(screen.getByRole('button', { name: /Collect/ }));
        expect(onExpandedChange).toHaveBeenLastCalledWith([2]);
    });

    it('keeps one row open with isSingleOpen', () => {
        render(
            <StatusList items={ITEMS} isSingleOpen defaultExpandedIds={[1]} />
        );
        fireEvent.click(screen.getByRole('button', { name: /Check/ }));
        expect(screen.getByText('It stopped')).toBeVisible();
        expect(screen.queryByText('Input')).toBeNull();
    });

    it('takes own status texts, icons and summary', () => {
        render(
            <StatusList
                items={ITEMS}
                statuses={{
                    success: { label: 'Ready', icon: <i data-testid="own" /> },
                }}
                getSummary={(items) => `${items.length} steps`}
                showStatusLabel={false}
            />
        );
        expect(screen.getByText('Ready')).toBeInTheDocument();
        expect(screen.getByTestId('own')).toBeInTheDocument();
        expect(screen.getAllByText('3 steps')).toHaveLength(2);
    });

    it('keeps the suffix out of the toggle', () => {
        const onRetry = jest.fn();
        const onExpandedChange = jest.fn();
        render(
            <StatusList
                items={[
                    {
                        ...ITEMS[1],
                        description: '1 error',
                        meta: '38 s',
                        suffix: (
                            <button type="button" onClick={onRetry}>
                                Retry
                            </button>
                        ),
                    },
                ]}
                onExpandedIdsChange={onExpandedChange}
            />
        );
        const toggle = screen.getByRole('button', {
            name: 'Check 1 error 38 s Failed',
        });
        const retry = screen.getByRole('button', { name: 'Retry' });
        expect(toggle).not.toContainElement(retry);

        fireEvent.click(retry);
        expect(onRetry).toHaveBeenCalledTimes(1);
        expect(onExpandedChange).not.toHaveBeenCalled();

        fireEvent.click(toggle);
        expect(onExpandedChange).toHaveBeenCalledWith([2]);
        expect(toggle).toHaveAttribute('aria-expanded', 'true');
        expect(toggle).toHaveAttribute(
            'aria-controls',
            screen.getByText('It stopped').id
        );
    });

    it('names the toggle with a status that is not visible', () => {
        render(<StatusList items={[ITEMS[1]]} showStatusLabel={false} />);
        expect(
            screen.getByRole('button', { name: 'Check Failed' })
        ).toBeInTheDocument();
    });

    it('takes an own icon for a running item', () => {
        render(
            <StatusList
                items={[{ ...ITEMS[2], status: 'running' }]}
                statuses={{ running: { icon: <i data-testid="own" /> } }}
            />
        );
        expect(screen.getByTestId('own')).toBeInTheDocument();
    });

    it('shows the empty message', () => {
        render(<StatusList items={[]} emptyStateMessage="No steps" />);
        expect(screen.getByText('No steps')).toBeVisible();
        expect(screen.queryByRole('list')).toBeNull();
    });
});
