import { AnimatePresence } from 'framer-motion';
import React, { forwardRef } from 'react';

import GrauityLazyMotion from '../../../common/motion';
import { useEscapeKey, useHotkey } from '../../../hooks';
import { MOTION_TRANSITIONS } from '../../foundations';
import { StyledCommandPaletteOverlay } from './CommandPalette.styles';
import CommandPalettePanel from './CommandPalettePanel';
import { configureCommandPalette, useCommandPaletteSlot } from './config';
import { OVERLAY_COLOR } from './constants';
import { CommandPaletteProps } from './types';

const OVERLAY_CONTENT_STYLE = {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'flex-start',
    boxSizing: 'border-box' as const,
    paddingTop: 'var(--command-palette-top)',
};

const CommandPalette = forwardRef<HTMLDivElement, CommandPaletteProps>(
    ({ isOpen, onClose, hotkey, onOpenRequest, ...rest }, ref) => {
        const slot = useCommandPaletteSlot();

        useEscapeKey(isOpen, () => onClose('escape'));

        useHotkey(hotkey, () => {
            if (isOpen) {
                onClose('hotkey');
            } else {
                onOpenRequest?.();
            }
        });

        return (
            <GrauityLazyMotion>
                <AnimatePresence>
                    {isOpen && (
                        <StyledCommandPaletteOverlay
                            {...slot('overlay', {
                                style: OVERLAY_CONTENT_STYLE,
                            })}
                            data-testid="testid-command-palette-overlay"
                            onOverlayClick={() => onClose('overlay')}
                            overlayColor={OVERLAY_COLOR}
                            shouldTintOverlay
                            shouldDisableScroll
                            shouldTrapFocus
                            shouldReturnFocus
                            animationDuration={
                                MOTION_TRANSITIONS.popoverEnter.duration
                            }
                            exitAnimationDuration={
                                MOTION_TRANSITIONS.popoverExit.duration
                            }
                        >
                            <CommandPalettePanel
                                {...rest}
                                ref={ref}
                                onClose={onClose}
                            />
                        </StyledCommandPaletteOverlay>
                    )}
                </AnimatePresence>
            </GrauityLazyMotion>
        );
    }
);

CommandPalette.displayName = 'NSCommandPalette';

export default configureCommandPalette(CommandPalette);
