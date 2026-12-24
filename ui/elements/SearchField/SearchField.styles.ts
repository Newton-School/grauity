import { styled } from 'styled-components';

import TextField from '../Form/TextField';

export const StyledSearchField = styled(TextField)`
    input::-webkit-search-cancel-button {
        display: none;
    }
`;

export const StyledSearchIcon = styled.span`
    display: flex;
    align-items: center;
    justify-content: center;
    width: 20px;
    color: var(--text-emphasis-secondary-default, #5b6271);
    pointer-events: none;
`;

export const StyledSearchShortcut = styled.span`
    display: flex;
    pointer-events: none;

    @media (hover: none) {
        display: none;
    }
`;
