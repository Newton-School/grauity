import { IconAnimation } from './types';

type Movement = Exclude<IconAnimation, 'auto'>;

const MOVEMENTS: [RegExp, Movement][] = [
    [
        /(arrow|chevron|caret|angle).*(right)|^(send|log-out|external)/,
        'nudge-right',
    ],
    [/(arrow|chevron|caret|angle).*(left)/, 'nudge-left'],
    [/(arrow|chevron|caret|angle).*(up)|upload|rocket/, 'nudge-up'],
    [/(arrow|chevron|caret|angle).*(down)|download/, 'nudge-down'],
    [/gear|refresh|sync|reload|plus$|close$/, 'turn'],
    [/bell|key|flag/, 'swing'],
    [/bin|trash|exclamation|warning/, 'shake'],
    [/heart|star|fire|lightning/, 'beat'],
];

export const getIconAnimation = (
    animation: IconAnimation | undefined,
    name: string
): Movement | null => {
    if (animation !== 'auto') {
        return animation ?? null;
    }
    return MOVEMENTS.find(([pattern]) => pattern.test(name))?.[1] ?? 'pop';
};
