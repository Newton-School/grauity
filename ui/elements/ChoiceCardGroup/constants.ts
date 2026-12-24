import { grauityIconName } from '../../core';
import { ChoiceCardStatus } from './types';

export const CHOICE_CARD_STATUS_MAPPING: Record<
    ChoiceCardStatus,
    { icon: grauityIconName; label: string }
> = {
    success: { icon: 'check-circle-filled', label: 'Success' },
    error: { icon: 'close-circle-filled', label: 'Error' },
    warning: { icon: 'exclamation-circle-filled', label: 'Warning' },
};
