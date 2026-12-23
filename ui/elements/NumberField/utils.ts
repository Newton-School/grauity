const NUMBER_DRAFT_PATTERN = /^-?\d*\.?\d*$/;

export const cleanNumberText = (text: string) => text.replace(/[,\s]/g, '');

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
