const DOM_PROP_PATTERN = /^(aria-|data-|on[A-Z])/;

const DOM_PROP_NAMES = [
    'accept',
    'autoCapitalize',
    'autoCorrect',
    'dir',
    'enterKeyHint',
    'form',
    'hidden',
    'inputMode',
    'lang',
    'list',
    'minLength',
    'multiple',
    'role',
    'spellCheck',
    'style',
    'tabIndex',
    'title',
    'translate',
    'wrap',
];

export const getDomProps = <T extends object>(props: T): Partial<T> =>
    Object.fromEntries(
        Object.entries(props).filter(
            ([name]) =>
                DOM_PROP_PATTERN.test(name) || DOM_PROP_NAMES.includes(name)
        )
    ) as Partial<T>;
