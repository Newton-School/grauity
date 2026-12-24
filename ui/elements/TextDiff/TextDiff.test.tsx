import '@testing-library/jest-dom';

import { fireEvent, render, screen } from '@testing-library/react';
import React from 'react';

import TextDiff from '.';
import { countUnits, getChanges, getResult, getSegments } from './utils';

const BEFORE = 'The office will be closed on Friday.';
const AFTER = 'The office is closed on Monday.';

const createRandom = (start: number) => {
    let seed = start;
    return (limit: number) => {
        seed = (seed * 16807) % 2147483647;
        return seed % limit;
    };
};

const pickMany = <T,>(random: (limit: number) => number, items: T[]): T[] =>
    Array.from({ length: random(16) }, () => items[random(items.length)]);

const getCommonLength = (before: string[], after: string[]): number =>
    before.reduce<number[]>(
        (row, unit) =>
            after.reduce<number[]>(
                (next, other, index) => [
                    ...next,
                    unit === other
                        ? row[index] + 1
                        : Math.max(row[index + 1], next[index]),
                ],
                [0]
            ),
        Array(after.length + 1).fill(0)
    )[after.length];

const joinSide = (
    before: string,
    after: string,
    side: 'removed' | 'added',
    granularity: 'word' | 'line' = 'word'
) =>
    getSegments(before, after, granularity)
        .map((segment) =>
            segment.type === 'same' ? segment.text : segment[side]
        )
        .join('');

