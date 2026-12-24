import { css, styled } from 'styled-components';

import {
    focusRing,
    liftOnHover,
    media,
    raisedSurface,
    SURFACES,
} from '../../foundations';

const secondaryColor = 'var(--text-emphasis-secondary-default, #5b6271)';

export const StyledChatSources = styled.section`
    display: flex;
    flex-direction: column;
    gap: var(--spacing-8px, 8px);
    font-family: var(--font-family, 'Mona Sans', sans-serif);
`;

export const StyledSourcesTitle = styled.p`
    margin: 0;
    color: ${secondaryColor};
    font-size: var(--font-size-12px, 12px);
    font-weight: var(--font-weight-550, 550);
    line-height: 18px;
`;

export const StyledSourceLink = styled.a`
    border-radius: var(--corner-radius-4px, 4px);
    color: inherit;
    text-decoration: none;
    outline: none;

    &::after {
        content: '';
        position: absolute;
        inset: 0;
        border-radius: inherit;
    }
`;

export const StyledSource = styled.li`
    position: relative;
    display: flex;
    align-items: center;
    gap: var(--spacing-10px, 10px);
    box-sizing: border-box;
    min-width: 0;
    margin: 0;
    padding: var(--spacing-12px, 12px);
    border-radius: var(--corner-radius-12px, 12px);

    &:has(${StyledSourceLink}:focus-visible) {
        ${focusRing}
    }

    &:has(${StyledSourceLink}) {
        cursor: pointer;
    }
`;

export const StyledSourceList = styled.ol<{ $layout: 'cards' | 'list' }>`
    margin: 0;
    padding: 0;
    list-style: none;

    ${({ $layout }) =>
        $layout === 'cards'
            ? css`
                  display: grid;
                  grid-template-columns: repeat(
                      auto-fill,
                      minmax(min(220px, 100%), 1fr)
                  );
                  gap: var(--spacing-8px, 8px);

                  & > ${StyledSource} {
                      ${raisedSurface}
                  }

                  & > ${StyledSource}:has(${StyledSourceLink}) {
                      ${liftOnHover}
                  }
              `
            : css`
                  display: flex;
                  flex-direction: column;
                  gap: 1px;

                  & > ${StyledSource} {
                      padding: var(--spacing-8px, 8px);
                      margin: 0 calc(-1 * var(--spacing-8px, 8px));
                  }

                  ${media.hover} {
                      & > ${StyledSource}:has(${StyledSourceLink}):hover {
                          background: ${SURFACES.track};
                      }
                  }
              `}
`;

export const StyledSourceMark = styled.span`
    display: inline-flex;
    flex: 0 0 auto;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    min-width: 24px;
    height: 24px;
    padding: 0 var(--spacing-4px, 4px);
    border-radius: var(--corner-radius-4px, 4px);
    background: ${SURFACES.track};
    color: ${secondaryColor};
    font-size: var(--font-size-12px, 12px);
    font-weight: var(--font-weight-550, 550);
`;

export const StyledSourceText = styled.div`
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: var(--spacing-2px, 2px);
    min-width: 0;
    color: var(--text-emphasis-primary-default, #16191d);
    font-size: var(--font-size-14px, 14px);
    font-weight: var(--font-weight-550, 550);
    line-height: var(--line-height-20px, 20px);
    overflow-wrap: anywhere;
`;

export const StyledSourceMeta = styled.span`
    color: ${secondaryColor};
    font-size: var(--font-size-12px, 12px);
    font-weight: var(--font-weight-450, 450);
    line-height: var(--line-height-18px, 18px);
`;
