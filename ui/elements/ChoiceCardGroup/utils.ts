import { ChoiceCardMarker } from './types';

const LETTER_COUNT = 26;
const CODE_OF_A = 65;

export const getMarkerText = (
    marker: ChoiceCardMarker,
    index: number
): string | null => {
    if (marker === 'number' || (marker === 'letter' && index >= LETTER_COUNT)) {
        return String(index + 1);
    }
    return marker === 'letter' ? String.fromCharCode(CODE_OF_A + index) : null;
};
