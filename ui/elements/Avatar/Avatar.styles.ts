import { css, styled } from 'styled-components';

import { AVATAR_SIZE_MAPPING } from './constants';
import { StyledAvatarProps, StyledAvatarStatusProps } from './types';

const AVATAR_STATUS_STYLES_MAPPING = {
    online: css`
        border-color: var(--bg-emphasis-success-default, #009965);
        background: var(--bg-emphasis-success-default, #009965);
    `,
    away: css`
        border-color: var(--bg-emphasis-yellow-default, #f59700);
        background: linear-gradient(
            90deg,
            var(--bg-emphasis-yellow-default, #f59700) 50%,
            var(--bg-subtle-primary-default, #ffffff) 50%
        );
    `,
    busy: css`
        border-color: var(--bg-emphasis-error-default, #d22d3a);
        background: linear-gradient(
            var(--bg-emphasis-error-default, #d22d3a) 35%,
            var(--bg-subtle-primary-default, #ffffff) 35% 65%,
            var(--bg-emphasis-error-default, #d22d3a) 65%
        );
    `,
    offline: css`
        border-color: var(--text-emphasis-secondary-default, #5b6271);
        background: var(--bg-subtle-primary-default, #ffffff);
    `,
};

export const StyledAvatar = styled.span<StyledAvatarProps>`
    position: relative;
    display: inline-flex;
    flex-shrink: 0;
    vertical-align: middle;
    border-radius: 50%;

    ${({ $size }) => css`
        width: ${AVATAR_SIZE_MAPPING[$size].diameter};
        height: ${AVATAR_SIZE_MAPPING[$size].diameter};
        font-size: ${AVATAR_SIZE_MAPPING[$size].fontSize};
    `}
`;

export const StyledAvatarContent = styled.span`
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    height: 100%;
    overflow: hidden;
    border-radius: inherit;
    background: var(--bg-subtle-tertiary-default, #edeff3);
    color: var(--text-emphasis-secondary-default, #5b6271);
    font-family: var(--font-family, 'Mona Sans');
    font-weight: var(--font-weight-600, 600);
    line-height: 1;
    user-select: none;
`;

export const StyledAvatarImage = styled.img`
    width: 100%;
    height: 100%;
    object-fit: cover;
`;

export const StyledAvatarStatus = styled.span<StyledAvatarStatusProps>`
    position: absolute;
    right: 0;
    bottom: 0;
    box-sizing: border-box;
    width: 28%;
    min-width: 8px;
    height: 28%;
    min-height: 8px;
    border: 2px solid;
    border-radius: 50%;
    box-shadow: 0 0 0 2px var(--bg-subtle-primary-default, #ffffff);

    ${({ $status }) => AVATAR_STATUS_STYLES_MAPPING[$status]}
`;

export const StyledAvatarGroup = styled.div`
    display: inline-flex;
    align-items: center;
    isolation: isolate;

    & > * {
        box-shadow: 0 0 0 2px var(--bg-subtle-primary-default, #ffffff);
    }

    & > * + * {
        margin-left: calc(-1 * var(--spacing-8px, 8px));
    }
`;
