import '@testing-library/jest-dom';

import { fireEvent, render, screen } from '@testing-library/react';
import React from 'react';

import RevealList from '.';

const ITEMS = [
    { title: 'First', content: 'One' },
    {
        content: 'Two',
        confirmMessage: 'Are you sure?',
        confirmText: 'Open it',
    },
    { title: 'Last', content: 'Three' },
];

const revealNext = () =>
    fireEvent.click(screen.getByRole('button', { name: 'Reveal' }));

describe('RevealList', () => {
    it('reveals one item and moves the focus to it', () => {
        const onReveal = jest.fn();
        render(<RevealList items={ITEMS} onReveal={onReveal} />);
        expect(screen.queryByText('One')).toBeNull();
        expect(screen.getByText('0 of 3 open')).toBeVisible();

        revealNext();
        expect(onReveal).toHaveBeenCalledWith(1);
        expect(screen.getByText('One')).toBeVisible();
        expect(screen.getByRole('listitem')).toHaveFocus();
    });

    it('asks first when the item has a message', () => {
        const onReveal = jest.fn();
        render(
            <RevealList
                items={ITEMS}
                defaultRevealedCount={1}
                onReveal={onReveal}
            />
        );
        revealNext();
        expect(
            screen.getByRole('group', { name: 'Are you sure?' })
        ).toHaveFocus();

        fireEvent.keyDown(document, { key: 'Escape' });
        expect(screen.queryByText('Are you sure?')).toBeNull();
        expect(screen.getByRole('button', { name: 'Reveal' })).toHaveFocus();
        expect(onReveal).not.toHaveBeenCalled();

        revealNext();
        fireEvent.click(screen.getByRole('button', { name: 'Open it' }));
        expect(onReveal).toHaveBeenCalledWith(2);
        expect(screen.getByText('Item 2')).toBeVisible();
    });

    it('stays controlled and limits the count', () => {
        const { rerender } = render(
            <RevealList items={ITEMS} revealedCount={0} />
        );
        revealNext();
        expect(screen.queryByText('One')).toBeNull();

        rerender(<RevealList items={ITEMS} revealedCount={99} />);
        expect(screen.getAllByRole('listitem')).toHaveLength(3);
        expect(screen.queryByRole('button')).toBeNull();
    });

    it('blocks the button for one item or for the list', () => {
        const { rerender } = render(<RevealList items={ITEMS} isDisabled />);
        expect(screen.getByRole('button')).toBeDisabled();
        rerender(<RevealList items={[{ content: 'One', isDisabled: true }]} />);
        expect(screen.getByRole('button')).toBeDisabled();
    });

    it('takes own texts and a footer, and renders nothing when empty', () => {
        const { container, rerender } = render(
            <RevealList
                items={ITEMS}
                labels={{ reveal: 'Show', getCount: (n, all) => `${n}/${all}` }}
                renderFooter={(count, total) => `${total - count} left`}
            />
        );
        expect(screen.getByRole('button', { name: 'Show' })).toBeVisible();
        expect(screen.getByText('0/3')).toBeVisible();
        expect(container).toHaveTextContent('3 left');

        rerender(<RevealList items={[]} />);
        expect(container).toBeEmptyDOMElement();
    });
    it('puts the icon where the caller wants it', () => {
        const getItem = () => screen.getByRole('listitem');
        const { rerender } = render(
            <RevealList items={ITEMS} defaultRevealedCount={1} />
        );
        const classes = [getItem().innerHTML];
        (['right', 'top'] as const).forEach((iconPosition) => {
            rerender(
                <RevealList
                    items={ITEMS}
                    defaultRevealedCount={1}
                    iconPosition={iconPosition}
                    iconAlign="start"
                />
            );
            classes.push(getItem().innerHTML);
        });
        expect(new Set(classes).size).toBe(3);
        expect(screen.getByText('One')).toBeVisible();
    });
});
