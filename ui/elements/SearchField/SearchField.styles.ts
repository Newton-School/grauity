import { styled } from 'styled-components';

import TextField from '../Form/TextField';

export const StyledSearchField = styled(TextField)`
    input::-webkit-search-cancel-button {
        display: none;
    }
`;

export const StyledSearchIcon = styled.span`
    display: flex;
    color: var(--text-emphasis-secondary-default, #5b6271);
    pointer-events: none;
`;
