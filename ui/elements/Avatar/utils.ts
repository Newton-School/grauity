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
