import React, { createContext, useContext } from 'react';

import { Look } from './types';

export interface ConfigValue {
    components: Record<string, Record<string, any>>;
    tokens: React.CSSProperties;
    look?: Look;
}

const EMPTY_CONFIG: ConfigValue = { components: {}, tokens: {} };

export const ConfigContext = createContext<ConfigValue>(EMPTY_CONFIG);

export const useConfig = () => useContext(ConfigContext);
