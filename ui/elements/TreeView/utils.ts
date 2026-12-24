import { TreeRow, TreeViewItem } from './types';

interface TreeRowOptions {
    expandedIds: string[];
    failedIds: string[];
}

export const getTreeRows = (
    items: TreeViewItem[],
    options: TreeRowOptions,
    parentId: string | null = null,
    level: number = 1
): TreeRow[] => {
    const { expandedIds, failedIds } = options;

    return items.flatMap((item, index) => {
        const isLazy = !!item.hasLazyChildren && !item.children;
        const isExpandable = isLazy || item.children?.length > 0;
        const isExpanded = isExpandable && expandedIds.includes(item.id);
        const row: TreeRow = {
            type: 'item',
            item,
            parentId,
            level,
            position: index + 1,
            setSize: items.length,
            isExpandable,
            isExpanded,
        };

        if (!isExpanded) {
            return [row];
        }
        if (isLazy) {
            return [
                row,
                {
                    ...row,
                    type: failedIds.includes(item.id) ? 'error' : 'loading',
                    level: level + 1,
                },
            ];
        }
        return [
            row,
            ...getTreeRows(item.children, options, item.id, level + 1),
        ];
    });
};

export const getItemText = ({ textValue, label }: TreeViewItem): string => {
    const text = textValue ?? (typeof label === 'string' ? label : '');
    return text.trim().toLowerCase();
};

export const getTabbableId = (
    rows: TreeRow[],
    focusedId: string | null,
    selectedIds: string[]
): string | null => {
    const has = (id: string) => rows.some(({ item }) => item.id === id);
    if (has(focusedId)) {
        return focusedId;
    }
    return selectedIds.find(has) ?? rows[0]?.item.id ?? null;
};

export const getRange = (
    rows: TreeRow[],
    fromId: string,
    toId: string
): string[] => {
    const indexes = [fromId, toId].map((id) =>
        rows.findIndex(({ item }) => item.id === id)
    );
    const start = indexes.includes(-1)
        ? Math.max(...indexes)
        : Math.min(...indexes);

    return rows
        .slice(start, Math.max(...indexes) + 1)
        .filter(({ item }) => !item.isDisabled)
        .map(({ item }) => item.id);
};

export const toggleId = (ids: string[], id: string): string[] =>
    ids.includes(id) ? ids.filter((other) => other !== id) : [...ids, id];

export const addIds = (ids: string[], added: string[]): string[] =>
    Array.from(new Set([...ids, ...added]));
