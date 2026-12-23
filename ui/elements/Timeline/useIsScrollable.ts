import { RefObject, useEffect, useState } from 'react';

const useIsScrollable = (
    ref: RefObject<HTMLElement>,
    isEnabled: boolean,
    itemCount: number
): boolean => {
    const [isScrollable, setIsScrollable] = useState(false);

    useEffect(() => {
        if (!isEnabled) {
            setIsScrollable(false);
            return undefined;
        }
        const update = () => {
            const element = ref.current;
            setIsScrollable(
                !!element && element.scrollWidth > element.clientWidth
            );
        };
        update();
        window.addEventListener('resize', update);
        return () => window.removeEventListener('resize', update);
    }, [ref, isEnabled, itemCount]);

    return isScrollable;
};

export default useIsScrollable;
