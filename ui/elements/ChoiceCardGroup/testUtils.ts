const LINE_PROPERTIES = [
    'border',
    'border-color',
    'border-width',
    'outline',
    'box-shadow',
    'padding',
    'font-weight',
];

const matchesAtRest = (element: Element, selectorText = '') =>
    selectorText
        .split(',')
        .some(
            (selector) =>
                selector &&
                !/:(hover|focus)/.test(selector) &&
                element.matches(selector.trim())
        );

const getMatchingRules = (element: Element) =>
    Array.from(document.styleSheets)
        .reduce<CSSStyleRule[]>(
            (rules, sheet) =>
                rules.concat(Array.from(sheet.cssRules) as CSSStyleRule[]),
            []
        )
        .filter((rule) => matchesAtRest(element, rule.selectorText));

export const getCssValue = (element: Element, property: string) =>
    getMatchingRules(element)
        .map((rule) => rule.style.getPropertyValue(property))
        .filter(Boolean)
        .pop();

export const getLineStyles = (element: Element) =>
    LINE_PROPERTIES.map(
        (property) => `${property}: ${getCssValue(element, property)}`
    );
