import { createGlobalStyle } from 'styled-components';

const DragCursor = createGlobalStyle<{ $cursor: string }>`
    *,
    *::before,
    *::after {
        cursor: ${({ $cursor }) => $cursor} !important;
        -webkit-user-select: none !important;
        user-select: none !important;
    }
`;

export default DragCursor;
