import { HintLadderStep } from './types';

export interface LadderItem extends HintLadderStep {
    name: string;
    isSolution: boolean;
}

export const getLadderItems = (
    hints: HintLadderStep[],
    solution?: HintLadderStep
): LadderItem[] => {
    const items = hints.map((hint, index) => ({
        ...hint,
        name: `hint ${index + 1}`,
        isSolution: false,
    }));
    return solution
        ? items.concat({ ...solution, name: 'solution', isSolution: true })
        : items;
};

export const getItemTitle = ({ name, title }: LadderItem): string => {
    const heading = name.charAt(0).toUpperCase() + name.slice(1);
    return title ? `${heading}: ${title}` : heading;
};

export const getRevealLabel = ({ name, isSolution, cost }: LadderItem) => {
    const label = isSolution ? 'Show the solution' : `Show ${name}`;
    return cost ? `${label} (${cost})` : label;
};
