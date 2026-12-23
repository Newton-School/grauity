import '@testing-library/jest-dom';

import { render, screen, within } from '@testing-library/react';
import React from 'react';
import { renderToString } from 'react-dom/server';

import Leaderboard, { LeaderboardEntry, LeaderboardProps } from '.';

const entries: LeaderboardEntry[] = [
    { id: 'a', rank: 1, name: 'Asha', score: 980, rankChange: 2 },
    { id: 'b', rank: 2, name: 'Bilal', score: 940, rankChange: -1 },
    { id: 'c', rank: 3, name: 'Chitra', score: 910, rankChange: 0 },
    { id: 'd', rank: 4, name: 'Dev', score: 870 },
];

const you: LeaderboardEntry = {
    id: 'me',
    rank: 57,
    name: 'Shreya',
    score: 310,
};

const setup = (props: Partial<LeaderboardProps> = {}) =>
    render(<Leaderboard entries={entries} {...props} />);

const getBodyRows = () => screen.getAllByRole('row').slice(1);

const getRowNames = () =>
    screen.getAllByRole('rowheader').map((cell) => cell.textContent);

describe('Leaderboard', () => {
    it('is a labelled table with column and row headers', () => {
        setup({ scoreLabel: 'XP' });
        const table = screen.getByRole('table', { name: 'Leaderboard' });
        expect(
            within(table)
                .getAllByRole('columnheader')
                .map((cell) => cell.textContent)
        ).toEqual(['Rank', 'Name', 'Change', 'XP']);
        expect(getRowNames()).toEqual(['Asha', 'Bilal', 'Chitra', 'Dev']);
        expect(screen.queryByRole('region')).not.toBeInTheDocument();
    });

    it('marks the top three with an icon and text', () => {
        setup();
        const ranks = getBodyRows().map(
            (row) => within(row).getAllByRole('cell')[0]
        );
        expect(ranks.map((cell) => cell.textContent)).toEqual([
            '1st',
            '2nd',
            '3rd',
            '4',
        ]);
        const icons = ranks.map(
            (cell) => cell.querySelector('.grauity-icon')?.className ?? ''
        );
        expect(icons[0]).toContain('grauity-icon-crown-filled');
        expect(icons[1]).toContain('grauity-icon-medal-filled');
        expect(icons[2]).toContain('grauity-icon-medal ');
        expect(icons[3]).toBe('');
    });

    it('says each rank change in words', () => {
        setup();
        const changes = getBodyRows().map(
            (row) => within(row).getAllByRole('cell')[1].textContent
        );
        expect(changes).toEqual([
            '2Up 2 places',
            '1Down 1 place',
            '–No change',
            '',
        ]);
    });

    it('leaves out the change column when no entry has a change', () => {
        setup({ entries: entries.slice(3) });
        expect(screen.queryByText('Change')).not.toBeInTheDocument();
    });

    it('highlights the current user inside the list', () => {
        setup({ currentUser: entries[1] });
        const rows = getBodyRows();
        expect(rows).toHaveLength(4);
        expect(rows[1]).toHaveAttribute('aria-current', 'true');
        expect(within(rows[1]).getByText('You')).toBeInTheDocument();
        expect(screen.getAllByText('You')).toHaveLength(1);
    });

    it('pins the current user below the range', () => {
        setup({ currentUser: you });
        expect(getRowNames()).toEqual([
            'Asha',
            'Bilal',
            'Chitra',
            'Dev',
            'ShreyaYou',
        ]);
        expect(getBodyRows()[4]).toHaveAttribute('aria-current', 'true');
        expect(getBodyRows()[4]).toHaveTextContent('57');
    });

    it('pins the current user above a later range', () => {
        setup({ entries: entries.slice(2), currentUser: entries[0] });
        expect(getRowNames()[0]).toBe('AshaYou');
    });

    it('shows only the current user when the list is empty', () => {
        setup({ entries: [], currentUser: you });
        expect(getRowNames()).toEqual(['ShreyaYou']);
    });

    it('renders the avatar and the description', () => {
        setup({
            entries: [
                {
                    ...entries[0],
                    avatar: <img alt="" src="asha.png" />,
                    description: 'Batch 12',
                },
            ],
        });
        expect(document.querySelector('img')).toHaveAttribute(
            'src',
            'asha.png'
        );
        expect(screen.getByText('Batch 12')).toBeInTheDocument();
    });

    it('is a focusable region when the height is limited', () => {
        setup({ maxHeight: '240px', ariaLabel: 'Weekly ranks' });
        expect(
            screen.getByRole('region', { name: 'Weekly ranks' })
        ).toHaveAttribute('tabindex', '0');
    });

    it('shows placeholders while the first page loads', () => {
        const { container } = setup({
            entries: [],
            isLoading: true,
            loadingRowCount: 3,
        });
        expect(container.firstChild).toHaveAttribute('aria-busy', 'true');
        expect(screen.getByRole('status')).toHaveTextContent(
            'Loading the leaderboard'
        );
        expect(screen.getAllByTestId('data-testid-placeholder')).toHaveLength(
            3
        );
        expect(screen.queryByText('No rankings yet')).not.toBeInTheDocument();
    });

    it('keeps the rows while it reloads', () => {
        setup({ isLoading: true });
        expect(getRowNames()).toHaveLength(4);
        expect(
            screen.queryByTestId('data-testid-placeholder')
        ).not.toBeInTheDocument();
    });

    it.each([[[]], [null], [undefined]])('shows an empty state: %j', (list) => {
        setup({ entries: list, emptyMessage: 'Solve a problem to enter' });
        expect(
            screen.getByText('Solve a problem to enter')
        ).toBeInTheDocument();
        expect(screen.queryByRole('table')).not.toBeInTheDocument();
    });

    it('supports tied ranks', () => {
        setup({
            entries: [
                { ...entries[0], rank: 1 },
                { ...entries[1], rank: 1 },
            ],
        });
        expect(screen.getAllByText('1st')).toHaveLength(2);
    });

    it('forwards the ref, spreads DOM props and renders on the server', () => {
        const ref = React.createRef<HTMLDivElement>();
        render(
            <Leaderboard
                ref={ref}
                entries={entries}
                id="ranks"
                className="custom"
            />
        );
        expect(ref.current).toHaveAttribute('id', 'ranks');
        expect(ref.current).toHaveClass('custom');
        expect(
            renderToString(<Leaderboard entries={entries} currentUser={you} />)
        ).toContain('Shreya');
    });
});
