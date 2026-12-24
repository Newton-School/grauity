import React, { forwardRef, Fragment } from 'react';

import VisuallyHidden from '../VisuallyHidden';
import { configureKbd, useKbdSlot } from './config';
import { StyledKbd, StyledKbdKey, StyledKbdSeparator } from './Kbd.styles';
import { KbdProps } from './types';
import useIsApplePlatform from './useIsApplePlatform';
import usePressedKeys from './usePressedKeys';
import { getKeyLabel, getKeysText } from './utils';

const Kbd = forwardRef<HTMLElement, KbdProps>((props, ref) => {
    const {
        children,
        keys,
        size = 'medium',
        variant = 'raised',
        separator,
        platform = 'auto',
        keyLabels,
        ariaLabel,
        isListening = false,
        ...rest
    } = props;
    const slot = useKbdSlot();

    const isAppleDevice = useIsApplePlatform();
    const isApple = platform === 'auto' ? isAppleDevice : platform === 'apple';
    const names =
        keys ?? (typeof children === 'string' ? [children] : undefined);
    const isPressed = usePressedKeys(names ?? [], isListening, isApple);

    if (!names) {
        return (
            <StyledKbd
                {...slot('root')}
                ref={ref}
                $size={size}
                $variant={variant}
                {...rest}
            >
                <StyledKbdKey
                    {...slot('key')}
                    aria-hidden={ariaLabel ? true : undefined}
                >
                    {children}
                </StyledKbdKey>
                {ariaLabel && <VisuallyHidden>{ariaLabel}</VisuallyHidden>}
            </StyledKbd>
        );
    }

    const labels = names.map((name) => getKeyLabel(name, isApple, keyLabels));

    return (
        <StyledKbd
            {...slot('root')}
            ref={ref}
            $size={size}
            $variant={variant}
            {...rest}
        >
            {labels.map(({ symbol }, index) => (
                <Fragment key={names.slice(0, index + 1).join(' ')}>
                    {index > 0 && separator && (
                        <StyledKbdSeparator
                            {...slot('separator')}
                            aria-hidden="true"
                        >
                            {separator}
                        </StyledKbdSeparator>
                    )}
                    <StyledKbdKey
                        {...slot('key')}
                        aria-hidden="true"
                        data-pressed={isPressed(index) || undefined}
                    >
                        {symbol}
                    </StyledKbdKey>
                </Fragment>
            ))}
            <VisuallyHidden>
                {ariaLabel ?? getKeysText(labels, separator)}
            </VisuallyHidden>
        </StyledKbd>
    );
});

Kbd.displayName = 'NSKbd';

export default configureKbd(Kbd);
