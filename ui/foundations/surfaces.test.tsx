import '@testing-library/jest-dom';

import { render, screen } from '@testing-library/react';
import React from 'react';
import { css, styled } from 'styled-components';

import { whenLook } from '.';

const Box = styled.div`
    color: rgb(1, 2, 3);
    ${whenLook(css`
        color: rgb(4, 5, 6);
    `)}
`;

describe('whenLook', () => {
    it.each([
        [undefined, 'rgb(1, 2, 3)'],
        ['solid', 'rgb(1, 2, 3)'],
        ['glass', 'rgb(4, 5, 6)'],
    ])('with the look %p the colour is %s', (look, color) => {
        render(
            <section data-look={look}>
                <Box>Text</Box>
            </section>
        );
        expect(screen.getByText('Text')).toHaveStyle({ color });
    });
});
