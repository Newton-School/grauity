import React from 'react';

import VisuallyHidden from '../VisuallyHidden';
import { useTextDiffSlot } from './config';
import { StyledTextDiffAdded, StyledTextDiffRemoved } from './TextDiff.styles';
import { splitOuterSpace } from './utils';

interface TextDiffMarkProps {
    type: 'removed' | 'added';
    text: string;
    label: string;
    children?: React.ReactNode;
}

const TextDiffMark = ({ type, text, label, children }: TextDiffMarkProps) => {
    const slot = useTextDiffSlot();
    const Mark =
        type === 'removed' ? StyledTextDiffRemoved : StyledTextDiffAdded;
    const [before, content, after] = splitOuterSpace(text);

    return (
        <>
            {before}
            <Mark {...slot(type)}>
                <VisuallyHidden>{`${label}: `}</VisuallyHidden>
                {content}
            </Mark>
            {children}
            {after}
        </>
    );
};

export default TextDiffMark;
