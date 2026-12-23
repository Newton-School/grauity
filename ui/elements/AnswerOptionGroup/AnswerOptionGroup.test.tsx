import '@testing-library/jest-dom';

import {
    createEvent,
    fireEvent,
    render,
    screen,
    within,
} from '@testing-library/react';
import React from 'react';
import { renderToString } from 'react-dom/server';

import AnswerOptionGroup, { AnswerOption, AnswerOptionGroupProps } from '.';

const options: AnswerOption[] = [
    { value: 'stack', content: 'Stack' },
    { value: 'queue', content: 'Queue' },
    { value: 'heap', content: <pre>heapq.heappush()</pre> },
    { value: 'graph', content: <img alt="Graph diagram" src="graph.png" /> },
];

const setup = (props: Partial<AnswerOptionGroupProps> = {}) => {
    const onChange = jest.fn();
    const view = render(
        <AnswerOptionGroup
            label="Which structure is last in, first out?"
            options={options}
            onChange={onChange}
            {...props}
        />
    );
    return { ...view, onChange };
};

const press = (element: HTMLElement, key: string, init = {}) =>
    fireEvent.keyDown(element, { key, ...init });

const getStates = (container: HTMLElement) =>
    Array.from(container.querySelectorAll('[data-state]')).map((element) =>
        element.getAttribute('data-state')
    );

describe('AnswerOptionGroup, single answer', () => {
    it('is a labelled radio group with text, code and image options', () => {
        setup();
        expect(
            screen.getByRole('radiogroup', {
                name: 'Which structure is last in, first out?',
            })
        ).toBeInTheDocument();
        expect(
            screen.getAllByRole('radio').map((radio) => radio.closest('label'))
        ).toHaveLength(4);
        expect(screen.getByRole('radio', { name: 'A Stack' })).toBeEnabled();
        expect(
            screen.getByRole('radio', { name: 'C heapq.heappush()' })
        ).toBeInTheDocument();
        expect(
            screen.getByRole('radio', { name: 'D Graph diagram' })
        ).toBeInTheDocument();
    });

    it('prefers ariaLabel over the visible label', () => {
        setup({ ariaLabel: 'Question 4' });
        expect(
            screen.getByRole('radiogroup', { name: 'Question 4' })
        ).not.toHaveAttribute('aria-labelledby');
    });

    it('selects one option at a time', () => {
        const { onChange, container } = setup();
        fireEvent.click(screen.getByText('Queue'));
        expect(onChange).toHaveBeenCalledTimes(1);
        expect(onChange).toHaveBeenLastCalledWith(['queue']);
        fireEvent.click(screen.getByText('Stack'));
        expect(onChange).toHaveBeenLastCalledWith(['stack']);
        expect(getStates(container)).toEqual([
            'selected',
            'idle',
            'idle',
            'idle',
        ]);
    });

    it.each([
        ['ArrowDown', 0, 'queue'],
        ['ArrowRight', 0, 'queue'],
        ['ArrowUp', 1, 'stack'],
        ['ArrowLeft', 1, 'stack'],
        ['ArrowDown', 3, 'stack'],
        ['ArrowUp', 0, 'graph'],
        ['c', 0, 'heap'],
        ['D', 0, 'graph'],
    ])(
        '%s from option %i selects %s and moves focus',
        (key, from, expected) => {
            const { onChange } = setup();
            const radios = screen.getAllByRole('radio');
            radios[from].focus();
            press(radios[from], key);
            expect(onChange).toHaveBeenCalledTimes(1);
            expect(onChange).toHaveBeenCalledWith([expected]);
            expect(document.activeElement).toHaveAttribute('value', expected);
        }
    );

    it('stops the browser from moving the radio itself', () => {
        setup();
        const radio = screen.getAllByRole('radio')[0];
        const event = createEvent.keyDown(radio, { key: 'ArrowDown' });
        fireEvent(radio, event);
        expect(event.defaultPrevented).toBe(true);
    });

    it('ignores letters without an option, other keys and shortcuts', () => {
        const { onChange } = setup();
        const radio = screen.getAllByRole('radio')[0];
        ['f', 'z', '1', 'é', 'Enter', 'Tab'].forEach((key) => {
            const event = createEvent.keyDown(radio, { key });
            fireEvent(radio, event);
            expect(event.defaultPrevented).toBe(false);
        });
        press(radio, 'c', { ctrlKey: true });
        press(radio, 'c', { metaKey: true });
        press(radio, 'c', { altKey: true });
        expect(onChange).not.toHaveBeenCalled();
    });

    it('ignores letters typed inside option content', () => {
        const { onChange } = setup({
            options: [
                ...options.slice(0, 1),
                { value: 'other', content: <input aria-label="Other" /> },
            ],
        });
        press(screen.getByRole('textbox', { name: 'Other' }), 'a');
        expect(onChange).not.toHaveBeenCalled();
    });

    it('does not report the same choice twice', () => {
        const { onChange } = setup({ defaultValue: ['stack'] });
        press(screen.getAllByRole('radio')[0], 'a');
        expect(onChange).not.toHaveBeenCalled();
    });

    it('skips a disabled option', () => {
        const { onChange } = setup({
            options: options.map((option, index) => ({
                ...option,
                isDisabled: index === 1,
            })),
        });
        const radios = screen.getAllByRole('radio');
        expect(radios[1]).toBeDisabled();
        press(radios[0], 'b');
        expect(onChange).not.toHaveBeenCalled();
        press(radios[0], 'ArrowDown');
        expect(onChange).toHaveBeenCalledWith(['heap']);
    });

    it('disables every option', () => {
        const { onChange } = setup({ isDisabled: true });
        screen.getAllByRole('radio').forEach((radio) => {
            expect(radio).toBeDisabled();
        });
        fireEvent.click(screen.getByText('Stack'));
        expect(onChange).not.toHaveBeenCalled();
    });

    it('keeps the value of a controlled group', () => {
        const { onChange, rerender } = setup({ value: ['stack'] });
        fireEvent.click(screen.getByText('Queue'));
        expect(onChange).toHaveBeenCalledWith(['queue']);
        expect(screen.getAllByRole('radio')[0]).toBeChecked();
        rerender(<AnswerOptionGroup options={options} value={['queue']} />);
        expect(screen.getAllByRole('radio')[1]).toBeChecked();
    });
});

