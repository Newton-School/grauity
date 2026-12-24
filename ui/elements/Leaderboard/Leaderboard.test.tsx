import '@testing-library/jest-dom';

import { fireEvent, render, screen, within } from '@testing-library/react';
import React from 'react';
import { createPortal } from 'react-dom';
import { renderToString } from 'react-dom/server';

import Leaderboard, { LeaderboardEntry, LeaderboardProps } from '.';

const entries: LeaderboardEntry[] = [
    { id: 'a', rank: 1, name: 'Ada', score: 980, rankChange: 2 },
    { id: 'b', rank: 2, name: 'Ben', score: 940, rankChange: -1 },
    { id: 'c', rank: 3, name: 'Cleo', score: 910, rankChange: 0 },
    { id: 'd', rank: 4, name: 'Dan', score: 870 },
];

const you: LeaderboardEntry = {
    id: 'me',
    rank: 57,
    name: 'Sam',
    score: 310,
};

const setup = (props: Partial<LeaderboardProps> = {}) =>
    render(<Leaderboard entries={entries} {...props} />);

const getBodyRows = () => screen.getAllByRole('row').slice(1);

const getRowNames = () =>
    screen.getAllByRole('rowheader').map((cell) => {
        const copy = cell.cloneNode(true) as HTMLElement;
        copy.querySelectorAll('[aria-hidden="true"]').forEach((node) =>
            node.remove()
        );
        return copy.textContent;
    });

