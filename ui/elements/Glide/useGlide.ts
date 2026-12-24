import { RefObject, useCallback, useEffect, useRef } from 'react';

import { stretchInset } from './stretch';
import { getInset } from './utils';

interface UseGlideOptions {
    selector: string;
    isFollowingPointer?: boolean;
    radius?: number;
}

const useGlide = (
    containerRef: RefObject<HTMLElement>,
    { selector, isFollowingPointer = false, radius = 8 }: UseGlideOptions
) => {
    const glideRef = useRef<HTMLSpanElement>(null);
    const targetRef = useRef<HTMLElement | null>(null);
    const insetRef = useRef<ReturnType<typeof getInset> | null>(null);

    const moveTo = useCallback(
        (target: HTMLElement | null, isInstant = false) => {
            const container = containerRef.current;
            const glide = glideRef.current;
            if (!container || !glide) {
                return;
            }
            const previous = targetRef.current;
            targetRef.current = target;

            if (!target) {
                glide.style.opacity = '0';
                return;
            }

            const isJump = isInstant || !previous;
            const height = container.scrollHeight;
            const inset = getInset(target, container, height);
            glide.style.height = `${height}px`;
            if (isJump) {
                glide.style.transition = 'none';
            }
            const toClipPath = (sides: number[]) =>
                `inset(${sides
                    .map((side) => `${side}px`)
                    .join(
                        ' '
                    )} round calc(${radius}px * var(--corner-radius-scale, 1)))`;
            const lastInset = insetRef.current;
            insetRef.current = inset;
            glide.style.clipPath = toClipPath(inset);
            if (!isJump && lastInset && previous !== target) {
                stretchInset(glide, lastInset, inset, toClipPath);
            }
            glide.dataset.color = target.dataset.glideColor ?? '';
            if (isJump) {
                glide.getBoundingClientRect();
                glide.style.transition = '';
            }
            glide.style.opacity = '1';
            container.dataset.glide = '';
        },
        [radius]
    );

    useEffect(() => {
        if (!isFollowingPointer) {
            const target =
                containerRef.current?.querySelector<HTMLElement>(selector);
            moveTo(target ?? null);
        }
    });

    useEffect(() => {
        const container = containerRef.current;
        if (typeof ResizeObserver === 'undefined' || !container) {
            return undefined;
        }
        const observer = new ResizeObserver(() => {
            if (targetRef.current?.isConnected) {
                moveTo(targetRef.current, true);
            }
        });
        observer.observe(container);
        return () => observer.disconnect();
    }, [moveTo]);

    useEffect(() => {
        const container = containerRef.current;
        if (!isFollowingPointer || !container) {
            return undefined;
        }
        const find = (node: EventTarget | null) =>
            node instanceof Element
                ? node.closest<HTMLElement>(selector)
                : null;
        const getFocused = () => {
            const focused = find(document.activeElement);
            return focused && container.contains(focused) ? focused : null;
        };
        const handleOver = (event: Event) => {
            const target = find(event.target);
            if (target !== targetRef.current) {
                moveTo(target);
            }
        };
        const handleLeave = () => moveTo(getFocused());
        const handleFocusOut = (event: FocusEvent) => {
            if (!container.contains(event.relatedTarget as Node)) {
                moveTo(null);
            }
        };

        container.addEventListener('pointerover', handleOver);
        container.addEventListener('focusin', handleOver);
        container.addEventListener('pointerleave', handleLeave);
        container.addEventListener('focusout', handleFocusOut);
        moveTo(getFocused());
        return () => {
            container.removeEventListener('pointerover', handleOver);
            container.removeEventListener('focusin', handleOver);
            container.removeEventListener('pointerleave', handleLeave);
            container.removeEventListener('focusout', handleFocusOut);
        };
    }, [isFollowingPointer, selector, moveTo]);

    return { glideRef, moveTo };
};

export default useGlide;
