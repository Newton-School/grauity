import '@testing-library/jest-dom';

import { fireEvent, render, screen } from '@testing-library/react';
import React, { useRef } from 'react';

import ActionRequest from '../elements/ActionRequest';
import Button from '../elements/Button';
import Card from '../elements/Card';
import Modal from '../elements/Modal';
import Table from '../elements/Table';
import ThemeScope from '../elements/ThemeScope';
import { ConfigProvider, useConfig } from '.';
import createConfigurable from './createConfigurable';
import {
    getConfigTokens,
    getDensityTokens,
    getMotionTokens,
    getRadiusTokens,
    isSameSlots,
    mergeProps,
    scaleSpacing,
    toKebabCase,
} from './utils';

const getStyle = (element: Element, name: string) =>
    (element as HTMLElement).style.getPropertyValue(name);

describe('config utils', () => {
    it('scales spacing to an even number and keeps hairlines', () => {
        expect(scaleSpacing(16, 0.8)).toBe(12);
        expect(scaleSpacing(40, 0.8)).toBe(32);
        expect(scaleSpacing(40, 1.2)).toBe(48);
        expect(scaleSpacing(1, 1.2)).toBe(1);
        expect(scaleSpacing(0, 1.2)).toBe(0);
    });

    it('gives no tokens for the default values', () => {
        expect(
            getConfigTokens({
                density: 'comfortable',
                cornerRadius: 'medium',
                cornerShape: 'round',
                motion: 'system',
            })
        ).toEqual({});
    });

    it('gives a value for each spacing and radius token', () => {
        const spacing = getDensityTokens('compact');
        expect(spacing['--spacing-40px']).toBe('32px');
        expect(Object.keys(spacing).length).toBeGreaterThan(20);

        const radius = getRadiusTokens('none');
        expect(radius['--corner-radius-scale']).toBe('0');
        expect(radius['--corner-radius-8px']).toBe('0px');
        expect(radius).not.toHaveProperty('--corner-radius-50percent');
    });

    it('stops movement but keeps the easing tokens', () => {
        const motion = getMotionTokens('reduced');
        expect(motion['--motion-duration-200ms']).toBe('0ms');
        expect(motion['--motion-distance-8px']).toBe('0px');
        expect(motion['--motion-press-scale']).toBe('1');
        expect(motion['--motion-modal-enter']).toBe('0ms linear');
        expect(motion).not.toHaveProperty('--motion-ease-enter');
    });

    it('slows loops down but does not stop them', () => {
        const motion = getMotionTokens('reduced');
        expect(motion['--motion-spin']).toBe('3200ms linear');
        expect(motion['--motion-shimmer']).toBe('3200ms ease-in-out');
        expect(motion).not.toHaveProperty('--motion-pulse');
        expect(motion).not.toHaveProperty('--motion-breathe');
    });

    it('lets own tokens win over the scales', () => {
        expect(
            getConfigTokens({
                cornerRadius: 'none',
                tokens: { '--corner-radius-8px': '20px' },
            })
        ).toMatchObject({ '--corner-radius-8px': '20px' });
    });

    it('merges props and joins classes, styles and labels', () => {
        expect(
            mergeProps(
                {
                    size: 'small',
                    color: 'neutral',
                    className: 'a',
                    style: { top: 1 },
                    classNames: { title: 'x' },
                    styles: { title: { left: 1 }, body: { left: 2 } },
                    labels: { one: '1', two: '2' },
                },
                {
                    size: 'large',
                    color: undefined,
                    className: 'b',
                    style: { left: 2 },
                    classNames: { title: 'y', body: 'z' },
                    styles: { title: { top: 3 } },
                    labels: { two: 'II' },
                }
            )
        ).toEqual({
            size: 'large',
            color: 'neutral',
            className: 'a b',
            style: { top: 1, left: 2 },
            classNames: { title: 'x y', body: 'z' },
            styles: { title: { left: 1, top: 3 }, body: { left: 2 } },
            labels: { one: '1', two: 'II' },
        });
    });

    it('keeps null and false from the component', () => {
        expect(
            mergeProps(
                { icon: 'star', isOpen: true },
                { icon: null, isOpen: false }
            )
        ).toEqual({ icon: null, isOpen: false });
    });

    it('compares slots by value', () => {
        expect(isSameSlots({ title: { top: 1 } }, { title: { top: 1 } })).toBe(
            true
        );
        expect(isSameSlots({ title: { top: 1 } }, { title: { top: 2 } })).toBe(
            false
        );
        expect(isSameSlots({ title: 'a' }, { body: 'a' })).toBe(false);
        expect(isSameSlots(undefined, {})).toBe(false);
        expect(isSameSlots()).toBe(true);
    });

    it('writes slot names in kebab case', () => {
        expect(toKebabCase('ChatMessage')).toBe('chat-message');
        expect(toKebabCase('lineText')).toBe('line-text');
    });
});