describe('Leaderboard', () => {
    it('is a labelled table with column and row headers', () => {
        setup({ scoreLabel: 'Points' });
        const table = screen.getByRole('table', { name: 'Leaderboard' });
        expect(
            within(table)
                .getAllByRole('columnheader')
                .map((cell) => cell.textContent)
        ).toEqual(['Rank', 'Name', 'Change', 'Points']);
        expect(getRowNames()).toEqual(['Ada', 'Ben', 'Cleo', 'Dan']);
        expect(screen.queryByRole('region')).not.toBeInTheDocument();
    });

    it('gives the top three a medal and the others a plain number', () => {
        setup();
        const ranks = getBodyRows().map(
            (row) => within(row).getAllByRole('cell')[0]
        );
        expect(ranks.map((cell) => cell.textContent)).toEqual([
            '1',
            '2',
            '3',
            '4',
        ]);
        const classNames = ranks.map(
            (cell) => cell.firstElementChild.className
        );
        expect(new Set(classNames).size).toBe(4);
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
        expect(getRowNames()).toEqual(['Ada', 'Ben', 'Cleo', 'Dan', 'SamYou']);
        expect(getBodyRows()[4]).toHaveAttribute('aria-current', 'true');
        expect(getBodyRows()[4]).toHaveTextContent('57');
    });

    it('pins the current user above a later range', () => {
        setup({ entries: entries.slice(2), currentUser: entries[0] });
        expect(getRowNames()[0]).toBe('AdaYou');
    });

    it('shows only the current user when the list is empty', () => {
        setup({ entries: [], currentUser: you });
        expect(getRowNames()).toEqual(['SamYou']);
    });

    it('renders the avatar and the description', () => {
        setup({
            entries: [
                {
                    ...entries[0],
                    avatar: <img alt="" src="ada.png" />,
                    description: 'Team 12',
                },
            ],
        });
        expect(document.querySelector('img')).toHaveAttribute('src', 'ada.png');
        expect(screen.getByText('Team 12')).toBeInTheDocument();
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
            loading: true,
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
        setup({ loading: true });
        expect(getRowNames()).toHaveLength(4);
        expect(
            screen.queryByTestId('data-testid-placeholder')
        ).not.toBeInTheDocument();
    });

    it.each([[[]], [null], [undefined]])('shows an empty state: %j', (list) => {
        setup({ entries: list, emptyStateMessage: 'Finish a round to enter' });
        expect(screen.getByText('Finish a round to enter')).toBeInTheDocument();
        expect(screen.queryByRole('table')).not.toBeInTheDocument();
    });

    it('supports tied ranks', () => {
        setup({
            entries: [
                { ...entries[0], rank: 1 },
                { ...entries[1], rank: 1 },
            ],
        });
        expect(
            getBodyRows().map(
                (row) => within(row).getAllByRole('cell')[0].textContent
            )
        ).toEqual(['1', '1']);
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
        ).toContain('Sam');
    });

    it('shows a podium with the top three and the rest in the table', () => {
        setup({ showPodium: true, currentUser: entries[0] });
        const podium = screen.getByRole('list');
        expect(
            within(podium)
                .getAllByRole('listitem')
                .map((item) => item.firstChild.textContent)
        ).toEqual(['Rank 1', 'Rank 2', 'Rank 3']);
        expect(within(podium).getByText('You')).toBeInTheDocument();
        expect(getRowNames()).toEqual(['Dan']);
    });

    it('keeps the plain table when the top three are not complete', () => {
        setup({ showPodium: true, entries: entries.slice(1) });
        expect(screen.queryByRole('list')).not.toBeInTheDocument();
        expect(getRowNames()).toEqual(['Ben', 'Cleo', 'Dan']);
    });

    it('takes custom labels, ranks and scores', () => {
        setup({
            entries: entries.slice(0, 2),
            currentUser: entries[0],
            labels: {
                rank: 'Place',
                name: 'Store',
                change: 'Move',
                score: 'Sales',
                you: 'This store',
                getChange: (change) => `Moved by ${change}`,
            },
            renderRank: ({ rank }) => `#${rank}`,
            renderScore: ({ score }) => `$${score}`,
        });
        expect(
            screen.getAllByRole('columnheader').map((cell) => cell.textContent)
        ).toEqual(['Place', 'Store', 'Move', 'Sales']);
        expect(screen.getByText('#1')).toBeInTheDocument();
        expect(screen.getByText('$980')).toBeInTheDocument();
        expect(screen.getByText('This store')).toBeInTheDocument();
        expect(screen.getByText('Moved by 2')).toBeInTheDocument();
    });

    it('can hide the header and the avatars', () => {
        const { container } = setup({ showHeader: false, showAvatars: false });
        expect(screen.queryByRole('columnheader')).not.toBeInTheDocument();
        expect(container.querySelectorAll('th [aria-hidden]')).toHaveLength(0);
    });

    it('calls onEntryClick once for the row and for the button', () => {
        const onEntryClick = jest.fn();
        setup({ onEntryClick });
        fireEvent.click(screen.getByRole('button', { name: 'Ben' }));
        expect(onEntryClick).toHaveBeenCalledTimes(1);
        expect(onEntryClick).toHaveBeenCalledWith(entries[1]);
        fireEvent.click(getBodyRows()[2]);
        expect(onEntryClick).toHaveBeenCalledTimes(2);
        expect(onEntryClick).toHaveBeenLastCalledWith(entries[2]);
    });

    it('uses a chip for the rank change and for the current user', () => {
        const { container } = render(
            <Leaderboard
                entries={[
                    { id: 1, rank: 1, name: 'Ada', score: 9, rankChange: 2 },
                ]}
                currentUser={{ id: 1, rank: 1, name: 'Ada', score: 9 }}
            />
        );
        const youChip = container.querySelector(
            '[data-slot="leaderboard-you"]'
        );
        const change = container.querySelector(
            '[data-slot="leaderboard-rank-change"]'
        );
        [youChip, change].forEach((chip) => {
            expect(chip.tagName).toBe('SPAN');
            expect(chip).toHaveStyle(
                'border-radius: var(--corner-radius-4px, 4px)'
            );
        });
    });

    it('leaves clicks on other controls in a row to those controls', () => {
        const onEntryClick = jest.fn();
        const onFollow = jest.fn();
        setup({
            onEntryClick,
            entries: [
                {
                    ...entries[0],
                    suffix: (
                        <>
                            <button type="button" onClick={onFollow}>
                                <b>Follow</b>
                            </button>
                            {createPortal(<p>Menu</p>, document.body)}
                        </>
                    ),
                },
            ],
            renderRank: () => <a href="#rank">First</a>,
            renderScore: () => (
                <label htmlFor="pick">
                    Pick <input id="pick" type="checkbox" />
                </label>
            ),
        });
        fireEvent.click(screen.getByText('Follow'));
        fireEvent.click(screen.getByText('Menu'));
        fireEvent.click(screen.getByText('First'));
        fireEvent.click(screen.getByText('Pick'));
        expect(onFollow).toHaveBeenCalledTimes(1);
        expect(screen.getByRole('checkbox')).toBeChecked();
        expect(onEntryClick).not.toHaveBeenCalled();

        fireEvent.click(screen.getByRole('button', { name: 'Ada' }));
        fireEvent.click(screen.getAllByRole('cell')[0]);
        expect(onEntryClick).toHaveBeenCalledTimes(2);
    });
});
