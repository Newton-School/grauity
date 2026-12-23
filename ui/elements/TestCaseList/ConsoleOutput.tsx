import React, { forwardRef, useState } from 'react';

import { useCopyToClipboard } from '../../../hooks';
import { IconButton } from '../Button';
import { Icon } from '../Icon';
import VisuallyHidden from '../VisuallyHidden';
import {
    StyledConsoleBody,
    StyledConsoleEmpty,
    StyledConsoleHeader,
    StyledConsoleOutput,
    StyledErrorStream,
    StyledErrorTitle,
    StyledStream,
} from './ConsoleOutput.styles';
import { ConsoleOutputProps } from './types';

const ConsoleOutput = forwardRef<HTMLDivElement, ConsoleOutputProps>(
    (props, ref) => {
        const {
            stdout,
            stderr,
            title = 'Console output',
            emptyMessage = 'No output',
            ...rest
        } = props;

        const { isCopied, copy } = useCopyToClipboard();
        const [hasCopyFailed, setHasCopyFailed] = useState(false);
        const text = [stdout, stderr].filter(Boolean).join('\n');
        const failureText = hasCopyFailed ? 'Could not copy the output' : '';

        const handleCopy = async () => {
            const isDone = await copy(text);
            setHasCopyFailed(!isDone);
        };

        return (
            <StyledConsoleOutput {...rest} ref={ref}>
                <StyledConsoleHeader>
                    <span>{title}</span>
                    {text && (
                        <IconButton
                            icon={isCopied ? 'check' : 'copy'}
                            iconSize="16"
                            ariaLabel={isCopied ? 'Copied' : 'Copy output'}
                            variant="tertiary"
                            color="neutral"
                            size="small"
                            onClick={handleCopy}
                        />
                    )}
                    <VisuallyHidden role="status">
                        {isCopied ? 'Output copied' : failureText}
                    </VisuallyHidden>
                </StyledConsoleHeader>
                {text ? (
                    <StyledConsoleBody aria-label={title}>
                        {stdout && <StyledStream>{stdout}</StyledStream>}
                        {stderr && (
                            <StyledErrorStream>
                                <StyledErrorTitle>
                                    <Icon
                                        name="exclamation-circle"
                                        size="16"
                                        color="currentColor"
                                    />
                                    Errors
                                </StyledErrorTitle>
                                <StyledStream>{stderr}</StyledStream>
                            </StyledErrorStream>
                        )}
                    </StyledConsoleBody>
                ) : (
                    <StyledConsoleEmpty>{emptyMessage}</StyledConsoleEmpty>
                )}
            </StyledConsoleOutput>
        );
    }
);

ConsoleOutput.displayName = 'ConsoleOutput';

export default ConsoleOutput;
