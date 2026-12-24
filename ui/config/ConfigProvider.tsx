import { MotionConfig } from 'framer-motion';
import React, { useMemo } from 'react';

import { ComponentDefaults } from './componentDefaults';
import { ConfigContext, ConfigValue, useConfig } from './ConfigContext';
import { LookRoot } from './looks';
import {
    CornerStyle,
    Density,
    Look,
    MotionPreference,
    RadiusScale,
    TokenOverrides,
} from './types';
import { getConfigTokens, mergeProps } from './utils';

export interface ConfigProviderProps {
    children?: React.ReactNode;
    density?: Density;
    cornerRadius?: RadiusScale;
    cornerShape?: CornerStyle;
    motion?: MotionPreference;
    look?: Look;
    tokens?: TokenOverrides;
    components?: ComponentDefaults;
    as?: React.ElementType;
    className?: string;
    style?: React.CSSProperties;
}

const mergeComponents = (
    parent: ConfigValue['components'],
    own: ConfigValue['components']
) =>
    Object.keys(own).reduce(
        (merged, name) => ({
            ...merged,
            [name]: mergeProps(parent[name] ?? {}, own[name]),
        }),
        parent
    );

const ConfigProvider = ({
    children,
    density,
    cornerRadius,
    cornerShape,
    motion,
    look,
    tokens,
    components,
    as: Root = 'div',
    className,
    style,
}: ConfigProviderProps) => {
    const parent = useConfig();
    const value = useMemo<ConfigValue>(
        () => ({
            components: components
                ? mergeComponents(
                    parent.components,
                      components as ConfigValue['components']
                )
                : parent.components,
            tokens: {
                ...parent.tokens,
                ...getConfigTokens({
                    density,
                    cornerRadius,
                    cornerShape,
                    motion,
                    tokens,
                }),
            },
            look: look ?? parent.look,
        }),
        [
            parent,
            components,
            density,
            cornerRadius,
            cornerShape,
            motion,
            look,
            tokens,
        ]
    );

    const rootProps = {
        className,
        style: { display: 'contents', ...value.tokens, ...style },
    };

    return (
        <ConfigContext.Provider value={value}>
            <MotionConfig
                {...(motion === 'reduced' && { reducedMotion: 'always' })}
            >
                {look ? (
                    <LookRoot as={Root} look={look} {...rootProps}>
                        {children}
                    </LookRoot>
                ) : (
                    <Root {...rootProps}>{children}</Root>
                )}
            </MotionConfig>
        </ConfigContext.Provider>
    );
};

export default ConfigProvider;
