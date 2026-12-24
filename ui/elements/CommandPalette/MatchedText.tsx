import React from 'react';

import { StyledMatch } from './CommandPalette.styles';
import { useCommandPaletteSlot } from './config';
import { getTextParts } from './matching';

interface MatchedTextProps {
    text: string;
    indexes: number[];
}

const MatchedText = ({ text, indexes }: MatchedTextProps) => {
    const slot = useCommandPaletteSlot();

    if (indexes.length === 0) {
        return <>{text}</>;
    }
    return (
        <>
            {getTextParts(text, indexes).map((part) =>
                part.isMatch ? (
                    <StyledMatch {...slot('match')} key={part.start}>
                        {part.text}
                    </StyledMatch>
                ) : (
                    part.text
                )
            )}
        </>
    );
};

export default MatchedText;