describe('TextDiff utils', () => {
    it('finds the changed words', () => {
        expect(getChanges(getSegments(BEFORE, AFTER, 'word'))).toEqual([
            { type: 'change', index: 0, removed: 'will be', added: 'is' },
            { type: 'change', index: 1, removed: 'Friday', added: 'Monday' },
        ]);
    });

    it.each([
        ['', ''],
        ['', 'New text'],
        ['Old text', ''],
        ['same', 'same'],
        ['a b c d e', 'e d c b a'],
        ['one  two\n\nthree', 'one two\nthree four'],
        ['naïve café, 日本語 text', 'naive café; 日本 text!'],
        ['x'.repeat(50), 'y'.repeat(50)],
    ])('gives both texts back from the segments: %j to %j', (before, after) => {
        (['word', 'line'] as const).forEach((granularity) => {
            expect(joinSide(before, after, 'removed', granularity)).toBe(
                before
            );
            expect(joinSide(before, after, 'added', granularity)).toBe(after);
        });
    });

    it('gives both texts back for random edits', () => {
        let seed = 7;
        const next = (limit: number) => {
            seed = (seed * 16807) % 2147483647;
            return seed % limit;
        };
        const words = ['a', 'b', 'c', ' ', '\n', '.', 'dd'];
        const make = () =>
            Array.from({ length: next(30) }, () => words[next(7)]).join('');
        Array.from({ length: 200 }).forEach(() => {
            const [before, after] = [make(), make()];
            expect(joinSide(before, after, 'removed')).toBe(before);
            expect(joinSide(before, after, 'added')).toBe(after);
        });
    });

    it.each(['word', 'line'] as const)(
        'gives both texts back from the decisions for any character: %s',
        (granularity) => {
            const random = createRandom(11);
            const units = [
                'a',
                'the',
                ' ',
                '\n',
                '\r\n',
                '\t',
                '.',
                'don\u2019t',
                'x_1',
                'हिन्दी',
                'é',
                '日本',
                '👩‍💻',
                '👍🏽',
                '🇮🇳',
                '#️⃣',
                '\u0301',
                '\u200d',
                '\ufe0f',
                '\ud83d',
                '\udc00',
                '\u0000',
            ];
            Array.from({ length: 300 }).forEach(() => {
                const before = pickMany(random, units).join('');
                const after = pickMany(random, units).join('');
                const segments = getSegments(before, after, granularity);
                const decide = (decision: 'accepted' | 'rejected') =>
                    getResult(
                        segments,
                        Object.fromEntries(
                            getChanges(segments).map(({ index }) => [
                                index,
                                decision,
                            ])
                        )
                    ).text;
                expect(decide('rejected')).toBe(before);
                expect(decide('accepted')).toBe(after);
            });
        }
    );

    it('makes the smallest number of edits', () => {
        const random = createRandom(23);
        const lines = ['a\n', 'b\n', 'c\n', 'd\n'];
        Array.from({ length: 300 }).forEach(() => {
            const before = pickMany(random, lines);
            const after = pickMany(random, lines);
            const edits = getChanges(
                getSegments(before.join(''), after.join(''), 'line')
            ).reduce(
                (sum, { removed, added }) =>
                    sum +
                    countUnits(removed, 'line') +
                    countUnits(added, 'line'),
                0
            );
            expect(edits).toBe(
                before.length +
                    after.length -
                    2 * getCommonLength(before, after)
            );
        });
    });

    it('keeps small changes small in a long text', () => {
        const words = Array.from({ length: 5000 }, (_, index) =>
            index % 3 ? `w${index}` : 'the'
        );
        const after = words.map((word, index) =>
            index % 500 === 250 ? 'new' : word
        );
        const start = performance.now();
        const changes = getChanges(
            getSegments(words.join(' '), after.join(' '), 'word')
        );
        expect(performance.now() - start).toBeLessThan(500);
        expect(changes).toHaveLength(10);
        changes.forEach(({ added }) => expect(added).toBe('new'));
    });

    it.each([
        ['हिन्दी में', 'हिंदी में', 'हिन्दी', 'हिंदी'],
        ['सही की', 'सही का', 'की', 'का'],
        ['I am 👩‍💻 now', 'I am 👩‍🚀 now', '👩‍💻', '👩‍🚀'],
        ['Good 👍🏽', 'Good 👍🏿', '👍🏽', '👍🏿'],
        ['From 🇮🇳🇺🇸', 'From 🇮🇳🇬🇧', '🇺🇸', '🇬🇧'],
        ['Press #️⃣ now', 'Press *️⃣ now', '#️⃣', '*️⃣'],
        ['Flag 🏴󠁧󠁢󠁥󠁮󠁧󠁿', 'Flag 🏴󠁧󠁢󠁳󠁣󠁴󠁿', '🏴󠁧󠁢󠁥󠁮󠁧󠁿', '🏴󠁧󠁢󠁳󠁣󠁴󠁿'],
    ])(
        'does not cut a character or a word: %s to %s',
        (before, after, removed, added) => {
            expect(getChanges(getSegments(before, after, 'word'))).toEqual([
                { type: 'change', index: 0, removed, added },
            ]);
        }
    );

    it('keeps a space that both sides end with out of the change', () => {
        expect(getSegments('it will be ready', 'it is ready', 'word')).toEqual([
            { type: 'same', text: 'it ' },
            { type: 'change', index: 0, removed: 'will be', added: 'is' },
            { type: 'same', text: ' ready' },
        ]);
    });

    it('keeps the line break in a changed line', () => {
        expect(getSegments('a\nb\nc', 'a\nx\nc', 'line')).toEqual([
            { type: 'same', text: 'a\n' },
            { type: 'change', index: 0, removed: 'b\n', added: 'x\n' },
            { type: 'same', text: 'c' },
        ]);
    });

    it('counts a word with vowel signs as one word', () => {
        expect(countUnits('हिन्दी की किताब', 'word')).toBe(3);
    });

    it('handles a long text', () => {
        const before = Array.from({ length: 6000 }, (_, i) => `w${i}`).join(
            ' '
        );
        const after = before.replace('w10 ', 'x ').replace('w5990', 'y');
        expect(joinSide(before, after, 'added')).toBe(after);
    });

    it('makes the result from the decisions', () => {
        const segments = getSegments(BEFORE, AFTER, 'word');
        expect(getResult(segments, {})).toMatchObject({
            text: BEFORE,
            isComplete: false,
        });
        expect(
            getResult(segments, { 0: 'accepted', 1: 'rejected' })
        ).toMatchObject({
            text: 'The office is closed on Friday.',
            isComplete: true,
        });
    });

    it('counts words and lines', () => {
        expect(countUnits('one, two!', 'word')).toBe(2);
        expect(countUnits('one\ntwo\n', 'line')).toBe(2);
        expect(countUnits('', 'line')).toBe(0);
    });
});

