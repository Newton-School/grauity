import React, { useRef } from 'react';
import ReactDOM from 'react-dom';

import { useClickAway, useReturnFocus } from '../../../hooks';
import ThemeScope from '../ThemeScope';
import { useMenuSlot } from './config';
import { StyledMenuRoot } from './Menu.styles';
import MenuPanel from './MenuPanel';
import { MenuPanelProps } from './types';

interface MenuContentProps extends MenuPanelProps {
    ignoredElement?: HTMLElement;
    onClickAway: () => void;
}

const MenuContent = ({
    ignoredElement,
    onClickAway,
    ...panelProps
}: MenuContentProps) => {
    const slot = useMenuSlot();

    const rootRef = useRef<HTMLDivElement>(null);

    useReturnFocus(rootRef, true);
    useClickAway(rootRef, (event) => {
        if (!ignoredElement?.contains(event.target as Node)) {
            onClickAway();
        }
    });

    return ReactDOM.createPortal(
        <ThemeScope>
            <StyledMenuRoot
                {...slot('root')}
                ref={rootRef}
                onClick={(event) => event.stopPropagation()}
            >
                <MenuPanel {...panelProps} />
            </StyledMenuRoot>
        </ThemeScope>,
        document.body
    );
};

export default MenuContent;
