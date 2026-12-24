const REACT_PROP_NAMES = [
    'accessKey',
    'autoCapitalize',
    'autoCorrect',
    'autoFocus',
    'contentEditable',
    'dangerouslySetInnerHTML',
    'dateTime',
    'enterKeyHint',
    'formAction',
    'formEncType',
    'formMethod',
    'formNoValidate',
    'formTarget',
    'hrefLang',
    'htmlFor',
    'inputMode',
    'itemID',
    'itemProp',
    'itemRef',
    'itemScope',
    'itemType',
    'referrerPolicy',
    'spellCheck',
    'suppressContentEditableWarning',
    'suppressHydrationWarning',
    'tabIndex',
];

const isElementProp = (name: string) =>
    !/[A-Z]/.test(name) ||
    /^on[A-Z]/.test(name) ||
    REACT_PROP_NAMES.includes(name);

export const getElementProps = <T extends object>(props: T): Partial<T> =>
    Object.fromEntries(
        Object.entries(props).filter(([name]) => isElementProp(name))
    ) as Partial<T>;
