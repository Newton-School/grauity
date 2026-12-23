import React, { forwardRef, useId } from 'react';

import { useControllableState } from '../../../hooks';
import { Icon } from '../Icon';
import VisuallyHidden from '../VisuallyHidden';
import {
    StyledChatThinking,
    StyledChevron,
    StyledElapsed,
    StyledHeader,
    StyledLabel,
    StyledStep,
    StyledStepIcon,
    StyledSteps,
    StyledToggle,
} from './ChatThinking.styles';
import { STEP_STATUS } from './constants';
import { ChatThinkingProps } from './types';
import { formatElapsed } from './utils';

const ChatThinking = forwardRef<HTMLDivElement, ChatThinkingProps>(
    (props, ref) => {
        const {
            label = 'Thinking',
            isActive = true,
            elapsedSeconds,
            steps = [],
            isOpen: isOpenProp,
            defaultOpen = false,
            onToggle,
            ...rest
        } = props;

        const stepsId = useId();
        const [isOpen, setIsOpen] = useControllableState(
            isOpenProp,
            defaultOpen,
            onToggle
        );

        const title = (
            <>
                <StyledLabel $isActive={isActive}>{label}</StyledLabel>
                {typeof elapsedSeconds === 'number' && (
                    <StyledElapsed>
                        {formatElapsed(elapsedSeconds)}
                    </StyledElapsed>
                )}
            </>
        );

        return (
            <StyledChatThinking {...rest} ref={ref}>
                {steps.length > 0 ? (
                    <StyledToggle
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={isOpen ? stepsId : undefined}
                        onClick={() => setIsOpen(!isOpen)}
                    >
                        {title}
                        <StyledChevron $isOpen={isOpen}>
                            <Icon
                                name="chevron-down"
                                size="16"
                                color="currentColor"
                            />
                        </StyledChevron>
                    </StyledToggle>
                ) : (
                    <StyledHeader>{title}</StyledHeader>
                )}
                <VisuallyHidden role="status">
                    {isActive ? label : ''}
                </VisuallyHidden>
                {isOpen && steps.length > 0 && (
                    <StyledSteps id={stepsId}>
                        {steps.map((step, index) => {
                            const { icon, color, text } =
                                STEP_STATUS[step.status ?? 'done'];
                            return (
                                <StyledStep key={step.id ?? index}>
                                    <StyledStepIcon
                                        $isActive={step.status === 'active'}
                                    >
                                        <Icon
                                            name={icon}
                                            size="16"
                                            color={color}
                                        />
                                    </StyledStepIcon>
                                    <span>
                                        {step.label}
                                        <VisuallyHidden>
                                            {`, ${text}`}
                                        </VisuallyHidden>
                                    </span>
                                </StyledStep>
                            );
                        })}
                    </StyledSteps>
                )}
            </StyledChatThinking>
        );
    }
);

ChatThinking.displayName = 'ChatThinking';

export default ChatThinking;
