import React, { forwardRef, useState } from 'react';

import { useCopyToClipboard } from '../../../hooks';
import { grauityIconName } from '../../core';
import Button, { IconButton } from '../Button';
import VisuallyHidden from '../VisuallyHidden';
import { CopyButtonProps } from './types';

const CopyButton = forwardRef<HTMLButtonElement, CopyButtonProps>(
    (props, ref) => {
        const {
            text,
            label = 'Copy',
            copiedLabel = 'Copied',
            failedLabel = 'Could not copy',
            isIconOnly = false,
            isDisabled = false,
            variant = 'tertiary',
            color = 'neutral',
            size = 'small',
            onCopy,
            ariaLabel,
            ...rest
        } = props;

        const { isCopied, copy } = useCopyToClipboard();
        const [hasFailed, setHasFailed] = useState(false);

        const handleClick = async () => {
            setHasFailed(false);
            const isSuccessful = await copy(text);
            setHasFailed(!isSuccessful);
            onCopy?.(isSuccessful);
        };

        let icon: grauityIconName = 'copy';
        let message = '';
        if (hasFailed) {
            icon = 'exclamation-circle';
            message = failedLabel;
        } else if (isCopied) {
            icon = 'check';
            message = copiedLabel;
        }

        const buttonProps = {
            ...rest,
            ref,
            icon,
            variant,
            color,
            size,
            disabled: isDisabled,
            onClick: handleClick,
        };

        return (
            <>
                {isIconOnly ? (
                    <IconButton
                        {...buttonProps}
                        ariaLabel={ariaLabel ?? label}
                        tooltip={message || label}
                    />
                ) : (
                    <Button {...buttonProps} ariaLabel={ariaLabel}>
                        {message || label}
                    </Button>
                )}
                <VisuallyHidden role="status">{message}</VisuallyHidden>
            </>
        );
    }
);

CopyButton.displayName = 'CopyButton';

export default CopyButton;
