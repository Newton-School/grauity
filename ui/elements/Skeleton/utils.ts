export const getKeys = (count: number, prefix: string): string[] =>
    Array.from({ length: Math.max(0, count) }, (_, i) => `${prefix}-${i}`);
