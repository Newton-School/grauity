import React, { useState } from 'react';
import { MorphIconName, MorphIconProps } from 'ui/elements/MorphIcon';
import { MORPH_ICONS } from 'ui/elements/MorphIcon/constants';
import { NSIconButton, NSInline, NSMorphIcon } from 'ui/index';

const TEXT_COLOR = 'var(--text-emphasis-primary-default, #16191d)';

const NAMES = Object.keys(MORPH_ICONS) as MorphIconName[];

export default {
    title: 'Elements/NSMorphIcon',
    component: NSMorphIcon,
    argTypes: {
        name: { control: { type: 'select' }, options: NAMES },
    },
};

const Template = (args: MorphIconProps) => (
    <NSMorphIcon {...args} color={TEXT_COLOR} />
);

export const Component = Template.bind({});
Component.args = { name: 'menu', size: 48, strokeWidth: 1.5, duration: 360 };

export const AllIcons = () => (
    <NSInline gap="20px">
        {NAMES.map((name) => (
            <NSMorphIcon key={name} name={name} size={28} color={TEXT_COLOR} />
        ))}
    </NSInline>
);

const PAIRS: [string, MorphIconName, MorphIconName][] = [
    ['Menu', 'menu', 'close'],
    ['Play', 'play', 'pause'],
    ['Add', 'plus', 'check'],
    ['Expand', 'chevron-down', 'chevron-up'],
    ['Next', 'arrow-right', 'arrow-down'],
    ['More', 'more-horizontal', 'close'],
];

const MorphButton = ({ label, from, to }: Record<string, string>) => {
    const [isChanged, setIsChanged] = useState(false);
    return (
        <NSIconButton
            variant="secondary"
            color="neutral"
            size="large"
            ariaLabel={label}
            aria-pressed={isChanged}
            icon={
                <NSMorphIcon name={(isChanged ? to : from) as MorphIconName} />
            }
            onClick={() => setIsChanged(!isChanged)}
        />
    );
};

export const Pairs = () => (
    <NSInline gap="12px">
        {PAIRS.map(([label, from, to]) => (
            <MorphButton key={label} label={label} from={from} to={to} />
        ))}
    </NSInline>
);
