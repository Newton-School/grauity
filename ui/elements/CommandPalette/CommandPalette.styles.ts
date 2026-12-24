import { m } from 'framer-motion';
import { css, keyframes, styled } from 'styled-components';

import {
    COMPONENT_COLORS,
    ComponentColor,
    ELEVATIONS,
    focusRing,
    media,
    radius,
    shimmer,
    SURFACES,
} from '../../foundations';
import Overlay from '../Overlay';

const pageIn = keyframes`
    from {
        opacity: 0;
        transform: translateX(var(--command-palette-page-from));
    }
`;

export const StyledCommandPaletteOverlay = styled(Overlay)`
    --command-palette-top: 12vh;

    ${media.upTo('mobile')} {
        --command-palette-top: 0px;
    }
`;

export const StyledPanel = styled(m.div)<{ $width: string }>`
    display: flex;
    flex-direction: column;
    box-sizing: border-box;
    width: min(${({ $width }) => $width}, calc(100vw - 32px));
    border: 1px solid ${SURFACES.line};
    border-radius: var(--corner-radius-12px, 12px);
    background: ${SURFACES.overlay};
    backdrop-filter: var(--backdrop-filter, none);
    box-shadow: ${ELEVATIONS.lift}, ${ELEVATIONS.dialog};
    color: var(--text-emphasis-primary-default, #16191d);
    font-family: var(--font-family, 'Mona Sans');
    transform-origin: 50% 0;
    overflow: hidden;
    outline: none;

    ${media.upTo('mobile')} {
        width: 100vw;
        padding-top: env(safe-area-inset-top);
        border-width: 0 0 1px;
        border-radius: 0 0 var(--corner-radius-12px, 12px)
            var(--corner-radius-12px, 12px);
    }
`;

export const StyledHeader = styled.div`
    position: relative;
    display: flex;
    flex: none;
    align-items: center;
    gap: var(--spacing-12px, 12px);
    box-sizing: border-box;
    height: 60px;
    padding: 0 var(--spacing-16px, 16px) 0 var(--spacing-20px, 20px);
    border-bottom: 1px solid ${SURFACES.line};
`;

export const StyledSearchIcon = styled.span`
    display: flex;
    flex: none;
    color: var(--text-emphasis-secondary-default, #5b6271);

    &:empty {
        display: none;
    }
`;

export const StyledInput = styled.input`
    flex: 1;
    box-sizing: border-box;
    min-width: 0;
    height: 100%;
    margin: 0;
    padding: 0;
    border: 0;
    background: transparent;
    color: inherit;
    caret-color: var(--bg-emphasis-brand-default, #0673f9);
    font-family: inherit;
    font-size: var(--font-size-18px, 18px);
    font-weight: var(--font-weight-450, 450);
    line-height: 28px;
    text-overflow: ellipsis;
    outline: none;

    ${media.upTo('mobile')} {
        font-size: var(--font-size-16px, 16px);
    }

    &::placeholder {
        color: var(--text-emphasis-secondary-default, #5b6271);
        opacity: 0.85;
    }
`;

const headerButton = css`
    display: flex;
    flex: none;
    align-items: center;
    justify-content: center;
    margin: 0;
    padding: 0;
    border: 0;
    background: transparent;
    color: var(--text-emphasis-secondary-default, #5b6271);
    font-family: inherit;
    cursor: pointer;
    outline: none;
    -webkit-tap-highlight-color: transparent;

    &:focus-visible {
        ${focusRing}
    }
`;

export const StyledBackButton = styled.button`
    ${headerButton}
    width: 28px;
    height: 28px;
    margin-left: -4px;
    border-radius: var(--corner-radius-8px, 8px);
    background: ${SURFACES.track};
    transition: color var(--motion-control-hover, 100ms ease);

    ${media.hover} {
        &:hover {
            color: var(--text-emphasis-primary-default, #16191d);
        }
    }
`;

export const StyledPageName = styled.span`
    flex: none;
    max-width: 40%;
    padding-right: var(--spacing-12px, 12px);
    border-right: 1px solid ${SURFACES.line};
    font-size: var(--font-size-14px, 14px);
    font-weight: var(--font-weight-550, 550);
    line-height: 24px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`;

export const StyledCloseButton = styled.button`
    ${headerButton}
    min-width: 32px;
    height: 32px;
    border-radius: var(--corner-radius-8px, 8px);

    & kbd {
        cursor: inherit;
    }
`;

export const StyledCloseKey = styled.span`
    display: flex;

    ${media.upTo('mobile')} {
        display: none;
    }
`;

export const StyledCloseIcon = styled.span`
    display: none;

    ${media.upTo('mobile')} {
        display: flex;
    }
`;

export const StyledLoadingBar = styled.span`
    position: absolute;
    right: 0;
    bottom: -1px;
    left: 0;
    height: 2px;
    overflow: hidden;

    &::before {
        content: '';
        position: absolute;
        inset: 0;
        background: linear-gradient(
            90deg,
            transparent 20%,
            var(--bg-emphasis-brand-default, #0673f9) 60%,
            transparent
        );
        transform: translateX(-100%);
        animation: ${shimmer} var(--motion-shimmer, 1600ms ease-in-out) infinite;
    }

    ${media.reducedMotion} {
        &::before {
            transform: none;
            animation: none;
        }
    }
`;

export const StyledList = styled.div<{
    $maxHeight: string;
    $isEmpty: boolean;
}>`
    position: relative;
    isolation: isolate;
    max-height: min(${({ $maxHeight }) => $maxHeight}, 56vh);
    padding: ${({ $isEmpty }) => ($isEmpty ? 0 : 'var(--spacing-8px, 8px)')};
    overflow: hidden auto;
    overscroll-behavior: contain;
    scroll-padding-block: var(--spacing-8px, 8px);

    ${media.upTo('mobile')} {
        max-height: min(${({ $maxHeight }) => $maxHeight}, 50vh);
    }
`;

