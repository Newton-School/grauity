import { createContext } from 'react';

import { renderAnchor } from '../Breadcrumb/utils';
import { SidebarNavContextValue } from './types';

export const SidebarNavContext = createContext<SidebarNavContextValue>({
    isCollapsed: false,
    renderLink: renderAnchor,
    expandIcon: 'chevron-right',
});
