import {
    autoUpdate,
    computePosition,
    flip,
    offset as offsetMiddleware,
    Placement,
    shift,
    size,
} from '@floating-ui/dom';
import { RefObject, useLayoutEffect } from 'react';

import { MENU_MIN_HEIGHT, VIEWPORT_PADDING } from './constants';
import { MenuAnchor } from './types';
import { getTransformOrigin } from './utils';

const useMenuPosition = (
    menuRef: RefObject<HTMLElement>,
    anchor: MenuAnchor,
    placement: Placement,
    offset: number
) => {
    useLayoutEffect(() => {
        const menu = menuRef.current;
        if (!menu) {
            return undefined;
        }

        const isSideways = /^(left|right)/.test(placement);

        return autoUpdate(anchor, menu, () => {
            computePosition(anchor, menu, {
                placement,
                strategy: 'fixed',
                middleware: [
                    offsetMiddleware(offset),
                    flip({ padding: VIEWPORT_PADDING }),
                    shift({
                        padding: VIEWPORT_PADDING,
                        crossAxis: isSideways,
                    }),
                    size({
                        padding: VIEWPORT_PADDING,
                        apply({
                            availableHeight,
                        }: {
                            availableHeight: number;
                        }) {
                            menu.style.maxHeight = `${Math.max(
                                availableHeight,
                                MENU_MIN_HEIGHT
                            )}px`;
                        },
                    }),
                ],
            }).then(({ x, y, placement: resolvedPlacement }) => {
                Object.assign(menu.style, {
                    left: `${x}px`,
                    top: `${y}px`,
                    transformOrigin: getTransformOrigin(resolvedPlacement),
                });
            });
        });
    }, [menuRef, anchor, placement, offset]);
};

export default useMenuPosition;
