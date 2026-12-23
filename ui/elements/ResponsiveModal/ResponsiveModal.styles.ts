import { styled } from 'styled-components';

export const StyledSheetBody = styled.div`
    display: flex;
    flex-direction: column;
    gap: var(--spacing-16px, 16px);
    padding: 0 var(--spacing-16px, 16px) var(--spacing-16px, 16px);
    font-family: var(--font-family, 'Mona Sans');
    color: var(--text-emphasis-secondary-default, #5b6271);
`;

export const StyledSheetBanner = styled.div`
    img {
        width: 100%;
        border-radius: var(--corner-radius-8px, 8px);
    }
`;

export const StyledSheetAction = styled.div`
    display: flex;
    gap: var(--spacing-8px, 8px);
`;
