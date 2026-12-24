import React, { forwardRef, useId } from 'react';

import { useControllableState } from '../../../hooks';
import { IconSlot } from '../Icon';
import VisuallyHidden from '../VisuallyHidden';
import {
    StyledChatThinking,
    StyledChevron,
    StyledElapsed,
    StyledHeader,
    StyledHeaderIcon,
    StyledLabel,
    StyledOrbitLoader,
    StyledStep,
    StyledStepDescription,
    StyledStepIcon,
    StyledSteps,
    StyledStepText,
    StyledToggle,
} from './ChatThinking.styles';
import { configureChatThinking, useChatThinkingSlot } from './config';
import { STEP_STATUS } from './constants';
import { ChatThinkingProps } from './types';
import { formatElapsed as formatElapsedDefault } from './utils';

const ChatThinking = forwardRef<HTMLDivElement, ChatThinkingProps>(
    (props, ref) => {
        const {
            label = 'Thinking',
            icon,
            toggleIcon = 'chevron-down',
            isActive = true,
            elapsedSeconds,
            formatElapsed = formatElapsedDefault,
            steps = [],
            isOpen: isOpenProp,
            defaultOpen = false,
            onToggle,
            ...rest
        } = props;
        const slot = useChatThinkingSlot();

        const stepsId = useId();
        const [isOpen, setIsOpen] = useControllableState(
            isOpenProp,
            defaultOpen,
            onToggle
        );

        const title = (
            <>
                {icon === undefined && isActive ? (
                    <StyledOrbitLoader
                        {...slot('orbitLoader')}
                        aria-hidden="true"
                    />
                ) : (
                    icon && (
                        <StyledHeaderIcon>
                            <IconSlot
                                icon={icon}
                                size="16"
                                color="currentColor"
                            />
                        </StyledHeaderIcon>
                    )
                )}
                <StyledLabel {...slot('label')} $isActive={isActive}>
                    {label}
                </StyledLabel>
                {typeof elapsedSeconds === 'number' && (
                    <StyledElapsed {...slot('elapsed')}>
                        {formatElapsed(elapsedSeconds)}
                    </StyledElapsed>
                )}
            </>
        );

        return (
            <StyledChatThinking {...slot('root')} {...rest} ref={ref}>
                {steps.length > 0 ? (
                    <StyledToggle
                        {...slot('toggle')}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={isOpen ? stepsId : undefined}
                        onClick={() => setIsOpen(!isOpen)}
                    >
                        {title}
                        <StyledChevron {...slot('chevron')} $isOpen={isOpen}>
                            <IconSlot
                                icon={toggleIcon}
                                size="16"
                                color="currentColor"
                            />
                        </StyledChevron>
                    </StyledToggle>
                ) : (
                    <StyledHeader {...slot('header')}>{title}</StyledHeader>
                )}
                <VisuallyHidden role="status">
                    {isActive ? label : ''}
                </VisuallyHidden>
                {isOpen && steps.length > 0 && (
                    <StyledSteps {...slot('steps')} id={stepsId}>
                        {steps.map((step, index) => {
                            const status = STEP_STATUS[step.status ?? 'done'];
                            return (
                                <StyledStep
                                    {...slot('step')}
                                    key={step.id ?? index}
                                >
                                    <StyledStepIcon
                                        {...slot('stepIcon')}
                                        $isActive={step.status === 'active'}
                                    >
                                        <IconSlot
                                            icon={
                                                step.icon === undefined
                                                    ? status.icon
                                                    : step.icon
                                            }
                                            size="16"
                                            color={status.color}
                                        />
                                    </StyledStepIcon>
                                    <StyledStepText
                                        {...slot('stepText')}
                                        $isPending={step.status === 'pending'}
                                    >
                                        <span>{step.label}</span>
                                        <VisuallyHidden>
                                            {`, ${
                                                step.statusLabel ?? status.text
                                            }`}
                                        </VisuallyHidden>
                                        {step.description && (
                                            <StyledStepDescription
                                                {...slot('stepDescription')}
                                            >
                                                {step.description}
                                            </StyledStepDescription>
                                        )}
                                    </StyledStepText>
                                </StyledStep>
                            );
                        })}
                    </StyledSteps>
                )}
            </StyledChatThinking>
        );
    }
);

ChatThinking.displayName = 'NSChatThinking';

export default configureChatThinking(ChatThinking);
