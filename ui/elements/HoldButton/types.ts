import React from 'react';

import { type SlotProps } from '../../config';
import { ButtonProps } from '../Button/types';
import { IconValue } from '../Icon';
import { type HoldButtonSlot } from './config';

export interface HoldButtonLabels {
    description: string;
    confirm: string;
    done: string;
}

export interface HoldButtonProps
    extends Omit<
            ButtonProps,
            'onClick' | 'as' | 'href' | 'target' | 'rel' | 'type'
        >,
        SlotProps<HoldButtonSlot> {
    onConfirm: () => void;
    onHoldChange?: (isHolding: boolean) => void;
    holdDuration?: number;
    doneIcon?: IconValue;
    doneDuration?: number;
    labels?: Partial<HoldButtonLabels>;
}