const getRules = (element: Element): string => {
    const sheet = Array.from(document.querySelectorAll('style'))
        .map((style) => style.textContent)
        .join('');
    return Array.from(element.classList)
        .map((name) => new RegExp(`\\.${name}\\{([^}]*)\\}`).exec(sheet)?.[1])
        .join('');
};

const getDeclarations = (rules: string, property: RegExp) =>
    rules.split(';').filter((rule) => property.test(rule));

describe('AnswerOptionGroup selection look', () => {
    it.each([false, true])(
        'keeps the neutral border and shows a tint and a mark, isMultiple %s',
        (isMultiple) => {
            setup({ isMultiple });
            const card = screen
                .getByText('Stack')
                .closest<HTMLElement>('[data-state]');
            const border = /^(border|outline|box-shadow)/;
            const before = getRules(card);
            expect(getDeclarations(before, border)[0]).toContain(
                '--border-subtle-primary-default'
            );
            expect(before).toContain('--bg-subtle-primary-default');

            fireEvent.click(screen.getByText('Stack'));

            const after = getRules(card);
            expect(card).toHaveAttribute('data-state', 'selected');
            expect(getDeclarations(after, border)).toEqual(
                getDeclarations(before, border)
            );
            expect(after).toContain('--bg-subtle-brand-default');
            expect(after).toContain('--text-emphasis-brand-default');
            expect(within(card).queryAllByTestId('testid-icon')).toHaveLength(
                isMultiple ? 1 : 0
            );
        }
    );
});

describe('AnswerOptionGroup, multiple answers', () => {
    it('uses checkboxes in a group and toggles in option order', () => {
        const { onChange } = setup({ isMultiple: true });
        expect(screen.getByRole('group')).toBeInTheDocument();
        const boxes = screen.getAllByRole('checkbox');
        fireEvent.click(boxes[2]);
        fireEvent.click(boxes[0]);
        expect(onChange).toHaveBeenLastCalledWith(['stack', 'heap']);
        fireEvent.click(boxes[2]);
        expect(onChange).toHaveBeenLastCalledWith(['stack']);
        expect(onChange).toHaveBeenCalledTimes(3);
    });

    it('moves focus with arrows and toggles with letters', () => {
        const { onChange } = setup({ isMultiple: true });
        const boxes = screen.getAllByRole('checkbox');
        boxes[0].focus();
        press(boxes[0], 'ArrowDown');
        expect(boxes[1]).toHaveFocus();
        expect(onChange).not.toHaveBeenCalled();
        press(boxes[1], 'b');
        expect(onChange).toHaveBeenLastCalledWith(['queue']);
        press(boxes[1], 'B');
        expect(onChange).toHaveBeenLastCalledWith([]);
    });
});

