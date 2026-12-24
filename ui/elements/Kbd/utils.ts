import React from 'react';

import { APPLE_KEYS, OTHER_KEYS } from './constants';
import { KbdKeyLabel, KbdKeyLabels } from './types';

export const getKeyLabel = (
    key: string,
    isApple: boolean,
    keyLabels: KbdKeyLabels = {}
): Required<KbdKeyLabel> => {
    const name = key.length > 1 ? key.trim().toLowerCase() : key;
    const fallback = key.length === 1 ? key.toUpperCase() : key;

    return {
        symbol: fallback,
        word: fallback,
        ...(isApple ? APPLE_KEYS : OTHER_KEYS)[name],
        ...keyLabels[name],
    };
};

export const getKeysText = (
    labels: KbdKeyLabel[],
    separator?: React.ReactNode
): string => {
    const isSpoken =
        typeof separator === 'string' && /[\p{L}\p{N}]/u.test(separator);

    return labels
        .map(({ word }) => word)
        .join(isSpoken ? ` ${(separator as string).trim()} ` : ' ');
};
