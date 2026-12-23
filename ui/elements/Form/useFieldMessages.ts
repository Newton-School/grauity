import { useId } from 'react';

interface FieldMessagesOptions {
    hasHelpMessage: boolean;
    hasErrorMessage: boolean;
    describedBy?: string;
}

export const useFieldMessages = ({
    hasHelpMessage,
    hasErrorMessage,
    describedBy,
}: FieldMessagesOptions) => {
    const id = useId();
    const helpMessageId = `help-message-${id}`;
    const errorMessageId = `error-message-${id}`;

    const describedByIds = [
        describedBy,
        hasHelpMessage && helpMessageId,
        hasErrorMessage && errorMessageId,
    ]
        .filter(Boolean)
        .join(' ');

    return {
        helpMessageId,
        errorMessageId,
        ariaDescribedBy: describedByIds || undefined,
        ariaInvalid: hasErrorMessage || undefined,
    };
};
