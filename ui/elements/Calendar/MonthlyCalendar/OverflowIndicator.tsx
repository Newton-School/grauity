import React, { useState } from 'react';

import { Icon } from '../../Icon';
import { CalendarEventRequiredProps } from '../types';
import {
    StyledOverflowIndicator,
    StyledOverflowIndicatorText,
} from './MonthlyCalendar.styles';
import OverflowEventsList from './OverflowEventsList';
import { OverflowIndicatorProps } from './types';

function OverflowIndicator<T extends CalendarEventRequiredProps>(
    props: OverflowIndicatorProps<T>
) {
    const { text, events, eventRenderer, triggerRef, onPopOverClose } = props;
    const [isOpen, setIsOpen] = useState(false);

    const onClick = () => {
        setIsOpen(true);
    };

    const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
        if (
            event.target === event.currentTarget &&
            (event.key === 'Enter' || event.key === ' ')
        ) {
            event.preventDefault();
            setIsOpen(true);
        }
    };

    return (
        <StyledOverflowIndicator
            role="button"
            tabIndex={0}
            aria-expanded={isOpen}
            onClick={onClick}
            onKeyDown={handleKeyDown}
        >
            <StyledOverflowIndicatorText>{text}</StyledOverflowIndicatorText>
            <Icon
                color="var(--text-emphasis-primary-default, #16191d)"
                name="arrow-right"
                size="16"
            />
            {isOpen && (
                <OverflowEventsList
                    events={events}
                    isOpen={isOpen}
                    setIsOpen={setIsOpen}
                    triggerRef={triggerRef}
                    eventRenderer={eventRenderer}
                    onPopOverClose={onPopOverClose}
                />
            )}
        </StyledOverflowIndicator>
    );
}

export default OverflowIndicator;
