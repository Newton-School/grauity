import React, { forwardRef } from 'react';

import { useCopyToClipboard } from '../../../hooks';
import { withDefaultProps } from '../../config';
import Button, { IconButton } from '../Button';
import IconSwap from '../IconSwap';
import VisuallyHidden from '../VisuallyHidden';
import { CopyState, StyledCopyIcon } from './CopyButton.styles';
import { CopyButtonProps } from './types';

const CopyButton = forwardRef<HTMLButtonElement, CopyButtonProps>(
    (props, ref) => {
        const {
            text,
            buttonText = 'Copy',
            copiedText = 'Copied',
            failedText = 'Could not copy',
            copyIcon = 'copy',
            copiedIcon = 'check',
            failedIcon = 'exclamation-circle',
            resetAfter,
            isIconOnly = false,
            disabled = false,
            variant = 'tertiary',
            color = 'neutral',
            size = 'small',
            onCopy,
            ariaLabel,
            ...rest
        } = props;

        const { isCopied, hasFailed, copy } = useCopyToClipboard(resetAfter);

        const handleClick = async () => {
            const isSuccessful = await copy(text);
            onCopy?.(isSuccessful);
        };

        let state: CopyState = 'idle';
        if (hasFailed) {
            state = 'failed';
        } else if (isCopied) {
            state = 'copied';
        }

        const { icon, message } = {
            idle: { icon: copyIcon, message: '' },
            copied: { icon: copiedIcon, message: copiedText },
            failed: { icon: failedIcon, message: failedText },
        }[state];

        const buttonProps = {
            ...rest,
            ref,
            icon: icon && (
                <StyledCopyIcon
                    $state={state}
                    $isTinted={variant !== 'primary'}
                >
                    <IconSwap icon={icon} size="16" isDrawn />
                </StyledCopyIcon>
            ),
            variant,
            color,
            size,
            disabled,
            onClick: handleClick,
        };

        return (
            <>
                {isIconOnly ? (
                    <IconButton
                        {...buttonProps}
                        ariaLabel={ariaLabel ?? buttonText}
                        tooltip={message || buttonText}
                    />
                ) : (
                    <Button {...buttonProps} ariaLabel={ariaLabel}>
                        {message || buttonText}
                    </Button>
                )}
                <VisuallyHidden role="status">{message}</VisuallyHidden>
            </>
        );
    }
);

CopyButton.displayName = 'NSCopyButton';

export default withDefaultProps('CopyButton', CopyButton);
