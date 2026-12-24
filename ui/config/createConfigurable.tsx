import classnames from 'classnames';
import React, {
    createContext,
    forwardRef,
    useContext,
    useMemo,
    useRef,
} from 'react';

import { useConfig } from './ConfigContext';
import { LookScope } from './looks';
import {
    GetSlotProps,
    Look,
    LookProps,
    SlotClassNames,
    SlotStyles,
} from './types';
import { isSameSlots, mergeProps, toKebabCase } from './utils';

const useComponentProps = <P extends Record<string, any>>(
    name: string,
    props: P
): P => {
    const defaults = useConfig().components[`NS${name}`];
    return defaults ? mergeProps(defaults, props) : props;
};

const useStableSlots = <T extends Record<string, any>>(slots?: T) => {
    const ref = useRef(slots);
    if (!isSameSlots(ref.current, slots)) {
        ref.current = slots;
    }
    return ref.current;
};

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

const REACT_KEYS = [
    '$$typeof',
    'render',
    'type',
    'compare',
    'displayName',
    'propTypes',
    'defaultProps',
];

const copyStatics = (from: object, to: object) => {
    Object.keys(from)
        .filter((key) => !REACT_KEYS.includes(key))
        .forEach((key) => {
            Object.assign(to, { [key]: from[key as keyof typeof from] });
        });
};

type AnyComponent = React.ComponentType<any> | React.ExoticComponent<any>;

type WithLook<C> = C extends React.ForwardRefExoticComponent<infer P>
    ? React.ForwardRefExoticComponent<P & LookProps> &
          Omit<C, keyof React.ForwardRefExoticComponent<P>>
    : C extends React.FunctionComponent<infer P>
    ? React.FunctionComponent<P & LookProps> &
          Omit<C, keyof React.FunctionComponent<P>>
    : C;

const withLook = (look: Look | undefined, element: React.ReactElement) =>
    look ? <LookScope look={look}>{element}</LookScope> : element;

export const withDefaultProps = <C extends AnyComponent>(
    name: string,
    component: C
): WithLook<C> => {
    const Component = component as React.ElementType;
    const Configured = forwardRef<unknown, any>((ownProps, ref) => {
        const { look, ...props } = useComponentProps(name, ownProps);
        return withLook(
            look,
            <Component {...props} {...(ref ? { ref } : {})} />
        );
    });
    Configured.displayName = `NS${name}`;
    copyStatics(component, Configured);
    return Configured as unknown as WithLook<C>;
};

const createConfigurable = <Slot extends string = never>(name: string) => {
    const block = toKebabCase(name);
    const SlotContext = createContext<GetSlotProps<Slot>>(
        createSlotGetter<Slot>(block)
    );

    const useSlot = () => useContext(SlotContext);

    const configure = <C extends AnyComponent>(component: C): C => {
        const Component = component as React.ElementType;
        const Configured = forwardRef<unknown, any>((ownProps, ref) => {
            const { classNames, styles, look, ...props } = useComponentProps(
                name,
                ownProps
            );
            const stableClassNames = useStableSlots(classNames);
            const stableStyles = useStableSlots(styles);
            const getSlotProps = useMemo(
                () =>
                    createSlotGetter<Slot>(
                        block,
                        stableClassNames,
                        stableStyles
                    ),
                [stableClassNames, stableStyles]
            );
            const rootProps = {
                ...(classNames?.root && {
                    className: classnames(props.className, classNames.root),
                }),
                ...(styles?.root && {
                    style: { ...props.style, ...styles.root },
                }),
            };

            return withLook(
                look,
                <SlotContext.Provider value={getSlotProps}>
                    <Component
                        {...props}
                        {...rootProps}
                        {...(ref ? { ref } : {})}
                    />
                </SlotContext.Provider>
            );
        });
        Configured.displayName = `NS${name}`;
        copyStatics(component, Configured);
        return Configured as unknown as C;
    };

    return { configure, useSlot };
};

export default createConfigurable;
