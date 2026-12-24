import React, { forwardRef, useContext } from 'react';

import { useSplitterSlot } from './config';
import { StyledSplitterPanel } from './Splitter.styles';
import SplitterPanelContext from './SplitterPanelContext';
import { SplitterPanelProps } from './types';

const SplitterPanel = forwardRef<HTMLDivElement, SplitterPanelProps>(
    (props, ref) => {
        const { showSurface = true, style, children, ...rest } = props;
        const slot = useSplitterSlot();

        const { id, size, isCollapsed, variant } =
            useContext(SplitterPanelContext);

        return (
            <StyledSplitterPanel
                id={id}
                data-collapsed={isCollapsed || undefined}
                {...rest}
                {...slot('panel', {
                    className: rest.className,
                    style: {
                        flexGrow: size,
                        visibility:
                            isCollapsed && size === 0 ? 'hidden' : undefined,
                        ...style,
                    },
                })}
                ref={ref}
                $showSurface={variant === 'separated' && showSurface}
            >
                {typeof children === 'function'
                    ? children({ size, isCollapsed })
                    : children}
            </StyledSplitterPanel>
        );
    }
);

SplitterPanel.displayName = 'NSSplitter.Panel';

export default SplitterPanel;
