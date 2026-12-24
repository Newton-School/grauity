import React from 'react';

import Kbd from '../Kbd';
import { StyledHint, StyledHints } from './CommandPalette.styles';
import { useCommandPaletteSlot } from './config';
import { CommandPaletteLabels } from './types';

interface CommandPaletteFooterProps {
    labels: CommandPaletteLabels;
    hasPage: boolean;
}

const CommandPaletteFooter = ({
    labels,
    hasPage,
}: CommandPaletteFooterProps) => {
    const slot = useCommandPaletteSlot();

    return (
        <StyledHints {...slot('hints')}>
            <StyledHint {...slot('hint')}>
                <Kbd size="small" keys={['up', 'down']} />
                {labels.navigateHint}
            </StyledHint>
            <StyledHint {...slot('hint')}>
                <Kbd size="small" keys={['enter']} />
                {labels.selectHint}
            </StyledHint>
            {hasPage && (
                <StyledHint {...slot('hint')}>
                    <Kbd size="small" keys={['backspace']} />
                    {labels.backHint}
                </StyledHint>
            )}
        </StyledHints>
    );
};

export default CommandPaletteFooter;
