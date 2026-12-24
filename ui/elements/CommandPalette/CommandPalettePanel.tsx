import React, {
    forwardRef,
    useEffect,
    useId,
    useLayoutEffect,
    useMemo,
    useRef,
    useState,
} from 'react';

import { useControllableState } from '../../../hooks';
import { MOTION_TRANSITIONS } from '../../foundations';
import { isComposing } from '../../helpers';
import { StyledGlide, useGlide } from '../Glide';
import { IconSlot } from '../Icon';
import Kbd from '../Kbd';
import VisuallyHidden from '../VisuallyHidden';
import {
    StyledBackButton,
    StyledCloseButton,
    StyledCloseIcon,
    StyledCloseKey,
    StyledFooter,
    StyledGroup,
    StyledGroupLabel,
    StyledHeader,
    StyledInput,
    StyledList,
    StyledLoadingBar,
    StyledPage,
    StyledPageName,
    StyledPanel,
    StyledSearchIcon,
} from './CommandPalette.styles';
import CommandPaletteEmpty from './CommandPaletteEmpty';
import CommandPaletteFooter from './CommandPaletteFooter';
import CommandPaletteRow from './CommandPaletteRow';
import { useCommandPaletteSlot } from './config';
import { DEFAULT_LABELS } from './constants';
import {
    CommandPaletteContext,
    CommandPaletteEntry,
    CommandPaletteEvent,
    CommandPaletteProps,
} from './types';
import {
    getNextIndex,
    getPageItem,
    getReturnKey,
    getSections,
    PagePath,
} from './utils';

const MOTION_PROPS = {
    initial: { opacity: 0, scale: 0.97, y: -8 },
    animate: {
        opacity: 1,
        scale: 1,
        y: 0,
        transition: MOTION_TRANSITIONS.popoverEnter,
    },
    exit: {
        opacity: 0,
        scale: 0.98,
        y: -4,
        transition: MOTION_TRANSITIONS.popoverExit,
    },
};

const ROOT_PATH: PagePath = { groupId: '', items: [] };

type CommandPalettePanelProps = Omit<
    CommandPaletteProps,
    'isOpen' | 'hotkey' | 'onOpenRequest'
>;

const CommandPalettePanel = forwardRef<
    HTMLDivElement,
    CommandPalettePanelProps
