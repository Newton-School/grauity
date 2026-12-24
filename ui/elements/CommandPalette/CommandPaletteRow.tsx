import React, { memo } from 'react';

import { IconSlot, IconValue } from '../Icon';
import IconTile from '../IconTile';
import Kbd from '../Kbd';
import VisuallyHidden from '../VisuallyHidden';
import {
    StyledBadge,
    StyledDescription,
    StyledLabel,
    StyledParent,
    StyledPlainIcon,
    StyledRow,
    StyledRowEnd,
    StyledRowText,
} from './CommandPalette.styles';
import { useCommandPaletteSlot } from './config';
import MatchedText from './MatchedText';
import {
    CommandPaletteEntry,
    CommandPaletteIconVariant,
    CommandPaletteProps,
} from './types';

interface CommandPaletteRowProps {
    id: string;
    entry: CommandPaletteEntry;
    isActive: boolean;
    search: string;
    iconVariant: CommandPaletteIconVariant;
    nestedIcon: IconValue;
    nestedLabel: string;
    renderItem?: CommandPaletteProps['renderItem'];
}

const CommandPaletteRow = ({
    id,
    entry,
    isActive,
    search,
    iconVariant,
    nestedIcon,
    nestedLabel,
    renderItem,
}: CommandPaletteRowProps) => {
    const slot = useCommandPaletteSlot();

    const { key, item, parents, labelIndexes, descriptionIndexes } = entry;
    const { icon, iconColor = 'neutral', description, badge, shortcut } = item;
    const label = <MatchedText text={item.label} indexes={labelIndexes} />;

    const isPlainBadge = ['string', 'number'].includes(typeof badge);

    const renderIcon = () => {
        if (!icon) {
            return null;
        }
        return iconVariant === 'tile' ? (
            <IconTile icon={icon} color={iconColor} size="small" />
        ) : (
            <StyledPlainIcon {...slot('plainIcon')} $color={iconColor}>
                <IconSlot icon={icon} size="20" color="currentColor" />
            </StyledPlainIcon>
        );
    };

    return (
        <StyledRow
            {...slot('row')}
            id={id}
            role="option"
            aria-selected={isActive}
            aria-disabled={item.isDisabled || undefined}
            data-key={key}
            $isDisabled={!!item.isDisabled}
        >
            {renderItem ? (
                renderItem(item, { isActive, search, label })
            ) : (
                <>
                    {renderIcon()}
                    <StyledRowText {...slot('rowText')}>
                        <StyledLabel {...slot('label')}>
                            {parents.map((parent) => (
                                <StyledParent
                                    {...slot('parent')}
                                    key={parent.id}
                                >
                                    {parent.label}
                                    <IconSlot
                                        icon={nestedIcon}
                                        size="12"
                                        color="currentColor"
                                    />
                                </StyledParent>
                            ))}
                            <span>{label}</span>
                        </StyledLabel>
                        {description && (
                            <StyledDescription {...slot('description')}>
                                <MatchedText
                                    text={description}
                                    indexes={descriptionIndexes}
                                />
                            </StyledDescription>
                        )}
                    </StyledRowText>
                    {(badge || shortcut || item.items) && (
                        <StyledRowEnd {...slot('rowEnd')}>
                            {isPlainBadge && (
                                <StyledBadge {...slot('badge')}>
                                    {badge}
                                </StyledBadge>
                            )}
                            {!isPlainBadge && badge}
                            {shortcut && <Kbd size="small" keys={shortcut} />}
                            {item.items && (
                                <>
                                    <IconSlot
                                        icon={nestedIcon}
                                        animation="nudge-right"
                                        size="16"
                                        color="currentColor"
                                    />
                                    <VisuallyHidden>
                                        {nestedLabel}
                                    </VisuallyHidden>
                                </>
                            )}
                        </StyledRowEnd>
                    )}
                </>
            )}
        </StyledRow>
    );
};

export default memo(CommandPaletteRow);
