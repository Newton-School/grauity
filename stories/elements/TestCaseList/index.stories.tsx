import React from 'react';
import TestCaseList, {
    ConsoleOutput,
    ConsoleOutputProps,
    TestCase,
    TestCaseListProps,
} from 'ui/elements/TestCaseList';

export default {
    title: 'Elements/TestCaseList',
    component: TestCaseList,
    subcomponents: { ConsoleOutput },
};

const Template = (args: TestCaseListProps) => (
    <div style={{ maxWidth: 640 }}>
        <TestCaseList {...args} />
    </div>
);

const testCases: TestCase[] = [
    {
        id: 1,
        status: 'passed',
        input: 'nums = [2, 7, 11, 15]\ntarget = 9',
        expectedOutput: '[0, 1]',
        actualOutput: '[0, 1]',
        runtime: '12 ms',
        memory: '9.8 MB',
    },
    {
        id: 2,
        status: 'failed',
        input: 'nums = [3, 2, 4]\ntarget = 6',
        expectedOutput: '[1, 2]',
        actualOutput: '[0, 0]',
        runtime: '10 ms',
        memory: '9.8 MB',
    },
    {
        id: 3,
        status: 'error',
        name: 'Test case 3: empty list',
        input: 'nums = []\ntarget = 0',
        errorMessage: 'IndexError: list index out of range on line 4',
    },
    { id: 4, status: 'hidden', name: 'Hidden test 4' },
    { id: 5, status: 'passed', name: 'Hidden test 5', runtime: '31 ms' },
];

export const Component = Template.bind({});

Component.args = { testCases, defaultExpandedIds: [2] };

export const Running = Template.bind({});

Running.args = {
    testCases: testCases.map((testCase, index) => ({
        id: testCase.id,
        status: index < 2 ? 'passed' : 'running',
    })),
};

export const Empty = Template.bind({});

Empty.args = { testCases: [], emptyMessage: 'Run your code to see results' };

const ConsoleTemplate = (args: ConsoleOutputProps) => (
    <div style={{ maxWidth: 640 }}>
        <ConsoleOutput {...args} />
    </div>
);

export const Console = ConsoleTemplate.bind({});

Console.args = { stdout: 'Checking 4 numbers\nPair found: 0, 1' };

export const ConsoleWithErrors = ConsoleTemplate.bind({});

ConsoleWithErrors.args = {
    stdout: 'Checking 0 numbers',
    stderr: 'Traceback (most recent call last):\n  File "main.py", line 4, in two_sum\nIndexError: list index out of range',
};

export const ConsoleEmpty = ConsoleTemplate.bind({});

ConsoleEmpty.args = {};