export const StyledPage = styled.div<{ $move: number }>`
    ${({ $move }) =>
        $move !== 0 &&
        css`
            --command-palette-page-from: calc(
                ${$move} * var(--motion-distance-16px, 16px)
            );
            animation: ${pageIn} var(--motion-popover-enter, 150ms ease-out);
        `}

    ${media.reducedMotion} {
        animation: none;
    }
`;

export const StyledGroup = styled.div`
    & + & {
        margin-top: var(--spacing-8px, 8px);
    }
`;

export const StyledGroupLabel = styled.div`
    padding: var(--spacing-8px, 8px) var(--spacing-12px, 12px)
        var(--spacing-6px, 6px);
    color: var(--text-emphasis-secondary-default, #5b6271);
    font-size: var(--font-size-12px, 12px);
    font-weight: var(--font-weight-550, 550);
    line-height: 16px;
`;

export const StyledPlainIcon = styled.span<{ $color: ComponentColor }>`
    display: flex;
    flex: none;
    justify-content: center;
    width: 24px;
    color: ${({ $color }) => COMPONENT_COLORS[$color].text};
`;

export const StyledRowText = styled.span`
    display: flex;
    flex: 1;
    align-items: baseline;
    gap: var(--spacing-10px, 10px);
    min-width: 0;

    ${media.upTo('mobile')} {
        flex-direction: column;
        gap: 0;
    }
`;

export const StyledLabel = styled.span`
    flex: 0 1 auto;
    max-width: 100%;
    font-size: var(--font-size-14px, 14px);
    font-weight: var(--font-weight-550, 550);
    line-height: 20px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`;

export const StyledParent = styled.span`
    color: var(--text-emphasis-secondary-default, #5b6271);

    & > * {
        display: inline-flex;
        margin: 0 var(--spacing-4px, 4px);
        vertical-align: -1px;
    }
`;

export const StyledDescription = styled.span`
    flex: 1 10 0;
    min-width: 0;
    max-width: 100%;
    color: var(--text-emphasis-secondary-default, #5b6271);
    font-size: var(--font-size-12px, 12px);
    font-weight: var(--font-weight-450, 450);
    line-height: 18px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;

    ${media.upTo('mobile')} {
        flex: none;
    }
`;

export const StyledMatch = styled.mark`
    background: none;
    color: var(--text-emphasis-brand-default, #0673f9);
`;

export const StyledRowEnd = styled.span`
    display: flex;
    flex: none;
    align-items: center;
    gap: var(--spacing-8px, 8px);
    margin-left: auto;
    color: var(--text-emphasis-secondary-default, #5b6271);
`;

export const StyledBadge = styled.span`
    padding: 0 var(--spacing-6px, 6px);
    border-radius: ${radius(4)};
    background: ${SURFACES.track};
    font-size: var(--font-size-12px, 12px);
    font-weight: var(--font-weight-550, 550);
    line-height: 20px;
`;

export const StyledRow = styled.div<{ $isDisabled: boolean }>`
    display: flex;
    align-items: center;
    gap: var(--spacing-12px, 12px);
    box-sizing: border-box;
    min-height: 44px;
    padding: var(--spacing-6px, 6px) var(--spacing-12px, 12px)
        var(--spacing-6px, 6px) var(--spacing-8px, 8px);
    border-radius: var(--corner-radius-8px, 8px);
    cursor: pointer;
    user-select: none;
    -webkit-tap-highlight-color: transparent;

    ${StyledGroupLabel} + & {
        scroll-margin-top: 38px;
    }

    ${({ $isDisabled }) =>
        $isDisabled &&
        css`
            cursor: not-allowed;

            & > * {
                opacity: 0.45;
            }
        `}

    ${media.upTo('mobile')} {
        min-height: 52px;

        kbd {
            display: none;
        }
    }
`;

export const StyledEmpty = styled.div<{ $loading: boolean }>`
    display: flex;
    flex-direction: column;
    justify-content: center;
    box-sizing: border-box;
    min-height: 200px;
    padding: var(--spacing-8px, 8px);

    ${({ $loading }) => $loading && 'justify-content: flex-start;'}
`;

export const StyledSkeletonRow = styled.div`
    display: flex;
    align-items: center;
    gap: var(--spacing-12px, 12px);
    height: 44px;
    padding: 0 var(--spacing-8px, 8px);
`;

export const StyledFooter = styled.div<{ $isKeyHelp: boolean }>`
    display: flex;
    flex: none;
    align-items: center;
    justify-content: space-between;
    gap: var(--spacing-12px, 12px);
    box-sizing: border-box;
    min-height: 44px;
    padding: var(--spacing-8px, 8px) var(--spacing-16px, 16px);
    border-top: 1px solid ${SURFACES.line};
    background: ${SURFACES.sunken};
    color: var(--text-emphasis-secondary-default, #5b6271);
    font-size: var(--font-size-12px, 12px);
    font-weight: var(--font-weight-550, 550);
    line-height: 20px;

    ${({ $isKeyHelp }) =>
        $isKeyHelp &&
        css`
            ${media.upTo('mobile')} {
                display: none;
            }
        `}
`;

export const StyledHints = styled.div`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--spacing-16px, 16px);
`;

export const StyledHint = styled.span`
    display: inline-flex;
    align-items: center;
    gap: var(--spacing-6px, 6px);
`;
