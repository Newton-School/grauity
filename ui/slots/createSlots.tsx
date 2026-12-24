import classnames from 'classnames';
import React, { createContext, forwardRef, useContext, useMemo } from 'react';

import { GetSlotProps, SlotClassNames, SlotStyles } from './types';

const toKebabCase = (text: string) =>
    text.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();

const createSlotGetter =
    <Slot extends string>(
        block: string,
        classNames?: SlotClassNames<Slot | 'root'>,
        styles?: SlotStyles<Slot | 'root'>
    ): GetSlotProps<Slot> =>
        (slot, ownProps = {}) => {
            if (slot === 'root') {
                return { 'data-slot': block };
            }
            const className = classnames(ownProps.className, classNames?.[slot]);
            const style = styles?.[slot]
                ? { ...ownProps.style, ...styles[slot] }
                : ownProps.style;
            return {
                'data-slot': `${block}-${toKebabCase(slot)}`,
                ...(className && { className }),
                ...(style && { style }),
            };
        };

const createSlots = <Slot extends string = never>(name: string) => {
    const block = toKebabCase(name);
    const SlotContext = createContext<GetSlotProps<Slot>>(
        createSlotGetter<Slot>(block)
    );

    const useSlot = () => useContext(SlotContext);

    const withSlots = <C extends React.ExoticComponent<any>>(
        component: C
    ): C => {
        const Component = component as React.ElementType;
        const WithSlots = forwardRef<unknown, any>(
            ({ classNames, styles, ...props }, ref) => {
                const getSlotProps = useMemo(
                    () => createSlotGetter<Slot>(block, classNames, styles),
                    [classNames, styles]
                );
                const rootProps = {
                    ...(classNames?.root && {
                        className: classnames(props.className, classNames.root),
                    }),
                    ...(styles?.root && {
                        style: { ...props.style, ...styles.root },
                    }),
                };

                return (
                    <SlotContext.Provider value={getSlotProps}>
                        <Component
                            {...props}
                            {...rootProps}
                            {...(ref ? { ref } : {})}
                        />
                    </SlotContext.Provider>
                );
            }
        );
        WithSlots.displayName = `NS${name}`;
        return WithSlots as unknown as C;
    };

    return { withSlots, useSlot };
};

export default createSlots;
