import React, { useRef } from 'react';
import ReactDOM from 'react-dom';

import { StyledFloatingButton } from './FloatingActionButton.styles';
import { FloatingActionButtonProps } from './types';

const FloatingActionButton = (props: FloatingActionButtonProps) => {
    const {
        children,
        position = 'right',
        onClick = () => {},
        sideOffset = '10px',
        bottomOffset = '10px',
        className = '',
        ariaLabel,
    } = props;

    const triggerRef = useRef<HTMLDivElement>(null);

    const isOperable = !!ariaLabel || typeof children === 'string';

    const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
        const isActionKey = event.key === 'Enter' || event.key === ' ';
        if (isActionKey && event.target === event.currentTarget) {
            event.preventDefault();
            onClick(triggerRef);
        }
    };

    if (typeof document === 'undefined') {
        return null;
    }

    return ReactDOM.createPortal(
        <StyledFloatingButton
            ref={triggerRef}
            onClick={() => onClick(triggerRef)}
            $position={position}
            $sideOffset={sideOffset}
            $bottomOffset={bottomOffset}
            className={className}
            data-testid="floating-button"
            {...(isOperable && {
                role: 'button',
                tabIndex: 0,
                'aria-label': ariaLabel,
                onKeyDown: handleKeyDown,
            })}
        >
            {children}
        </StyledFloatingButton>,
        document.body
    );
};

export default FloatingActionButton;
