import { useEffect, useState } from 'react';

const useMediaQuery = (query: string): boolean => {
    const [matches, setMatches] = useState(false);

    useEffect(() => {
        if (typeof window.matchMedia !== 'function') {
            return undefined;
        }
        const mediaQueryList = window.matchMedia(query);
        const update = () => setMatches(mediaQueryList.matches);
        update();
        mediaQueryList.addEventListener('change', update);
        return () => mediaQueryList.removeEventListener('change', update);
    }, [query]);

    return matches;
};

export default useMediaQuery;
