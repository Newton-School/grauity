import React, { useId } from 'react';

import { IconPlacementProps, trackPointerLight } from '../../foundations';
import { DrawnMark, IconSlot } from '../Icon';
import IconTile from '../IconTile';
import Typography from '../Typography';
import {
    StyledChoiceCard,
    StyledChoiceCardContent,
    StyledChoiceCardDot,
    StyledChoiceCardExtra,
    StyledChoiceCardHeader,
    StyledChoiceCardInput,
    StyledChoiceCardKey,
    StyledChoiceCardMark,
    StyledChoiceCardStatus,
} from './ChoiceCardGroup.styles';
import { useChoiceCardGroupSlot } from './config';
import { CHOICE_CARD_STATUS_MAPPING } from './constants';
import {
    ChoiceCardGroupProps,
    ChoiceCardLayout,
    ChoiceCardMarker,
    ChoiceCardOption,
} from './types';
import { getMarkerText } from './utils';

const SECONDARY_TEXT = 'var(--text-emphasis-secondary-default, #5b6271)';

interface ChoiceCardProps extends IconPlacementProps {
    option: ChoiceCardOption;
    index: number;
    name: string;
    layout: ChoiceCardLayout;
    marker: ChoiceCardMarker;
    isMultiple: boolean;
    isSelected: boolean;
    isDisabled: boolean;
    isReadOnly: boolean;
    isInvalid: boolean;
    renderOption?: ChoiceCardGroupProps['renderOption'];
    onSelect: () => void;
}

const ChoiceCard = ({
    option,
    index,
    name,
    layout,
    marker,
    isMultiple,
    isSelected,
    isDisabled,
    isReadOnly,
    isInvalid,
    renderOption,
    iconPosition,
    iconAlign,
    onSelect,
}: ChoiceCardProps) => {
    const slot = useChoiceCardGroupSlot();

    const id = useId();
    const {
        value,
        title,
        description,
        icon,
        media,
        badge,
        content,
        status,
        statusLabel,
        statusIcon,
    } = option;
    const describedBy = [
        description && `${id}-description`,
        badge && `${id}-badge`,
        status && `${id}-status`,
    ]
        .filter(Boolean)
        .join(' ');
    const markerText = getMarkerText(marker, index);
    const statusDefaults = status && CHOICE_CARD_STATUS_MAPPING[status];

    return (
        <StyledChoiceCard
            {...slot('card')}
            onPointerMove={trackPointerLight}
            $isSelected={isSelected}
            $isDisabled={isDisabled}
            $isReadOnly={isReadOnly}
            $iconAlign={
                iconAlign ??
                (layout === 'vertical' || content ? 'start' : 'center')
            }
            $layout={layout}
            $status={status}
        >
            <StyledChoiceCardInput
                {...slot('input')}
                type={isMultiple ? 'checkbox' : 'radio'}
                name={name}
                value={value}
                checked={isSelected}
                disabled={isDisabled}
                aria-labelledby={`${id}-title`}
                aria-describedby={describedBy || undefined}
                aria-invalid={isInvalid || undefined}
                aria-disabled={isReadOnly || undefined}
                onChange={onSelect}
            />
            {renderOption ? (
                <StyledChoiceCardContent
                    {...slot('content')}
                    id={`${id}-title`}
                >
                    {renderOption(option, { index, isSelected, isDisabled })}
                </StyledChoiceCardContent>
            ) : (
                <>
                    {markerText && (
                        <StyledChoiceCardKey
                            {...slot('key')}
                            aria-hidden="true"
                            $isSelected={isSelected && !isDisabled && !status}
                            $isMultiple={isMultiple}
                        >
                            {markerText}
                        </StyledChoiceCardKey>
                    )}
                    {media}
                    {icon && (
                        <IconTile
                            icon={icon}
                            color={
                                isSelected && !isDisabled ? 'brand' : 'neutral'
                            }
                            variant={
                                isSelected && !isDisabled ? 'solid' : 'subtle'
                            }
                            style={{
                                order: iconPosition === 'right' ? 1 : undefined,
                            }}
                        />
                    )}
                    <StyledChoiceCardContent {...slot('content')}>
                        <StyledChoiceCardHeader {...slot('header')}>
                            <Typography
                                as="span"
                                variant="paragraph-sb-p3"
                                color="currentColor"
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
                                    isDisabled ? 'currentColor' : SECONDARY_TEXT
                                }
                                id={`${id}-description`}
                            >
                                {description}
                            </Typography>
                        )}
                        {content && (
                            <StyledChoiceCardExtra {...slot('extra')}>
                                {content}
                            </StyledChoiceCardExtra>
                        )}
                    </StyledChoiceCardContent>
                </>
            )}
            {status && (
                <StyledChoiceCardStatus
                    {...slot('status')}
                    id={`${id}-status`}
                    $status={status}
                >
                    <IconSlot
                        icon={
                            statusIcon === undefined
                                ? statusDefaults.icon
                                : statusIcon
                        }
                        size="20"
                        color="currentColor"
                    />
                    {statusLabel ?? statusDefaults.label}
                </StyledChoiceCardStatus>
            )}
            {marker === 'control' && !status && (
                <StyledChoiceCardMark
                    {...slot('mark')}
                    aria-hidden="true"
                    $isMultiple={isMultiple}
                    $isSelected={isSelected}
                    $isDisabled={isDisabled}
                >
                    {isSelected && isMultiple && (
                        <DrawnMark name="check" size={14} strokeWidth={3} />
                    )}
                    {isSelected && !isMultiple && (
                        <StyledChoiceCardDot {...slot('dot')} />
                    )}
                </StyledChoiceCardMark>
            )}
        </StyledChoiceCard>
    );
};

export default ChoiceCard;