describe('ConfigProvider', () => {
    it('gives default props that the component can override', () => {
        render(
            <ConfigProvider components={{ NSButton: { type: 'submit' } }}>
                <Button>Default</Button>
                <Button type="reset">Own</Button>
            </ConfigProvider>
        );
        expect(screen.getByRole('button', { name: 'Default' })).toHaveAttribute(
            'type',
            'submit'
        );
        expect(screen.getByRole('button', { name: 'Own' })).toHaveAttribute(
            'type',
            'reset'
        );
    });

    it('merges nested providers', () => {
        const Probe = () => (
            <output>{JSON.stringify(useConfig().components)}</output>
        );
        render(
            <ConfigProvider
                density="compact"
                components={{ NSButton: { size: 'small', color: 'neutral' } }}
            >
                <ConfigProvider
                    cornerRadius="large"
                    className="inner"
                    components={{ NSButton: { size: 'large' } }}
                >
                    <Probe />
                </ConfigProvider>
            </ConfigProvider>
        );
        expect(
            JSON.parse(screen.getByRole('status').textContent)
        ).toMatchObject({ NSButton: { size: 'large', color: 'neutral' } });
        const inner = document.querySelector('.inner');
        expect(getStyle(inner, '--spacing-40px')).toBe('32px');
        expect(getStyle(inner, '--corner-radius-scale')).toBe('1.5');
    });

    it('passes tokens to a theme scope and to a portal', () => {
        render(
            <ConfigProvider tokens={{ '--bg-emphasis-brand-default': 'red' }}>
                <ThemeScope data-testid="scope">Text</ThemeScope>
                <Modal isOpen title="Portal" hideOnClickAway>
                    Body
                </Modal>
            </ConfigProvider>
        );
        const scope = screen
            .getByRole('dialog')
            .closest('[class*="grauity-theme-"]');
        expect(getStyle(scope, '--bg-emphasis-brand-default')).toBe('red');
    });

    it('adds no style to a theme scope without a provider', () => {
        const { container } = render(<ThemeScope>Text</ThemeScope>);
        expect(container.firstElementChild).not.toHaveAttribute('style');
    });

    it('renders the element from "as"', () => {
        render(
            <ConfigProvider as="section" className="root" style={{ top: 1 }}>
                Text
            </ConfigProvider>
        );
        const root = screen.getByText('Text');
        expect(root.tagName).toBe('SECTION');
        expect(root).toHaveStyle({ display: 'contents', top: '1px' });
    });
});

describe('slots', () => {
    it('gives each part a class, a style and a data-slot', () => {
        render(
            <Card
                data-testid="card"
                className="own"
                classNames={{ root: 'root', header: 'header' }}
                styles={{ root: { top: 1 }, header: { left: 2 } }}
            >
                <Card.Header>Header</Card.Header>
            </Card>
        );
        expect(screen.getByTestId('card')).toHaveClass('own', 'root');
        expect(screen.getByTestId('card')).toHaveStyle({ top: '1px' });
        expect(screen.getByTestId('card')).toHaveAttribute('data-slot', 'card');
        const header = screen.getByText('Header');
        expect(header).toHaveClass('header');
        expect(header).toHaveStyle({ left: '2px' });
        expect(header).toHaveAttribute('data-slot', 'card-header');
    });

    it('joins slots from the provider and from the component', () => {
        render(
            <ConfigProvider
                components={{
                    NSActionRequest: {
                        classNames: { title: 'shared' },
                        labels: { approve: 'Yes' },
                    },
                }}
            >
                <ActionRequest
                    title="Send?"
                    classNames={{ title: 'own' }}
                    labels={{ deny: 'No' }}
                />
            </ConfigProvider>
        );
        expect(screen.getByText('Send?')).toHaveClass('shared', 'own');
        expect(screen.getByRole('button', { name: 'Yes' })).toBeVisible();
        expect(screen.getByRole('button', { name: 'No' })).toBeVisible();
    });

    it('does not give the slots of a parent to a nested component', () => {
        render(
            <Card classNames={{ header: 'outer' }}>
                <Card>
                    <Card.Header>Inner</Card.Header>
                </Card>
            </Card>
        );
        expect(screen.getByText('Inner')).not.toHaveClass('outer');
    });

    it('keeps sub-components and the ref', () => {
        expect(Table.TableRow).toBeDefined();
        expect(Card.Header).toBeDefined();

        const { configure, useSlot } = createConfigurable<'label'>('Sample');
        const Sample = configure(
            React.forwardRef<HTMLButtonElement, any>((props, ref) => {
                const slot = useSlot();
                return (
                    <button
                        type="button"
                        {...slot('root')}
                        {...props}
                        ref={ref}
                    >
                        <span {...slot('label')}>Label</span>
                    </button>
                );
            })
        );
        const Parent = () => {
            const ref = useRef<HTMLButtonElement>(null);
            return <Sample ref={ref} onClick={() => ref.current.blur()} />;
        };
        render(<Parent />);
        const button = screen.getByRole('button');
        fireEvent.click(button);
        expect(button).not.toHaveFocus();
        expect(screen.getByText('Label')).toHaveAttribute(
            'data-slot',
            'sample-label'
        );
    });
});
