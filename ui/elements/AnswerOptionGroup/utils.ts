import { AnswerOptionState, AnswerResult } from './types';

const LETTER_COUNT = 26;
const CODE_OF_A = 65;

const NEXT_KEYS = ['ArrowDown', 'ArrowRight'];
const PREVIOUS_KEYS = ['ArrowUp', 'ArrowLeft'];

export const getOptionLetter = (index: number): string =>
    index < LETTER_COUNT
        ? String.fromCharCode(CODE_OF_A + index)
        : String(index + 1);

export const getOptionState = (
    isSelected: boolean,
    isCorrect: boolean,
    hasResults: boolean
): AnswerOptionState => {
    if (!hasResults) {
        return isSelected ? 'selected' : 'idle';
    }
    if (isSelected) {
        return isCorrect ? 'correct' : 'incorrect';
    }
    return isCorrect ? 'missed' : 'idle';
};

export const isResult = (state: AnswerOptionState): state is AnswerResult =>
    state !== 'idle' && state !== 'selected';

export const getResultText = (
    result: AnswerResult,
    isMultiple: boolean
): string => {
    if (result === 'missed') {
        return isMultiple ? 'Missed answer' : 'Correct answer';
    }
    return result === 'correct' ? 'Correct' : 'Incorrect';
};

export const getSummary = (value: string[], correctValues: string[]) => {
    if (value.length === 0) {
        return 'You did not answer';
    }
    const correctCount = value.filter((item) =>
        correctValues.includes(item)
    ).length;
    if (
        correctCount === value.length &&
        correctCount === correctValues.length
    ) {
        return 'Your answer is correct';
    }
    return correctCount > 0
        ? 'Your answer is partly correct'
        : 'Your answer is incorrect';
};

export const getTargetIndex = (
    key: string,
    currentIndex: number,
    enabledIndexes: number[]
): number => {
    const position = enabledIndexes.indexOf(currentIndex);
    const count = enabledIndexes.length;
    if (NEXT_KEYS.includes(key)) {
        return enabledIndexes[(position + 1) % count];
    }
    if (PREVIOUS_KEYS.includes(key)) {
        return enabledIndexes[(position - 1 + count) % count];
    }
    const letterIndex =
        key.length === 1 ? key.toUpperCase().charCodeAt(0) - CODE_OF_A : -1;
    return letterIndex < LETTER_COUNT && enabledIndexes.includes(letterIndex)
        ? letterIndex
        : -1;
};

export const isArrowKey = (key: string): boolean =>
    NEXT_KEYS.includes(key) || PREVIOUS_KEYS.includes(key);
