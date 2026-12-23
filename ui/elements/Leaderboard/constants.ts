import { grauityIconName } from '../../core';

export const TOP_RANKS: Record<
    number,
    { icon: grauityIconName; color: string; background: string; text: string }
> = {
    1: {
        icon: 'crown-filled',
        color: 'var(--text-emphasis-yellow-default, #d17300)',
        background: 'var(--bg-subtle-yellow-default, #fff3d6)',
        text: '1st',
    },
    2: {
        icon: 'medal-filled',
        color: 'var(--text-emphasis-secondary-default, #5b6271)',
        background: 'var(--bg-subtle-tertiary-default, #edeff3)',
        text: '2nd',
    },
    3: {
        icon: 'medal',
        color: 'var(--text-emphasis-warning-default, #de5a02)',
        background: 'var(--bg-subtle-warning-default, #fff1e5)',
        text: '3rd',
    },
};
