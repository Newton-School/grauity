import { SidebarNavItem } from './types';

export const hasActiveItem = (
    items: SidebarNavItem[] | undefined,
    activeItemId?: string
): boolean =>
    activeItemId !== undefined &&
    !!items?.some(
        (item) =>
            item.id === activeItemId || hasActiveItem(item.items, activeItemId)
    );
