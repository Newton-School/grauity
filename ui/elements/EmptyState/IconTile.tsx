import React from 'react';

import { ComponentColor } from '../../foundations';
import { IconSlot, IconValue } from '../Icon';
import { StyledIconTile, StyledIconTileFill } from './IconTile.styles';

interface IconTileProps {
    icon: IconValue;
    color: ComponentColor;
    isLarge: boolean;
}

const IconTile = ({ icon, color, isLarge }: IconTileProps) => (
    <StyledIconTile data-slot="icon-tile" $color={color} $isLarge={isLarge}>
        {typeof icon === 'string' && (
            <StyledIconTileFill
                className={`grauity-icon-${icon}-filled`}
                aria-hidden="true"
            />
        )}
        <IconSlot
            icon={icon}
            size={isLarge ? '28' : '20'}
            color="currentColor"
        />
    </StyledIconTile>
);

export default IconTile;
