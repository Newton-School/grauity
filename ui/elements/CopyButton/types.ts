import React from 'react';

import { ButtonProps } from '../Button';
import { IconValue } from '../Icon';

export interface CopyButtonProps
    extends Pick<ButtonProps, 'variant' | 'color' | 'size'>,
        Omit<
            React.ButtonHTMLAttributes<HTMLButtonElement>,
            'children' | 'color' | 'disabled' | 'onClick' | 'onCopy' | 'type'
        > {
    text: string;
    buttonText?: string;
    copiedText?: string;
    failedText?: string;
    copyIcon?: IconValue;
    copiedIcon?: IconValue;
    failedIcon?: IconValue;
    resetAfter?: number;
    isIconOnly?: boolean;
    disabled?: boolean;
    onCopy?: (isCopied: boolean) => void;
    ariaLabel?: string;
}
