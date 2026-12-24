import { createContext } from 'react';

import { AvatarSize } from './types';

const AvatarGroupContext = createContext<AvatarSize | undefined>(undefined);

export default AvatarGroupContext;
