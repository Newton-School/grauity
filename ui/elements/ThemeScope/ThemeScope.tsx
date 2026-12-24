import classnames from 'classnames';
import React, { useContext } from 'react';
import { ThemeProvider as StyledComponentsThemeProvider } from 'styled-components';

import { useConfig } from '../../config/ConfigContext';
import { LookRoot } from '../../config/looks';
import { SC_THEME_SCOPE_THEME_KEY } from './constants';
import { ThemeScopeContext } from './contexts/ThemeScopeContext';
import { ThemeScopeProvider } from './ThemeScopeProvider';
import { Theme, ThemeScopeProps } from './types';
import { getThemeAndThemeClassName } from './utils';

/**
 * `ThemeScope` is used to apply a different theme to a section of your application.
 * You can use the `applyTheme` prop to set the theme to either 'light' or 'dark'.
 * If you want to invert the current theme, you can use the `invert` prop.
 *
 * ThemeScope also provides a way to detect the locally scoped theme in any child styled-component
 * using the `scopedTheme` prop from the theme object, i.e. by accessing `props.theme.scopedTheme`.
 *
 * To only detect the current theme (without changing it), you can use the `useThemeScope` hook.
 */
function ThemeScope<T extends React.ElementType = 'div'>({
    applyTheme,
    invert,
    as,
    className,
    children,
    ...rest
}: ThemeScopeProps<T>) {
    const parentTheme = useContext(ThemeScopeContext)?.theme as Theme;

    const { tokens, look } = useConfig();
    const { style } = rest as { style?: React.CSSProperties };
    const hasTokens = Object.keys(tokens).length > 0;

    const { theme: themeName, themeClassName } = getThemeAndThemeClassName({
        applyTheme,
        parentTheme,
        invert,
    });

    const ownRoot = as ?? ('div' as T);
    const RootComponent = (look ? LookRoot : ownRoot) as React.ElementType;
    const lookProps = look && { as: ownRoot, look };

    return (
        <StyledComponentsThemeProvider
            theme={{ [SC_THEME_SCOPE_THEME_KEY]: themeName }}
        >
            <ThemeScopeProvider applyTheme={themeName}>
                <RootComponent
                    {...lookProps}
                    {...(rest as any)}
                    {...(hasTokens && { style: { ...tokens, ...style } })}
                    className={classnames(className, themeClassName)}
                >
                    {children}
                </RootComponent>
            </ThemeScopeProvider>
        </StyledComponentsThemeProvider>
    );
}

export default ThemeScope;
