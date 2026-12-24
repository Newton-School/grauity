import {
    FIELD_WEIGHTS,
    MIN_DESCRIPTION_SCORE,
    MIN_LABEL_SCORE,
    SEPARATE_WORDS_WEIGHT,
    STEP_SCORES,
} from './constants';
import { CommandPaletteItem, TextMatch } from './types';

const WORD_START = /^[^\p{L}\p{N}]|^\p{Ll}\p{Lu}/u;

const WORD_BREAK = /[^\p{L}\p{N}]/u;

const foldText = (text: string): string => {
    const lower = text.toLowerCase();
    if (lower.length === text.length && lower.normalize('NFD') === lower) {
        return lower;
    }
    return text
        .split('')
        .map((letter) => letter.normalize('NFD').charAt(0).toLowerCase())
        .map((letter) => letter.charAt(0))
        .join('');
};

const hasLettersInOrder = (text: string, letters: string): boolean => {
    let from = 0;
    return letters.split('').every((letter) => {
        from = text.indexOf(letter, from) + 1;
        return from > 0;
    });
};

interface MatchStep {
    score: number;
    index: number;
    next: MatchStep | null;
}

const MATCH_END: MatchStep = { score: 1, index: -1, next: null };

const getIndexes = (step: MatchStep): number[] =>
    step === MATCH_END ? [] : [step.index, ...getIndexes(step.next)];

const describeLetters = (text: string) => {
    let word = 0;
    return text.split('').map((letter, index) => {
        const isBreak = WORD_BREAK.test(letter);
        const details = {
            word,
            isWordStart:
                index === 0 ||
                WORD_START.test(text.slice(index - 1, index + 1)),
        };
        word += isBreak ? 1 : 0;
        return details;
    });
};

export const matchText = (text: string, search: string): TextMatch | null => {
    const source = foldText(text);
    const query = foldText(search.trim());
    if (!query || !hasLettersInOrder(source, query)) {
        return null;
    }
    const letters = describeLetters(text);
    const cache = new Map<number, MatchStep | null>();

    const getStepScore = (queryIndex: number, from: number, index: number) => {
        if (index === from) {
            return STEP_SCORES.next;
        }
        if (letters[index].isWordStart) {
            return STEP_SCORES.wordStart;
        }
        return queryIndex === 0 || letters[from].word === letters[index].word
            ? STEP_SCORES.sameWord
            : STEP_SCORES.otherWord;
    };

    const visit = (queryIndex: number, from: number): MatchStep | null => {
        if (queryIndex === query.length) {
            return MATCH_END;
        }
        const key = queryIndex * (source.length + 1) + from;
        if (cache.has(key)) {
            return cache.get(key);
        }
        let best: MatchStep | null = null;
        let index = source.indexOf(query[queryIndex], from);
        while (index >= 0) {
            const next = visit(queryIndex + 1, index + 1);
            if (next) {
                const score =
                    next.score * getStepScore(queryIndex, from, index);
                if (score > (best?.score ?? 0)) {
                    best = { score, index, next };
                }
            }
            index = source.indexOf(query[queryIndex], index + 1);
        }
        cache.set(key, best);
        return best;
    };

    const match = visit(0, 0);
    return (
        match && {
            indexes: getIndexes(match),
            score: match.score * (0.9 + (0.1 * query.length) / source.length),
        }
    );
};

export const matchLabel = (label: string, search: string): TextMatch | null => {
    const match = matchText(label, search);
    return match && match.score >= MIN_LABEL_SCORE ? match : null;
};

interface ItemMatch {
    score: number;
    labelIndexes: number[];
    descriptionIndexes: number[];
}

const matchTerm = (
    { label, keywords = [], description = '' }: CommandPaletteItem,
    term: string
): ItemMatch | null => {
    const labelMatch = matchLabel(label, term);
    const labelScore = (labelMatch?.score ?? 0) * FIELD_WEIGHTS.label;
    const keywordScore =
        Math.max(
            0,
            ...keywords.map((keyword) => matchLabel(keyword, term)?.score ?? 0)
        ) * FIELD_WEIGHTS.keyword;
    const descriptionMatch = matchText(description, term);
    const descriptionScore =
        descriptionMatch?.score >= MIN_DESCRIPTION_SCORE
            ? descriptionMatch.score * FIELD_WEIGHTS.description
            : 0;
    const score = Math.max(labelScore, keywordScore, descriptionScore);

    if (score === 0) {
        return null;
    }
    return {
        score,
        labelIndexes: labelMatch?.indexes ?? [],
        descriptionIndexes:
            score === descriptionScore ? descriptionMatch.indexes : [],
    };
};

const matchTerms = (
    item: CommandPaletteItem,
    terms: string[]
): ItemMatch | null => {
    const matches = terms.map((term) => matchTerm(item, term));
    if (matches.includes(null)) {
        return null;
    }
    return {
        score: Math.min(...matches.map(({ score }) => score)),
        labelIndexes: matches.flatMap(({ labelIndexes }) => labelIndexes),
        descriptionIndexes: matches.flatMap(
            ({ descriptionIndexes }) => descriptionIndexes
        ),
    };
};

export const matchItem = (
    item: CommandPaletteItem,
    search: string
): ItemMatch | null => {
    const words = search.trim().split(/\s+/);
    const whole = matchTerms(item, [search]);
    const separate = words.length > 1 ? matchTerms(item, words) : null;

    if (
        separate &&
        separate.score * SEPARATE_WORDS_WEIGHT > (whole?.score ?? 0)
    ) {
        return {
            ...separate,
            score: separate.score * SEPARATE_WORDS_WEIGHT,
        };
    }
    return whole;
};

export interface TextPart {
    text: string;
    start: number;
    isMatch: boolean;
}

export const getTextParts = (text: string, indexes: number[]): TextPart[] => {
    const matches = new Set(indexes);

    return text.split('').reduce<TextPart[]>((parts, letter, index) => {
        const isMatch = matches.has(index);
        const last = parts[parts.length - 1];
        if (last && last.isMatch === isMatch) {
            last.text += letter;
        } else {
            parts.push({ text: letter, start: index, isMatch });
        }
        return parts;
    }, []);
};