>((props, ref) => {
    const {
        onClose,
        groups = [],
        onItemSelect,
        search: searchProp,
        defaultSearch = '',
        onSearchChange,
        filter,
        shouldSearchNestedItems = true,
        closeOnSelect = true,
        shouldLoop = true,
        loading = false,
        placeholder = 'Type a command or search',
        ariaLabel = 'Command palette',
        labels: labelsProp,
        emptyState,
        footer,
        renderItem,
        searchIcon = 'search',
        backIcon = 'arrow-left',
        closeIcon = 'close',
        nestedIcon = 'chevron-right',
        iconVariant = 'tile',
        width = '640px',
        maxListHeight = '400px',
        ...rest
    } = props;
    const slot = useCommandPaletteSlot();

    const labels = { ...DEFAULT_LABELS, ...labelsProp };
    const id = useId();
    const inputRef = useRef<HTMLInputElement>(null);
    const listRef = useRef<HTMLDivElement>(null);
    const { glideRef } = useGlide(listRef, {
        selector: '[role="option"][aria-selected="true"]',
    });
    const shouldRevealActive = useRef(true);
    const pointer = useRef<{ x: number; y: number } | null>(null);
    const [path, setPath] = useState(ROOT_PATH);
    const [pageMove, setPageMove] = useState(0);
    const [activeKey, setActiveKey] = useState<string | null>(null);
    const [search, setSearch] = useControllableState(
        searchProp,
        defaultSearch,
        onSearchChange
    );

    const page = getPageItem(groups, path);
    const sections = useMemo(
        () =>
            getSections(
                page ? [{ id: page.id, items: page.items ?? [] }] : groups,
                { search, filter, shouldSearchNestedItems }
            ),
        [groups, page, search, filter, shouldSearchNestedItems]
    );
    const entries = useMemo(
        () => sections.flatMap((section) => section.entries),
        [sections]
    );
    const enabledEntries = entries.filter(({ item }) => !item.isDisabled);
    const activeEntry =
        enabledEntries.find(({ key }) => key === activeKey) ??
        enabledEntries[0] ??
        null;
    const context: CommandPaletteContext = {
        activeItem: activeEntry?.item ?? null,
        page,
        search,
    };

    useEffect(() => {
        inputRef.current?.focus({ preventScroll: true });
        inputRef.current?.select();
    }, []);

    useLayoutEffect(() => {
        if (shouldRevealActive.current) {
            listRef.current
                ?.querySelector('[aria-selected="true"]')
                ?.scrollIntoView?.({ block: 'nearest' });
        }
        shouldRevealActive.current = true;
    }, [activeEntry?.key, sections]);

    const getRowId = (key: string) => `${id}-${key}`;

    const changeSearch = (nextSearch: string) => {
        setActiveKey(null);
        setSearch(nextSearch);
    };

    const openPage = (nextPath: PagePath, nextActiveKey: string | null) => {
        setPageMove(nextPath.items.length > path.items.length ? 1 : -1);
        setPath(nextPath);
        if (search) {
            setSearch('');
        }
        setActiveKey(nextActiveKey);
        inputRef.current?.focus({ preventScroll: true });
    };

    const goBack = () =>
        openPage(
            { ...path, items: path.items.slice(0, -1) },
            getReturnKey(path)
        );

    const select = (entry: CommandPaletteEntry, event: CommandPaletteEvent) => {
        const { item, parents, groupId } = entry;
        if (item.isDisabled) {
            return;
        }
        item.onSelect?.(item, event);
        onItemSelect?.(item, event);

        if (item.items) {
            openPage(
                {
                    groupId: page ? path.groupId : groupId,
                    items: [...path.items, ...parents, item],
                },
                null
            );
        } else if (item.closeOnSelect ?? closeOnSelect) {
            onClose('select');
        }
    };

    const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
        if (isComposing(event)) {
            return;
        }
        if (event.key === 'Enter') {
            event.preventDefault();
            if (activeEntry && !event.repeat) {
                select(activeEntry, event);
            }
            return;
        }
        if (event.key === 'Backspace') {
            if (page && !search && !event.repeat) {
                event.preventDefault();
                goBack();
            }
            return;
        }
        const hasModifier =
            event.shiftKey || event.altKey || event.ctrlKey || event.metaKey;
        if (hasModifier || enabledEntries.length === 0) {
            return;
        }
        const nextIndex = getNextIndex(
            event.key,
            enabledEntries.indexOf(activeEntry),
            enabledEntries.length,
            shouldLoop && !event.repeat
        );
        if (nextIndex !== null) {
            event.preventDefault();
            setActiveKey(enabledEntries[nextIndex].key);
        }
    };

    const getEntryAt = (event: React.SyntheticEvent<HTMLElement>) => {
        const row = (event.target as Element).closest<HTMLElement>(
            '[role="option"]'
        );
        return row && entries.find(({ key }) => key === row.dataset.key);
    };

    const handlePointerMove = (event: React.PointerEvent<HTMLElement>) => {
        const { clientX: x, clientY: y } = event;
        const last = pointer.current;
        pointer.current = { x, y };
        if (!last || (x === last.x && y === last.y)) {
            return;
        }
        const entry = getEntryAt(event);
        if (entry && !entry.item.isDisabled && entry !== activeEntry) {
            shouldRevealActive.current = false;
            setActiveKey(entry.key);
        }
    };

    const handleClick = (event: React.MouseEvent<HTMLElement>) => {
        const entry = getEntryAt(event);
        if (entry) {
            select(entry, event);
        }
    };

    const footerContent =
        typeof footer === 'function' ? footer(context) : footer;

    const getStatus = () => {
        if (loading) {
            return labels.loading;
        }
        if (entries.length === 0) {
            return labels.emptyTitle(search.trim());
        }
        return search.trim() ? labels.resultCount(entries.length) : '';
    };

    return (
        <StyledPanel
            {...slot('root')}
            role="dialog"
            aria-modal="true"
            aria-label={ariaLabel}
            {...rest}
            {...MOTION_PROPS}
            ref={ref}
            $width={width}
        >
            <StyledHeader {...slot('header')}>
                {page ? (
                    <>
                        <StyledBackButton
                            {...slot('backButton')}
                            type="button"
                            aria-label={labels.back}
                            onClick={goBack}
                        >
                            <IconSlot
                                icon={backIcon}
                                size="16"
                                color="currentColor"
                            />
                        </StyledBackButton>
                        <StyledPageName {...slot('pageName')}>
                            {page.label}
                        </StyledPageName>
                    </>
                ) : (
                    <StyledSearchIcon {...slot('searchIcon')}>
                        <IconSlot
                            icon={searchIcon}
                            size="20"
                            color="currentColor"
                        />
                    </StyledSearchIcon>
                )}
                <StyledInput
                    {...slot('input')}
                    ref={inputRef}
                    type="text"
                    role="combobox"
                    aria-label={page?.placeholder ?? page?.label ?? placeholder}
                    aria-expanded={entries.length > 0}
                    aria-controls={`${id}-list`}
                    aria-activedescendant={
                        activeEntry ? getRowId(activeEntry.key) : undefined
                    }
                    aria-autocomplete="list"
                    autoComplete="off"
                    autoCorrect="off"
                    spellCheck={false}
                    enterKeyHint="go"
                    placeholder={page?.placeholder ?? placeholder}
                    value={search}
                    onChange={(event) => changeSearch(event.target.value)}
                    onKeyDown={handleKeyDown}
                />
                <StyledCloseButton
                    {...slot('closeButton')}
                    type="button"
                    aria-label={labels.close}
                    onClick={() => onClose('close-button')}
                >
                    <StyledCloseKey {...slot('closeKey')}>
                        <Kbd size="small" keys={['esc']} />
                    </StyledCloseKey>
                    <StyledCloseIcon {...slot('closeIcon')}>
                        <IconSlot
                            icon={closeIcon}
                            size="20"
                            color="currentColor"
                        />
                    </StyledCloseIcon>
                </StyledCloseButton>
                {loading && (
                    <StyledLoadingBar
                        {...slot('loadingBar')}
                        aria-hidden="true"
                    />
                )}
            </StyledHeader>
            <StyledList
                {...slot('list')}
                ref={listRef}
                id={`${id}-list`}
                role="listbox"
                aria-label={page?.label ?? labels.commands}
                aria-busy={loading || undefined}
                onPointerMove={handlePointerMove}
                onMouseDown={(event) => event.preventDefault()}
                onClick={handleClick}
                $maxHeight={maxListHeight}
                $isEmpty={entries.length === 0}
            >
                <StyledGlide ref={glideRef} aria-hidden="true" />
                <StyledPage
                    {...slot('page')}
                    key={path.items.map((item) => item.id).join('/')}
                    role="presentation"
                    $move={pageMove}
                >
                    {sections.map((section, index) => (
                        <StyledGroup
                            {...slot('group')}
                            key={section.id}
                            role="group"
                            aria-labelledby={
                                section.label
                                    ? `${id}-group-${index}`
                                    : undefined
                            }
                        >
                            {section.label && (
                                <StyledGroupLabel
                                    {...slot('groupLabel')}
                                    id={`${id}-group-${index}`}
                                >
                                    {section.label}
                                </StyledGroupLabel>
                            )}
                            {section.entries.map((entry) => (
                                <CommandPaletteRow
                                    key={entry.key}
                                    id={getRowId(entry.key)}
                                    entry={entry}
                                    isActive={entry === activeEntry}
                                    search={search}
                                    iconVariant={iconVariant}
                                    nestedIcon={nestedIcon}
                                    nestedLabel={labels.nested}
                                    renderItem={renderItem}
                                />
                            ))}
                        </StyledGroup>
                    ))}
                </StyledPage>
            </StyledList>
            {entries.length === 0 && (
                <CommandPaletteEmpty
                    context={context}
                    emptyState={emptyState}
                    loading={loading}
                    labels={labels}
                />
            )}
            {footerContent === undefined ? (
                <StyledFooter {...slot('footer')} $isKeyHelp>
                    <CommandPaletteFooter labels={labels} hasPage={!!page} />
                </StyledFooter>
            ) : (
                footerContent && (
                    <StyledFooter {...slot('footer')} $isKeyHelp={false}>
                        {footerContent}
                    </StyledFooter>
                )
            )}
            <VisuallyHidden role="status">{getStatus()}</VisuallyHidden>
        </StyledPanel>
    );
});

CommandPalettePanel.displayName = 'CommandPalettePanel';

export default CommandPalettePanel;
