import { TestCase, TestCaseStatus } from './types';

const countByStatus = (testCases: TestCase[], status: TestCaseStatus) =>
    testCases.filter((testCase) => testCase.status === status).length;

export const getSummary = (testCases: TestCase[]) => {
    const running = countByStatus(testCases, 'running');
    const passed = countByStatus(testCases, 'passed');
    return {
        isRunning: running > 0,
        text: `${passed} of ${testCases.length} passed`,
        runningText: `${running} running`,
    };
};

export const getDetails = (testCase: TestCase) =>
    [
        { label: 'Input', text: testCase.input },
        { label: 'Expected output', text: testCase.expectedOutput },
        { label: 'Your output', text: testCase.actualOutput },
        { label: 'Error', text: testCase.errorMessage },
    ].filter(({ text }) => typeof text === 'string');
