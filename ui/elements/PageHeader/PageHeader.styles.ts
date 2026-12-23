import { styled } from 'styled-components';

import { media } from '../../foundations';

export const StyledPageHeader = styled.header`
    display: flex;
    flex-direction: column;
    gap: var(--spacing-16px, 16px);
    width: 100%;
    font-family: var(--font-family, 'Mona Sans');
`;

export const StyledPageHeaderMain = styled.div`
    display: flex;
    flex-wrap: wrap;
    align-items: flex-start;
    justify-content: space-between;
    gap: var(--spacing-12px, 12px) var(--spacing-24px, 24px);
`;

export const StyledPageHeaderText = styled.div`
    display: flex;
    flex: 1 1 320px;
    flex-direction: column;
    gap: var(--spacing-4px, 4px);
    min-width: 0;
    overflow-wrap: anywhere;

    ${media.upTo('mobile')} {
        flex-basis: 100%;
    }
`;

export const StyledPageHeaderTitle = styled.div`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--spacing-4px, 4px) var(--spacing-12px, 12px);
`;

export const StyledPageHeaderActions = styled.div`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--spacing-8px, 8px);
`;
