import { styled } from 'styled-components';

export const StyledTagInput = styled.div`
    display: flex;
    flex-direction: column;
    gap: var(--spacing-8px, 8px);
    width: 100%;
`;

export const StyledTagInputList = styled.ul`
    display: flex;
    flex-wrap: wrap;
    gap: var(--spacing-8px, 8px);
    margin: 0;
    padding: 0;
    list-style: none;

    & > li {
        max-width: 100%;
        margin: 0;
        overflow-wrap: anywhere;
    }
`;
