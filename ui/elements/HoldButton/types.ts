import React from 'react';

import { SlotProps } from '../../slots';
import { ButtonProps } from '../Button/types';
import { HoldButtonSlot } from './slots';

export interface HoldButtonLabels {
    description: string;
    pressAgain: string;
}

export interface HoldButtonProps
    extends Omit<ButtonProps, 'onClick' | 'type' | 'showAnimationOnClick'>,
        SlotProps<HoldButtonSlot> {
    onConfirm: () => void;
    onHoldStart?: () => void;
    onHoldCancel?: () => void;
    holdDuration?: number;
    holdingText?: React.ReactNode;
    labels?: Partial<HoldButtonLabels>;
}

export type HoldState = 'idle' | 'holding' | 'confirmed';
