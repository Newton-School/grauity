import React, { forwardRef } from 'react';

import { useControllableState } from '../../../hooks';
import VisuallyHidden from '../VisuallyHidden';
import {
    StyledCount,
    StyledEmpty,
    StyledRows,
    StyledSummary,
    StyledTestCaseList,
    StyledTitle,
} from './TestCaseList.styles';
import TestCaseRow from './TestCaseRow';
import { TestCase, TestCaseListProps } from './types';
import { getSummary } from './utils';

const TestCaseList = forwardRef<HTMLDivElement, TestCaseListProps>(
    (props, ref) => {
        const {
            testCases,
            title = 'Test cases',
            expandedIds: expandedIdsProp,
            defaultExpandedIds = [],
            onExpandedChange,
            emptyMessage = 'No test cases yet',
            ...rest
        } = props;

        const [expandedIds, setExpandedIds] = useControllableState(
            expandedIdsProp,
            defaultExpandedIds,
            onExpandedChange
        );

        const hasTestCases = testCases?.length > 0;
        const summary = getSummary(testCases ?? []);

        const handleToggle = (id: TestCase['id']) => {
            setExpandedIds(
                expandedIds.includes(id)
                    ? expandedIds.filter((expandedId) => expandedId !== id)
                    : expandedIds.concat(id)
            );
        };

        return (
            <StyledTestCaseList {...rest} ref={ref}>
                <StyledSummary>
                    <StyledTitle>{title}</StyledTitle>
                    {hasTestCases && (
                        <StyledCount>
                            {summary.text}
                            {summary.isRunning && `, ${summary.runningText}`}
                        </StyledCount>
                    )}
                </StyledSummary>
                <VisuallyHidden role="status">
                    {hasTestCases && !summary.isRunning ? summary.text : ''}
                </VisuallyHidden>
                {hasTestCases ? (
                    <StyledRows aria-label={title}>
                        {testCases.map((testCase, index) => (
                            <TestCaseRow
                                key={testCase.id}
                                testCase={testCase}
                                name={testCase.name ?? `Test case ${index + 1}`}
                                isExpanded={expandedIds.includes(testCase.id)}
                                onToggle={() => handleToggle(testCase.id)}
                            />
                        ))}
                    </StyledRows>
                ) : (
                    <StyledEmpty>{emptyMessage}</StyledEmpty>
                )}
            </StyledTestCaseList>
        );
    }
);

TestCaseList.displayName = 'TestCaseList';

export default TestCaseList;
