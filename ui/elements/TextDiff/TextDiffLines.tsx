import React from 'react';

import VisuallyHidden from '../VisuallyHidden';
import { useTextDiffSlot } from './config';
import {
    StyledTextDiffLine,
    StyledTextDiffLineMark,
    StyledTextDiffLineText,
} from './TextDiff.styles';
import { splitLines } from './utils';

const MARKS = { same: ' ', removed: '-', added: '+' };

interface TextDiffLinesProps {
    type: 'same' | 'removed' | 'added';
    text: string;
    label?: string;
}

const TextDiffLines = ({ type, text, label }: TextDiffLinesProps) => {
    const slot = useTextDiffSlot();
    const lines = splitLines(text).map((line, index) => ({
        id: `${type}-${index}`,
        line,
    }));

    return (
        <>
            {lines.map(({ id, line }) => (
                <StyledTextDiffLine {...slot('line')} key={id} $type={type}>
                    <StyledTextDiffLineMark
                        {...slot('lineMark')}
                        aria-hidden="true"
                        $type={type}
                    >
                        {MARKS[type]}
                    </StyledTextDiffLineMark>
                    <StyledTextDiffLineText {...slot('lineText')}>
                        {label && (
                            <VisuallyHidden>{`${label}: `}</VisuallyHidden>
                        )}
                        {line || ' '}
                    </StyledTextDiffLineText>
                </StyledTextDiffLine>
            ))}
        </>
    );
};

export default TextDiffLines;
