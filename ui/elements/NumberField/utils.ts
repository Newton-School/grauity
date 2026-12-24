const NUMBER_DRAFT_PATTERN = /^-?\d*\.?\d*$/;

const ONE_COMMA_PATTERN = /^[^.,]*,[^.,]*$/;

const COMMA_GROUP_PATTERN = /^-?[1-9]\d{0,2},\d{3}$/;

const DOT_GROUPS_PATTERN = /^-?[1-9]\d{0,2}(\.\d{3})+,\d*$/;

const hasDecimalComma = (text: string) =>
    DOT_GROUPS_PATTERN.test(text) ||
    (ONE_COMMA_PATTERN.test(text) && !COMMA_GROUP_PATTERN.test(text));

export const cleanNumberText = (text: string) => {
    const compactText = text.replace(/\s/g, '');
    return hasDecimalComma(compactText)
        ? compactText.replace(/\./g, '').replace(',', '.')
        : compactText.replace(/,/g, '');
};

export const isNumberDraft = (text: string, canBeNegative: boolean) =>
    NUMBER_DRAFT_PATTERN.test(text) &&
    (canBeNegative || text.charAt(0) !== '-');

export const parseNumber = (text: string): number | null | undefined => {
    if (text === '') {
        return null;
    }
    return /\d/.test(text) ? Number(text) : undefined;
};

export const formatNumber = (value: number | null) =>
    value === null || Number.isNaN(value) ? '' : String(value);

export const clampNumber = (
    value: number,
    min = -Infinity,
    max = Infinity
): number => Math.min(Math.max(value, min), max);

export const addNumbers = (first: number, second: number) =>
    Number((first + second).toPrecision(15));
