import { ComponentColor } from '../../foundations';

export const getStrengthColor = (ratio: number): ComponentColor => {
    if (ratio <= 0.34) {
        return 'error';
    }
    return ratio <= 0.67 ? 'warning' : 'success';
};
