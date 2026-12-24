import React from 'react';

export type Density = 'compact' | 'comfortable' | 'spacious';
export type RadiusScale = 'none' | 'small' | 'medium' | 'large';
export type CornerStyle = 'round' | 'squircle';
export type MotionPreference = 'system' | 'reduced';
export type TokenOverrides = Partial<Record<`--${string}`, string | number>>;

export type LookName = 'solid' | 'glass' | 'liquid-glass' | 'neon';

export interface CustomLook {
    name: string;
    base?: LookName;
    light?: TokenOverrides;
    dark?: TokenOverrides;
}

export type Look = LookName | CustomLook;

export interface LookProps {
    look?: Look;
}

export type SlotClassNames<Slot extends string> = Partial<Record<Slot, string>>;
export type SlotStyles<Slot extends string> = Partial<
    Record<Slot, React.CSSProperties>
>;

export interface SlotProps<Slot extends string> extends LookProps {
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
