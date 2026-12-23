import React from 'react';

export type TestCaseStatus =
    | 'passed'
    | 'failed'
    | 'running'
    | 'hidden'
    | 'error';

export interface TestCase {
    id: string | number;
    status: TestCaseStatus;
    name?: string;
    input?: string;
    expectedOutput?: string;
    actualOutput?: string;
    errorMessage?: string;
    runtime?: string;
    memory?: string;
}

export interface TestCaseListProps
    extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
    testCases: TestCase[];
    title?: string;
    expandedIds?: TestCase['id'][];
    defaultExpandedIds?: TestCase['id'][];
    onExpandedChange?: (expandedIds: TestCase['id'][]) => void;
    emptyMessage?: React.ReactNode;
}

export interface TestCaseRowProps {
    testCase: TestCase;
    name: string;
    isExpanded: boolean;
    onToggle: () => void;
}

export interface ConsoleOutputProps
    extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
    stdout?: string;
    stderr?: string;
    title?: string;
    emptyMessage?: React.ReactNode;
}
