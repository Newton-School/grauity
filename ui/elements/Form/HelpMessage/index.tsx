import React from 'react';

import { Icon } from '../../Icon';
import {
    StyledHelpMessage,
    StyledHelpMessageMaxCharacters,
    StyledHelpMessageText,
} from '../index.styles';
import { HelpMessageProps } from '../types';

export const HelpMessage = (props: HelpMessageProps) => {
    const { id, children, currentLength, maxLength } = props;

    if (!children && !maxLength) {
        return null;
    }

    return (
        <StyledHelpMessage id={id}>
            {children && (
                <>
                    <Icon
                        name="exclamation-circle"
                        color="currentColor"
                        size="20"
                    />
                    <StyledHelpMessageText>{children}</StyledHelpMessageText>
                </>
            )}
            {maxLength && (
                <StyledHelpMessageMaxCharacters>
                    {currentLength || 0}/{maxLength}
                </StyledHelpMessageMaxCharacters>
            )}
        </StyledHelpMessage>
    );
};

export type { HelpMessageProps };
