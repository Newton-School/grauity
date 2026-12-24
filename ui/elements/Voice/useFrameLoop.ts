import { RefObject, useCallback, useEffect, useRef } from 'react';

const useFrameLoop = (
    elementRef: RefObject<HTMLElement>,
    draw: (time: number) => boolean
) => {
    const latest = useRef(draw);
    latest.current = draw;
    const frame = useRef(0);
    const isVisible = useRef(true);

    const wake = useCallback(() => {
        if (frame.current || !isVisible.current) {
            return;
        }
        const tick = (time: number) => {
            frame.current =
                isVisible.current && latest.current(time)
                    ? requestAnimationFrame(tick)
                    : 0;
        };
        frame.current = requestAnimationFrame(tick);
    }, []);

    useEffect(() => {
        const element = elementRef.current;
        if (!element || typeof IntersectionObserver === 'undefined') {
            return undefined;
        }
        const observer = new IntersectionObserver((entries) => {
            isVisible.current = entries[entries.length - 1].isIntersecting;
            if (isVisible.current) {
                wake();
            }
        });
        observer.observe(element);
        return () => observer.disconnect();
    }, [wake]);

    useEffect(
        () => () => {
            cancelAnimationFrame(frame.current);
            frame.current = 0;
        },
        []
    );

    return wake;
};

export default useFrameLoop;