describe('TextDiff', () => {
    it('names removed and added text for a screen reader', () => {
        render(<TextDiff before={BEFORE} after={AFTER} />);
        expect(screen.getAllByText('Removed:')).toHaveLength(2);
        expect(screen.getAllByText('Added:')).toHaveLength(2);
        expect(screen.getByText('2 added, 3 removed')).toBeInTheDocument();
        expect(screen.queryByRole('button')).toBeNull();
    });

    it('shows a text when nothing changed', () => {
        render(<TextDiff before="Same" after="Same" isReviewable />);
        expect(screen.getByText('The texts are the same')).toBeVisible();
        expect(screen.queryByRole('button')).toBeNull();
    });

    it('accepts, rejects and undoes one change', () => {
        const onDecisionsChange = jest.fn();
        render(
            <TextDiff
                before={BEFORE}
                after={AFTER}
                isReviewable
                onDecisionsChange={onDecisionsChange}
            />
        );
        fireEvent.click(
            screen.getByRole('button', { name: 'Accept change 1' })
        );
        expect(onDecisionsChange).toHaveBeenLastCalledWith(
            { 0: 'accepted' },
            expect.objectContaining({
                text: 'The office is closed on Friday.',
                isComplete: false,
            })
        );
        expect(screen.getByRole('status')).toHaveTextContent('1 of 2 reviewed');
        const undo = screen.getByRole('button', {
            name: 'Undo the decision on change 1',
        });
        expect(undo).toHaveFocus();

        fireEvent.click(undo);
        expect(onDecisionsChange).toHaveBeenLastCalledWith(
            {},
            expect.objectContaining({ text: BEFORE })
        );
        expect(
            screen.getByRole('button', { name: 'Accept change 1' })
        ).toHaveFocus();
    });

    it('keeps earlier decisions when the rest is accepted', () => {
        const onDecisionsChange = jest.fn();
        render(
            <TextDiff
                before={BEFORE}
                after={AFTER}
                isReviewable
                defaultDecisions={{ 0: 'rejected' }}
                onDecisionsChange={onDecisionsChange}
            />
        );
        fireEvent.click(screen.getByRole('button', { name: 'Accept all' }));
        expect(onDecisionsChange).toHaveBeenLastCalledWith(
            { 0: 'rejected', 1: 'accepted' },
            expect.objectContaining({
                text: 'The office will be closed on Monday.',
                isComplete: true,
            })
        );
        expect(
            screen.getByRole('button', { name: 'Accept all' })
        ).toBeDisabled();
    });

    it('stays controlled', () => {
        render(
            <TextDiff
                before={BEFORE}
                after={AFTER}
                isReviewable
                decisions={{}}
            />
        );
        fireEvent.click(
            screen.getByRole('button', { name: 'Reject change 2' })
        );
        expect(
            screen.getByRole('button', { name: 'Reject change 2' })
        ).toBeVisible();
    });

    it('drops old decisions when the text changes', () => {
        const { rerender } = render(
            <TextDiff before={BEFORE} after={AFTER} isReviewable />
        );
        fireEvent.click(screen.getByRole('button', { name: 'Accept all' }));
        rerender(<TextDiff before="One" after="Two" isReviewable />);
        expect(screen.getByRole('status')).toHaveTextContent('0 of 1 reviewed');
    });

    it('shows two labelled columns and no review in the split layout', () => {
        render(
            <TextDiff
                before={BEFORE}
                after={AFTER}
                layout="split"
                isReviewable
            />
        );
        expect(screen.getByText('Before')).toBeVisible();
        expect(screen.getByText('After')).toBeVisible();
        expect(screen.queryByRole('button')).toBeNull();
    });

    it('reviews lines', () => {
        const onDecisionsChange = jest.fn();
        render(
            <TextDiff
                before={'a\nb\nc\n'}
                after={'a\nB\nc\nd\n'}
                granularity="line"
                isReviewable
                onDecisionsChange={onDecisionsChange}
            />
        );
        fireEvent.click(
            screen.getByRole('button', { name: 'Accept change 2' })
        );
        expect(onDecisionsChange.mock.calls[0][1].text).toBe('a\nb\nc\nd\n');
    });

    it('can hide the actions and block them', () => {
        const { rerender } = render(
            <TextDiff
                before={BEFORE}
                after={AFTER}
                isReviewable
                showChangeActions={false}
            />
        );
        expect(screen.getAllByRole('button')).toHaveLength(2);

        rerender(
            <TextDiff before={BEFORE} after={AFTER} isReviewable isDisabled />
        );
        screen
            .getAllByRole('button')
            .forEach((button) => expect(button).toBeDisabled());
    });
});
