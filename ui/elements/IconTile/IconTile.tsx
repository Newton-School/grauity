import React, { forwardRef } from 'react';

import { withDefaultProps } from '../../config';
import { IconSlot } from '../Icon';
import { ICON_TILE_SIZE_MAPPING } from './constants';
import { StyledIconTile } from './IconTile.styles';
import { IconTileProps } from './types';

const IconTile = forwardRef<HTMLSpanElement, IconTileProps>((props, ref) => {
    const {
        icon,
        color = 'brand',
        size = 'medium',
        variant = 'subtle',
        shape = 'square',
        iconVariant = 'duotone',
        ...rest
    } = props;

    if (!icon) {
        return null;
    }

    return (
        <StyledIconTile
            data-slot="icon-tile"
            ref={ref}
            $color={color}
            $size={size}
            $variant={variant}
            $shape={shape}
            {...rest}
        >
            <IconSlot
                icon={icon}
                size={ICON_TILE_SIZE_MAPPING[size].iconSize}
                color="currentColor"
                variant={iconVariant}
            />
        </StyledIconTile>
    );
});

IconTile.displayName = 'NSIconTile';

export default withDefaultProps('IconTile', IconTile);
