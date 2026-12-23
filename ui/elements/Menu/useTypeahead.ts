import { useCallback, useEffect, useRef } from 'react';

import { TYPEAHEAD_RESET_DELAY } from './constants';

const useTypeahead = () => {
    const query = useRef('');
    const timer = useRef<ReturnType<typeof setTimeout>>();

    useEffect(() => () => clearTimeout(timer.current), []);

    return useCallback((character: string): string => {
        clearTimeout(timer.current);
        query.current += character.toLowerCase();
        timer.current = setTimeout(() => {
            query.current = '';
        }, TYPEAHEAD_RESET_DELAY);
        return query.current;
    }, []);
};

export default useTypeahead;
