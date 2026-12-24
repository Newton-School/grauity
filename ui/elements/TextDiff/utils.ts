import { MAX_DIFF_EDITS } from './constants';
import {
    TextDiffDecisions,
    TextDiffGranularity,
    TextDiffResult,
    TextDiffSegment,
} from './types';

const EMOJI =
    '\\p{Extended_Pictographic}[\\p{M}\\p{Emoji_Modifier}\\u{e0020}-\\u{e007f}]*';

const WORD_PATTERN = [
    '\\s+',
    `${EMOJI}(?:\\u200d${EMOJI})*`,
    '\\p{Regional_Indicator}{2}',
    '[\\p{L}\\p{M}\\p{N}_\\u0027\\u2019\\u200c\\u200d-]+',
    '[^\\s\\p{L}\\p{M}\\p{N}_]\\p{M}*',
].join('|');

const TOKEN_PATTERNS: Record<TextDiffGranularity, RegExp> = {
    word: new RegExp(WORD_PATTERN, 'gu'),
    line: /[^\n]*\n|[^\n]+$/g,
};

const tokenize = (text: string, granularity: TextDiffGranularity) =>
    text.match(TOKEN_PATTERNS[granularity]) ?? [];

type Operation = { type: 'same' | 'removed' | 'added'; text: string };

const getCommonLength = (first: string[], second: string[]) => {
    const limit = Math.min(first.length, second.length);
    let length = 0;
    while (length < limit && first[length] === second[length]) {
        length += 1;
    }
    return length;
};

const toOperations = (type: Operation['type'], tokens: string[]) =>
    tokens.map<Operation>((text) => ({ type, text }));

const replaceAll = (before: string[], after: string[]): Operation[] => [
    ...toOperations('removed', before),
    ...toOperations('added', after),
];

const isInsertion = (
    ends: Int32Array,
    center: number,
    diagonal: number,
    edits: number
) =>
    diagonal === -edits ||
    (diagonal !== edits &&
        ends[center + diagonal - 1] < ends[center + diagonal + 1]);

const readOperations = (
    before: string[],
    after: string[],
    steps: Int32Array[]
): Operation[] => {
    const operations: Operation[] = [];
    let row = before.length;
    let column = after.length;
    for (let edits = steps.length - 1; edits > 0; edits -= 1) {
        const ends = steps[edits];
        const center = edits + 1;
        const diagonal = row - column;
        const isAdded = isInsertion(ends, center, diagonal, edits);
        const startDiagonal = isAdded ? diagonal + 1 : diagonal - 1;
        const startRow = ends[center + startDiagonal];
        const startColumn = startRow - startDiagonal;
        while (row > startRow && column > startColumn) {
            row -= 1;
            column -= 1;
            operations.push({ type: 'same', text: before[row] });
        }
        operations.push(
            isAdded
                ? { type: 'added', text: after[startColumn] }
                : { type: 'removed', text: before[startRow] }
        );
        row = startRow;
        column = startColumn;
    }
    while (row > 0) {
        row -= 1;
        operations.push({ type: 'same', text: before[row] });
    }
    return operations.reverse();
};

const diffMiddle = (before: string[], after: string[]): Operation[] => {
    const rows = before.length;
    const columns = after.length;
    if (!rows || !columns) {
        return replaceAll(before, after);
    }

    const limit = Math.min(rows + columns, MAX_DIFF_EDITS);
    const center = limit + 1;
    const ends = new Int32Array(2 * limit + 3);
    const steps: Int32Array[] = [];
    for (let edits = 0; edits <= limit; edits += 1) {
        steps.push(ends.slice(center - edits - 1, center + edits + 2));
        for (let diagonal = -edits; diagonal <= edits; diagonal += 2) {
            let row = isInsertion(ends, center, diagonal, edits)
                ? ends[center + diagonal + 1]
                : ends[center + diagonal - 1] + 1;
            let column = row - diagonal;
            while (
                row < rows &&
                column < columns &&
                before[row] === after[column]
            ) {
                row += 1;
                column += 1;
            }
            ends[center + diagonal] = row;
            if (row >= rows && column >= columns) {
                return readOperations(before, after, steps);
            }
        }
    }
    return replaceAll(before, after);
};

const diffTokens = (before: string[], after: string[]): Operation[] => {
    const start = getCommonLength(before, after);
    const end = getCommonLength(
        before.slice(start).reverse(),
        after.slice(start).reverse()
    );
    return [
        ...toOperations('same', before.slice(0, start)),
        ...diffMiddle(
            before.slice(start, before.length - end),
            after.slice(start, after.length - end)
        ),
        ...toOperations('same', before.slice(before.length - end)),
    ];
};

const isBridge = (text: string) => /^[^\S\n]+$/.test(text);

const getEndSpace = (text: string) => text.slice(text.trimEnd().length);

const getSharedSpace = ({ removed, added }: TextDiffSegment) => {
    const space = getEndSpace(removed);
    return space === getEndSpace(added) ? space : '';
};

export const getSegments = (
    before: string,
    after: string,
    granularity: TextDiffGranularity
): TextDiffSegment[] => {
    const operations = diffTokens(
        tokenize(before, granularity),
        tokenize(after, granularity)
    );
    const segments: TextDiffSegment[] = [];
    let changeCount = 0;

    operations.forEach((operation, position) => {
        const last = segments[segments.length - 1];
        const next = operations[position + 1];
        if (operation.type === 'same') {
            const joinsChanges =
                last?.type === 'change' &&
                next &&
                next.type !== 'same' &&
                granularity === 'word' &&
                isBridge(operation.text);
            if (joinsChanges) {
                last.removed += operation.text;
                last.added += operation.text;
            } else if (last?.type === 'same') {
                last.text += operation.text;
            } else {
                const space =
                    last && granularity === 'word' ? getSharedSpace(last) : '';
                if (space) {
                    last.removed = last.removed.slice(0, -space.length);
                    last.added = last.added.slice(0, -space.length);
                }
                segments.push({ type: 'same', text: space + operation.text });
            }
            return;
        }
        if (last?.type === 'change') {
            last[operation.type] += operation.text;
            return;
        }
        segments.push({
            type: 'change',
            index: changeCount,
            removed: '',
            added: '',
            [operation.type]: operation.text,
        });
        changeCount += 1;
    });

    return segments;
};

export const getChanges = (segments: TextDiffSegment[]) =>
    segments.filter(({ type }) => type === 'change');

export const getResult = (
    segments: TextDiffSegment[],
    decisions: TextDiffDecisions
): TextDiffResult => ({
    text: segments
        .map((segment) => {
            if (segment.type === 'same') {
                return segment.text;
            }
            return decisions[segment.index] === 'accepted'
                ? segment.added
                : segment.removed;
        })
        .join(''),
    decisions,
    isComplete: getChanges(segments).every(({ index }) => decisions[index]),
});

export const splitLines = (text: string) =>
    text ? text.replace(/\n$/, '').split('\n') : [];

const isWord = (token: string) => /[\p{L}\p{N}]/u.test(token);

export const countUnits = (text: string, granularity: TextDiffGranularity) => {
    const units =
        granularity === 'line'
            ? splitLines(text)
            : tokenize(text, 'word').filter(isWord);
    return units.length;
};

export const splitOuterSpace = (text: string) => {
    const start = text.length - text.trimStart().length;
    const end = text.trimEnd().length;
    return start < end
        ? [text.slice(0, start), text.slice(start, end), text.slice(end)]
        : ['', text, ''];
};
