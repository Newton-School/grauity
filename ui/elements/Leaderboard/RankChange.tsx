import React from 'react';

import { Icon } from '../Icon';
import VisuallyHidden from '../VisuallyHidden';
import { StyledRankChange } from './Leaderboard.styles';

const UP_COLOR = 'var(--text-emphasis-success-default, #007a51)';
const DOWN_COLOR = 'var(--text-emphasis-error-default, #d22d3a)';

const RankChange = ({ value }: { value?: number }) => {
    if (typeof value !== 'number') {
        return null;
    }
    if (value === 0) {
        return (
            <>
                <span aria-hidden="true">–</span>
                <VisuallyHidden>No change</VisuallyHidden>
            </>
        );
    }
    const isUp = value > 0;
    const places = Math.abs(value);
    return (
        <>
            <StyledRankChange aria-hidden="true">
                <Icon
                    name={isUp ? 'arrow-up' : 'arrow-down'}
                    size="16"
                    color={isUp ? UP_COLOR : DOWN_COLOR}
                />
                {places}
            </StyledRankChange>
            <VisuallyHidden>
                {`${isUp ? 'Up' : 'Down'} ${places} ${
                    places === 1 ? 'place' : 'places'
                }`}
            </VisuallyHidden>
        </>
    );
};

export default RankChange;
