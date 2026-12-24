import { NESTED_WEIGHT } from './constants';
import { matchItem, matchLabel } from './matching';
import {
    CommandPaletteEntry,
    CommandPaletteFilter,
    CommandPaletteGroup,
    CommandPaletteItem,
    CommandPaletteSection,
} from './types';

interface SectionOptions {
    search: string;
    filter?: CommandPaletteFilter | false;
    shouldSearchNestedItems: boolean;
}

const getEntryKey = (
    groupId: string,
    parents: CommandPaletteItem[],
    item: CommandPaletteItem
): string =>
    [groupId, ...parents.map(({ id }) => id), item.id]
        .map(encodeURIComponent)
        .join('/');

const getMatch = (
    item: CommandPaletteItem,
    search: string,
    filter?: CommandPaletteFilter
) => {
    if (!filter) {
        return matchItem(item, search);
    }
    const score = Number(filter(item, search));
    if (!(score > 0)) {
        return null;
    }
    return {
        score,
        labelIndexes: matchLabel(item.label, search)?.indexes ?? [],
        descriptionIndexes: [],
    };
};

const getMatchingEntries = (
    groupId: string,
    items: CommandPaletteItem[],
    parents: CommandPaletteItem[],
    options: SectionOptions
): CommandPaletteEntry[] =>
    items.flatMap((item) => {
        const { search, filter, shouldSearchNestedItems } = options;
        const match = getMatch(item, search, filter || undefined);
        const entries: CommandPaletteEntry[] = [];

        if (match) {
            entries.push({
                ...match,
                key: getEntryKey(groupId, parents, item),
                groupId,
                item,
                parents,
                score: match.score * NESTED_WEIGHT ** parents.length,
            });
        }
        if (shouldSearchNestedItems && item.items && !item.isDisabled) {
            entries.push(
                ...getMatchingEntries(
                    groupId,
                    item.items,
                    [...parents, item],
                    options
                )
            );
        }
        return entries;
    });

const byScore = (first: { score: number }, second: { score: number }): number =>
    second.score - first.score;

const getPlainEntries = (
    groupId: string,
    items: CommandPaletteItem[],
    search: string
): CommandPaletteEntry[] =>
    items.map((item) => ({
        key: getEntryKey(groupId, [], item),
        groupId,
        item,
        parents: [],
        labelIndexes: matchLabel(item.label, search)?.indexes ?? [],
        descriptionIndexes: [],
        score: 0,
    }));

export const getSections = (
    groups: CommandPaletteGroup[],
    options: SectionOptions
): CommandPaletteSection[] => {
    const { search, filter } = options;

    if (!search.trim() || filter === false) {
        return groups
            .filter(({ items }) => items.length > 0)
            .map(({ id, label, items }) => ({
                id,
                label,
                entries: getPlainEntries(id, items, search),
            }));
    }

    return groups
        .map(({ id, label, items }) => ({
            id,
            label,
            entries: getMatchingEntries(id, items, [], options).sort(byScore),
        }))
        .filter(({ entries }) => entries.length > 0)
        .sort((first, second) => byScore(first.entries[0], second.entries[0]));
};

export interface PagePath {
    groupId: string;
    items: CommandPaletteItem[];
}

export const getPageItem = (
    groups: CommandPaletteGroup[],
    { groupId, items: path }: PagePath
): CommandPaletteItem | null => {
    if (path.length === 0) {
        return null;
    }
    const root = groups.find(({ id }) => id === groupId);
    const latest = path.reduce<CommandPaletteItem | undefined>(
        (parent, step) => parent?.items?.find(({ id }) => id === step.id),
        root && { id: root.id, label: '', items: root.items }
    );
    return latest ?? path[path.length - 1];
};

export const getReturnKey = ({ groupId, items: path }: PagePath): string => {
    const parentId = path.length > 1 ? path[path.length - 2].id : groupId;
    return getEntryKey(parentId, [], path[path.length - 1]);
};

export const getNextIndex = (
    key: string,
    currentIndex: number,
    count: number,
    canLoop: boolean
): number | null => {
    const last = count - 1;
    switch (key) {
        case 'ArrowDown':
            return currentIndex >= last && canLoop
                ? 0
                : Math.min(currentIndex + 1, last);
        case 'ArrowUp':
            return currentIndex <= 0 && canLoop
                ? last
                : Math.max(currentIndex - 1, 0);
        case 'Home':
            return 0;
        case 'End':
            return last;
        default:
            return null;
    }
};
