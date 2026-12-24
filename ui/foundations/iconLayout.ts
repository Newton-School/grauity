import { css } from 'styled-components';

export type IconPosition = 'left' | 'right' | 'top';

export type IconAlign = 'start' | 'center' | 'end';

export interface IconPlacementProps {
    iconPosition?: IconPosition;
    iconAlign?: IconAlign;
}

const FLEX_ALIGN: Record<IconAlign, string> = {
    start: 'flex-start',
    center: 'center',
    end: 'flex-end',
};

const FLEX_DIRECTION: Record<IconPosition, string> = {
    left: 'row',
    right: 'row-reverse',
    top: 'column',
};

export const iconLayout = (position: IconPosition, align: IconAlign) => css`
    display: flex;
    flex-direction: ${FLEX_DIRECTION[position]};
    align-items: ${FLEX_ALIGN[align]};
    ${position === 'top' && `text-align: ${align};`}
`;
