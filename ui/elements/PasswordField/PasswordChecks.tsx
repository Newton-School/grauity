import React from 'react';

import { DrawnMark } from '../Icon';
import VisuallyHidden from '../VisuallyHidden';
import { usePasswordFieldSlot } from './config';
import {
    StyledPasswordMeter,
    StyledPasswordRequirement,
    StyledPasswordRequirementMark,
    StyledPasswordRequirements,
    StyledPasswordSegment,
    StyledPasswordStrength,
    StyledPasswordStrengthLabel,
} from './PasswordField.styles';
import { PasswordFieldProps } from './types';
import { getStrengthColor } from './utils';

interface PasswordChecksProps
    extends Pick<
        PasswordFieldProps,
        | 'getStrength'
        | 'maxStrength'
        | 'strengthLabel'
        | 'requirements'
        | 'requirementMetLabel'
        | 'requirementNotMetLabel'
    > {
    value: string;
    requirementsId: string;
}

const PasswordChecks = ({
    value,
    getStrength,
    maxStrength,
    strengthLabel,
    requirements,
    requirementMetLabel,
    requirementNotMetLabel,
    requirementsId,
}: PasswordChecksProps) => {
    const slot = usePasswordFieldSlot();

    const strength = value && getStrength ? getStrength(value) : null;
    const score = Math.min(strength?.score ?? 0, maxStrength);
    const color = strength?.color ?? getStrengthColor(score / maxStrength);

    return (
        <>
            {getStrength && (
                <StyledPasswordStrength {...slot('strength')}>
                    <StyledPasswordMeter
                        {...slot('meter')}
                        role="meter"
                        aria-label={strengthLabel}
                        aria-valuemin={0}
                        aria-valuemax={maxStrength}
                        aria-valuenow={score}
                        aria-valuetext={strength?.label}
                    >
                        {Array.from({ length: maxStrength }, (_, index) => (
                            <StyledPasswordSegment
                                {...slot('segment')}
                                key={index}
                                $index={index}
                                $isFilled={index < score}
                                $color={color}
                            />
                        ))}
                    </StyledPasswordMeter>
                    <StyledPasswordStrengthLabel
                        {...slot('strengthLabel')}
                        $color={color}
                        role="status"
                    >
                        {strength?.label}
                    </StyledPasswordStrengthLabel>
                </StyledPasswordStrength>
            )}
            {requirements?.length > 0 && (
                <StyledPasswordRequirements
                    {...slot('requirements')}
                    id={requirementsId}
                    role="list"
                >
                    {requirements.map(({ label, test }) => {
                        const isMet = test(value);
                        return (
                            <StyledPasswordRequirement
                                {...slot('requirement')}
                                key={label}
                                $isMet={isMet}
                            >
                                <StyledPasswordRequirementMark
                                    {...slot('requirementMark')}
                                    aria-hidden="true"
                                    $isMet={isMet}
                                >
                                    {isMet && (
                                        <DrawnMark
                                            name="check"
                                            size={12}
                                            strokeWidth={3}
                                        />
                                    )}
                                </StyledPasswordRequirementMark>
                                <VisuallyHidden>
                                    {isMet
                                        ? requirementMetLabel
                                        : requirementNotMetLabel}
                                </VisuallyHidden>
                                {label}
                            </StyledPasswordRequirement>
                        );
                    })}
                </StyledPasswordRequirements>
            )}
        </>
    );
};

export default PasswordChecks;
