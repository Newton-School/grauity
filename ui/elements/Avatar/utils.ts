import { ComponentColor } from '../../foundations';

const NAME_COLORS: ComponentColor[] = [
    'brand',
    'purple',
    'success',
    'yellow',
    'warning',
];

const getFirstCharacter = (word: string) => Array.from(word)[0];

export const getInitials = (name?: string | null): string => {
    const words = String(name ?? '')
        .trim()
        .split(/\s+/)
        .filter(Boolean);

    if (words.length === 0) {
        return '';
    }
    const first = getFirstCharacter(words[0]);
    const last =
        words.length > 1 ? getFirstCharacter(words[words.length - 1]) : '';

    return `${first}${last}`.toUpperCase();
};

export const getColorFromName = (name?: string | null): ComponentColor => {
    const text = String(name ?? '').trim();
    if (!text) {
        return 'neutral';
    }
    const sum = Array.from(text).reduce(
        (total, character) => (total * 33 + character.codePointAt(0)) % 10007,
        5381
    );
    return NAME_COLORS[sum % NAME_COLORS.length];
};
