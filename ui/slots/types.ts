import React from 'react';

export type SlotClassNames<Slot extends string> = Partial<Record<Slot, string>>;
export type SlotStyles<Slot extends string> = Partial<
    Record<Slot, React.CSSProperties>
>;

export interface SlotProps<Slot extends string> {
    classNames?: SlotClassNames<Slot | 'root'>;
    styles?: SlotStyles<Slot | 'root'>;
}

export interface OwnSlotProps {
    className?: string;
    style?: React.CSSProperties;
}

export type GetSlotProps<Slot extends string> = (
    slot: Slot | 'root',
    ownProps?: OwnSlotProps
) => OwnSlotProps & { 'data-slot': string };