describe('AnswerOptionGroup results', () => {
    it('marks correct, incorrect and missed answers with text', () => {
        const { container } = setup({
            isMultiple: true,
            isSubmitted: true,
            defaultValue: ['stack', 'queue'],
            correctValues: ['stack', 'heap'],
        });
        expect(getStates(container)).toEqual([
            'correct',
            'incorrect',
            'missed',
            'idle',
        ]);
        const boxes = screen.getAllByRole('checkbox');
        expect(boxes[0]).toHaveAccessibleDescription('Correct');
        expect(boxes[1]).toHaveAccessibleDescription('Incorrect');
        expect(boxes[2]).toHaveAccessibleDescription('Missed answer');
        expect(boxes[3]).not.toHaveAttribute('aria-describedby');
        expect(screen.getAllByTestId('testid-icon')).toHaveLength(3);
        expect(screen.getByRole('status')).toHaveTextContent(
            'Your answer is partly correct'
        );
    });

    it.each([
        [['stack'], 'Your answer is correct'],
        [['queue'], 'Your answer is incorrect'],
        [[], 'You did not answer'],
    ])('summarises %j as "%s"', (value, summary) => {
        setup({ isSubmitted: true, value, correctValues: ['stack'] });
        expect(screen.getByRole('status')).toHaveTextContent(summary);
    });

    it('calls a missed single answer the correct answer', () => {
        setup({
            isSubmitted: true,
            value: ['queue'],
            correctValues: ['stack'],
        });
        expect(screen.getByText('Correct answer')).toBeInTheDocument();
    });

    it('announces the result when the answer is submitted', () => {
        const props = {
            options,
            value: ['stack'],
            correctValues: ['stack'],
            explanation: 'The last item in leaves first.',
        };
        const { rerender, container } = render(
            <AnswerOptionGroup {...props} />
        );
        expect(screen.getByRole('status')).toBeEmptyDOMElement();
        expect(getStates(container)[0]).toBe('selected');
        expect(
            screen.queryByText('The last item in leaves first.')
        ).not.toBeInTheDocument();
        rerender(<AnswerOptionGroup {...props} isSubmitted />);
        expect(screen.getByRole('status')).toHaveTextContent(
            'Your answer is correct'
        );
        expect(
            screen.getByText('The last item in leaves first.')
        ).toBeInTheDocument();
    });

    it('hides results when the answers are not revealed', () => {
        const { container } = setup({ isSubmitted: true, value: ['queue'] });
        expect(getStates(container)[1]).toBe('selected');
        expect(screen.getByRole('status')).toBeEmptyDOMElement();
    });

    it.each([{ isLocked: true }, { isSubmitted: true }])(
        'cannot change but stays focusable: %j',
        (props) => {
            const { onChange } = setup({ ...props, defaultValue: ['stack'] });
            const radios = screen.getAllByRole('radio');
            fireEvent.click(radios[1]);
            expect(radios[0]).toBeChecked();
            expect(radios[1]).not.toBeChecked();
            expect(radios[0]).toBeEnabled();
            expect(radios[0]).toHaveAttribute('aria-disabled', 'true');
            press(radios[0], 'ArrowDown');
            expect(radios[1]).toHaveFocus();
            press(radios[1], 'c');
            expect(onChange).not.toHaveBeenCalled();
        }
    );
});

describe('AnswerOptionGroup edges', () => {
    it('renders with no options', () => {
        setup({ options: [] });
        expect(screen.queryByRole('radio')).not.toBeInTheDocument();
    });

    it('keeps a single option on arrow keys', () => {
        const { onChange } = setup({ options: options.slice(0, 1) });
        press(screen.getByRole('radio'), 'ArrowDown');
        expect(onChange).toHaveBeenCalledWith(['stack']);
    });

    it('calls the onKeyDown of the consumer and respects preventDefault', () => {
        const onKeyDown = jest.fn((event: React.KeyboardEvent) =>
            event.preventDefault()
        );
        const { onChange } = setup({ onKeyDown });
        press(screen.getAllByRole('radio')[0], 'b');
        expect(onKeyDown).toHaveBeenCalledTimes(1);
        expect(onChange).not.toHaveBeenCalled();
    });

    it('gives each group its own radio name unless one is set', () => {
        render(
            <>
                <AnswerOptionGroup options={options.slice(0, 1)} />
                <AnswerOptionGroup options={options.slice(0, 1)} />
                <AnswerOptionGroup options={options.slice(0, 1)} name="q3" />
            </>
        );
        const names = screen
            .getAllByRole('radio')
            .map((radio) => radio.getAttribute('name'));
        expect(names[0]).not.toBe(names[1]);
        expect(names[2]).toBe('q3');
    });

    it('forwards the ref, spreads DOM props and renders on the server', () => {
        const ref = React.createRef<HTMLDivElement>();
        render(
            <AnswerOptionGroup
                ref={ref}
                options={options}
                id="question"
                className="custom"
            />
        );
        expect(ref.current).toHaveAttribute('id', 'question');
        expect(ref.current).toHaveClass('custom');
        expect(
            renderToString(
                <AnswerOptionGroup
                    options={options}
                    isSubmitted
                    value={['stack']}
                    correctValues={['stack']}
                />
            )
        ).toContain('Correct');
    });
});
