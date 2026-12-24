import React from 'react';

import { IconButton } from '../Button';
import { StyledOverlayHeader, StyledOverlayTitle } from './Overlay.styles';

interface OverlayHeaderProps {
    title?: React.ReactNode;
    titleId: string;
    showCloseButton: boolean;
    closeLabel: string;
    onClose: () => void;
}

const OverlayHeader = ({
    title,
    titleId,
    showCloseButton,
    closeLabel,
    onClose,
}: OverlayHeaderProps) => {
    if (!title && !showCloseButton) {
        return null;
    }

    return (
        <StyledOverlayHeader>
            <StyledOverlayTitle id={titleId}>{title}</StyledOverlayTitle>
            {showCloseButton && (
                <IconButton
                    icon="close"
                    variant="tertiary"
                    color="neutral"
                    size="small"
                    ariaLabel={closeLabel}
                    onClick={onClose}
                />
            )}
        </StyledOverlayHeader>
    );
};

export default OverlayHeader;
