import { styled } from 'styled-components';

import { SURFACES, whenNarrow } from '../../foundations';

export const StyledPageHeader = styled.header<{ $showDivider: boolean }>`
    display: flex;
    flex-direction: column;
    gap: var(--spacing-16px, 16px);
    width: 100%;
    font-family: var(--font-family, 'Mona Sans');

    ${({ $showDivider }) =>
        $showDivider &&
        `
        padding-bottom: var(--spacing-20px, 20px);
        border-bottom: 1px solid ${SURFACES.line};
    `}
`;

export const StyledPageHeaderMain = styled.div`
    display: flex;
    flex-wrap: wrap;
    align-items: flex-start;
    justify-content: space-between;
    gap: var(--spacing-16px, 16px) var(--spacing-24px, 24px);
`;

export const StyledPageHeaderIntro = styled.div`
    display: flex;
    flex: 1 1 320px;
    align-items: flex-start;
    gap: var(--spacing-16px, 16px);
    min-width: 0;

    ${whenNarrow('mobile', 'flex-basis: 100%;')}
`;

export const StyledPageHeaderText = styled.div`
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: var(--spacing-4px, 4px);
    min-width: 0;
    overflow-wrap: anywhere;
`;

export const StyledPageHeaderTitle = styled.div`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--spacing-4px, 4px) var(--spacing-12px, 12px);
`;

export const StyledPageHeaderHeading = styled.div<{
    $size: 'medium' | 'large';
}>`
    margin: 0;
    color: var(--text-emphasis-primary-default, #16191d);
    font-size: ${({ $size }) =>
        $size === 'large'
            ? 'var(--font-size-32px, 32px)'
            : 'var(--font-size-24px, 24px)'};
    font-weight: var(--font-weight-650, 650);
    line-height: 1.25;
    text-wrap: balance;
`;

export const StyledPageHeaderDescription = styled.div`
    text-wrap: pretty;
    max-width: 72ch;
    color: var(--text-emphasis-secondary-default, #5b6271);
    font-size: var(--font-size-14px, 14px);
    font-weight: var(--font-weight-450, 450);
    line-height: var(--line-height-22px, 22px);
`;

export const StyledPageHeaderMeta = styled.div`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--spacing-8px, 8px) var(--spacing-16px, 16px);
    margin-top: var(--spacing-8px, 8px);
    color: var(--text-emphasis-secondary-default, #5b6271);
    font-size: var(--font-size-14px, 14px);
    font-weight: var(--font-weight-500, 500);
    line-height: var(--line-height-22px, 22px);
`;

export const StyledPageHeaderActions = styled.div`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--spacing-8px, 8px);
`;

export const StyledPageHeaderTabs = styled.div`
    min-width: 0;
    font-family: var(--font-family, 'Mona Sans');

    button {
        font-family: inherit;
    }
`;
