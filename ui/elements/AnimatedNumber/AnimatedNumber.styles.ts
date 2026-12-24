import { css, styled } from 'styled-components';

import { media, popIn, toMotionTime } from '../../foundations';

export const StyledAnimatedNumber = styled.span`
    display: inline-flex;
    white-space: pre;

    [data-character]::before {
        content: attr(data-character);
    }
`;

export const StyledCharacters = styled.span`
    display: inline-flex;
`;

export const StyledCharacter = styled.span<{ $isNew: boolean }>`
    display: inline-block;

    ${({ $isNew }) =>
        $isNew &&
        css`
            animation: ${popIn} var(--motion-mark-enter, 300ms ease-out) both;

            ${media.reducedMotion} {
                animation: none;
            }
        `}
`;

export const StyledDigit = styled(StyledCharacter)`
    position: relative;
    margin: 0 -0.15em;
    padding: 0 0.15em;
    overflow: hidden;
    mask-image: linear-gradient(
        transparent,
        #000000 14%,
        #000000 86%,
        transparent
    );
`;

export const StyledDigitSizer = styled.span`
    visibility: hidden;
`;

export const StyledDigitStrip = styled.span<{
    $duration: number;
    $delay: number;
}>`
    position: absolute;
    inset: 0 0 auto;
    display: flex;
    flex-direction: column;
    align-items: center;
    transition: transform ${({ $duration }) => toMotionTime($duration)}
        var(--motion-spring-standard, cubic-bezier(0.23, 1, 0.32, 1))
        ${({ $delay }) => toMotionTime($delay)};
    will-change: transform;

    ${media.reducedMotion} {
        transition: none;
    }
`;
