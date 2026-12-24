import { AnimatePresence } from 'framer-motion';
import React, { forwardRef, useEffect, useState } from 'react';
import ReactDOM from 'react-dom';

import GrauityLazyMotion from '../../../common/motion';
import ThemeScope from '../ThemeScope';
import { configureFloatingPanel } from './config';
import FloatingPanelWindow from './FloatingPanelWindow';
import { FloatingPanelProps } from './types';

const FloatingPanel = forwardRef<HTMLDivElement, FloatingPanelProps>(
    ({ isOpen, boundary = 'window', ...rest }, ref) => {
        const [isMounted, setIsMounted] = useState(false);

        useEffect(() => setIsMounted(true), []);

        if (!isMounted) {
            return null;
        }

        const container =
            typeof boundary === 'string' ? document.body : boundary.current;
        const content = (
            <GrauityLazyMotion>
                <AnimatePresence>
                    {isOpen && (
                        <FloatingPanelWindow
                            key="panel"
                            {...rest}
                            ref={ref}
                            isFixed={boundary === 'window'}
                        />
                    )}
                </AnimatePresence>
            </GrauityLazyMotion>
        );

        if (boundary === 'parent') {
            return content;
        }
        if (!container) {
            return null;
        }
        return ReactDOM.createPortal(
            <ThemeScope>{content}</ThemeScope>,
            container
        );
    }
);

FloatingPanel.displayName = 'NSFloatingPanel';

export default configureFloatingPanel(FloatingPanel);
