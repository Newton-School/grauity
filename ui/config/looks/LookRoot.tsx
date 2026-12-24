import classnames from 'classnames';
import React, { forwardRef, useContext, useEffect, useState } from 'react';
import { styled } from 'styled-components';

import { THEME_CLASS_NAME_MAPPING } from '../../elements/ThemeScope/constants';
import { ThemeScopeContext } from '../../elements/ThemeScope/contexts/ThemeScopeContext';
import { Look } from '../types';
import { getBaseLook, getLookCss, getLookName } from './lookTokens';

const StyledLookRoot = styled.div<{ $look: Look; $canRefract: boolean }>`
    ${({ $look, $canRefract }) => getLookCss($look, $canRefract)}
`;

const isChromium = () => /Chrome\/\d/.test(navigator.userAgent);

interface LookRootProps extends React.HTMLAttributes<HTMLElement> {
    look: Look;
    as?: React.ElementType;
}

const LookRoot = forwardRef<HTMLDivElement, LookRootProps>(
    ({ look, className, ...rest }, ref) => {
        const { theme } = useContext(ThemeScopeContext);
        const [canRefract, setCanRefract] = useState(false);
        const base = getBaseLook(look);

        useEffect(() => {
            setCanRefract(base === 'liquid-glass' && isChromium());
        }, [base]);

        return (
            <StyledLookRoot
                data-look={getLookName(look)}
                {...rest}
                ref={ref}
                className={classnames(
                    base === 'solid' && THEME_CLASS_NAME_MAPPING[theme],
                    className
                )}
                $look={look}
                $canRefract={canRefract}
            />
        );
    }
);

LookRoot.displayName = 'LookRoot';

export default LookRoot;
