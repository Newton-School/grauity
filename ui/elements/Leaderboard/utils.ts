import { ComponentColor } from '../../foundations';
import { ChipVariants } from '../Chip/types';

export const getSolidVariant = (
    color: ComponentColor = 'brand'
): ChipVariants => (color === 'neutral' ? 'neutral' : `action-${color}`);

const INTERACTIVE_SELECTOR =
    'a, button, input, select, textarea, label, summary, [tabindex]';

export const isEntryClick = (
    row: Element,
    target: Element,
    entryButton: Element | null
) => {
    const interactive = target.closest(INTERACTIVE_SELECTOR);
    return (
        row.contains(target) &&
        (interactive === entryButton || !row.contains(interactive))
    );
};
