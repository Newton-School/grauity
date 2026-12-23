import React from 'react';

import { ButtonProps } from '../Button';

export interface CopyButtonProps
    extends Pick<ButtonProps, 'variant' | 'color' | 'size'>,
        Omit<
            React.ButtonHTMLAttributes<HTMLButtonElement>,
            'children' | 'color' | 'disabled' | 'onClick' | 'onCopy' | 'type'
        > {
    text: string;
    label?: string;
    copiedLabel?: string;
    failedLabel?: string;
    isIconOnly?: boolean;
    isDisabled?: boolean;
    onCopy?: (isCopied: boolean) => void;
    ariaLabel?: string;
}
