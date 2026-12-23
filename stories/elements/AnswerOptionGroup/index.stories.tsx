import React from 'react';
import AnswerOptionGroup, {
    AnswerOption,
    AnswerOptionGroupProps,
} from 'ui/elements/AnswerOptionGroup';

export default {
    title: 'Elements/AnswerOptionGroup',
    component: AnswerOptionGroup,
};

const Template = (args: AnswerOptionGroupProps) => (
    <div style={{ maxWidth: 640 }}>
        <AnswerOptionGroup {...args} />
    </div>
);

const options: AnswerOption[] = [
    { value: 'n', content: 'O(n)' },
    { value: 'log', content: 'O(log n)' },
    { value: 'nlog', content: 'O(n log n)' },
    { value: 'square', content: 'O(n²)' },
];

const codeOptions: AnswerOption[] = [
    { value: 'push', content: <pre>items.push(4)</pre> },
    { value: 'spread', content: <pre>const next = [...items, 4]</pre> },
    { value: 'concat', content: <pre>const next = items.concat(4)</pre> },
    { value: 'index', content: <pre>items[items.length] = 4</pre> },
];

const singleArgs: AnswerOptionGroupProps = {
    label: 'What is the time complexity of a binary search?',
    options,
};

const multipleArgs: AnswerOptionGroupProps = {
    label: 'Which lines do not change the original array?',
    options: codeOptions,
    isMultiple: true,
};

const explanation =
    'Each step removes half of the remaining items, so the number of steps grows with log n.';

export const Component = Template.bind({});

Component.args = { ...singleArgs };

export const Selected = Template.bind({});

Selected.args = { ...singleArgs, defaultValue: ['log'] };

export const CorrectAnswer = Template.bind({});

CorrectAnswer.args = {
    ...singleArgs,
    value: ['log'],
    correctValues: ['log'],
    isSubmitted: true,
    explanation,
};

export const IncorrectAnswer = Template.bind({});

IncorrectAnswer.args = {
    ...singleArgs,
    value: ['n'],
    correctValues: ['log'],
    isSubmitted: true,
    explanation,
};

export const MultipleAnswers = Template.bind({});

MultipleAnswers.args = { ...multipleArgs, defaultValue: ['spread'] };

export const MultipleAnswersWithResults = Template.bind({});

MultipleAnswersWithResults.args = {
    ...multipleArgs,
    value: ['spread', 'push'],
    correctValues: ['spread', 'concat'],
    isSubmitted: true,
};

export const Locked = Template.bind({});

Locked.args = { ...singleArgs, value: ['log'], isLocked: true };

export const Disabled = Template.bind({});

Disabled.args = { ...singleArgs, isDisabled: true };
