import React, { useId } from 'react';

import { Icon } from '../Icon';
import Typography from '../Typography';
import {
    StyledChoiceCard,
    StyledChoiceCardContent,
    StyledChoiceCardHeader,
    StyledChoiceCardInput,
    StyledChoiceCardMark,
} from './ChoiceCardGroup.styles';
import { ChoiceCardOption } from './types';

interface ChoiceCardProps {
    option: ChoiceCardOption;
    name: string;
    isMultiple: boolean;
    isSelected: boolean;
    isDisabled: boolean;
    isInvalid: boolean;
    onSelect: () => void;
}

const getTextColor = (isSelected: boolean, isDisabled: boolean) => {
    if (isDisabled) {
        return 'currentColor';
    }
    return isSelected
        ? 'var(--text-emphasis-brand-default, #0673f9)'
        : 'var(--text-emphasis-primary-default, #16191d)';
};

const ChoiceCard = ({
    option,
    name,
    isMultiple,
    isSelected,
    isDisabled,
    isInvalid,
    onSelect,
}: ChoiceCardProps) => {
    const id = useId();
    const { value, title, description, icon, badge } = option;
    const describedBy = [
        description && `${id}-description`,
        badge && `${id}-badge`,
    ]
        .filter(Boolean)
        .join(' ');
    const textColor = getTextColor(isSelected, isDisabled);

    return (
        <StyledChoiceCard $isSelected={isSelected} $isDisabled={isDisabled}>
            <StyledChoiceCardInput
                type={isMultiple ? 'checkbox' : 'radio'}
                name={name}
                value={value}
                checked={isSelected}
                disabled={isDisabled}
                aria-labelledby={`${id}-title`}
                aria-describedby={describedBy || undefined}
                aria-invalid={isInvalid || undefined}
                onChange={onSelect}
            />
            {icon && <Icon name={icon} size="24" color={textColor} />}
            <StyledChoiceCardContent>
                <StyledChoiceCardHeader>
                    <Typography
                        as="span"
                        variant="paragraph-sb-p3"
                        color={textColor}
                        id={`${id}-title`}
                    >
                        {title}
                    </Typography>
                    {badge && <span id={`${id}-badge`}>{badge}</span>}
                </StyledChoiceCardHeader>
                {description && (
                    <Typography
                        as="span"
                        variant="paragraph-md-p4"
                        color={
                            isDisabled
                                ? 'currentColor'
                                : 'var(--text-emphasis-secondary-default, #5b6271)'
                        }
                        id={`${id}-description`}
                    >
                        {description}
                    </Typography>
                )}
            </StyledChoiceCardContent>
            <StyledChoiceCardMark
                aria-hidden="true"
                $isMultiple={isMultiple}
                $isSelected={isSelected}
                $isDisabled={isDisabled}
            >
                {isMultiple && isSelected && (
                    <Icon name="check" size="12" color="currentColor" />
                )}
            </StyledChoiceCardMark>
        </StyledChoiceCard>
    );
};

export default ChoiceCard;
