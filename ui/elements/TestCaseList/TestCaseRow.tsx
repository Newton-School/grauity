import React, { useId } from 'react';

import { Icon } from '../Icon';
import { TEST_CASE_STATUS } from './constants';
import {
    StyledChevron,
    StyledCode,
    StyledDetailLabel,
    StyledHeader,
    StyledMeta,
    StyledName,
    StyledNoOutput,
    StyledPanel,
    StyledRow,
    StyledStatusIcon,
    StyledStatusText,
    StyledToggle,
} from './TestCaseList.styles';
import { TestCaseRowProps } from './types';
import { getDetails } from './utils';

const TestCaseRow = ({
    testCase,
    name,
    isExpanded,
    onToggle,
}: TestCaseRowProps) => {
    const panelId = useId();
    const { icon, color, text } = TEST_CASE_STATUS[testCase.status];
    const details = getDetails(testCase);

    const header = (
        <>
            <StyledStatusIcon $isRunning={testCase.status === 'running'}>
                <Icon name={icon} size="20" color={color} />
            </StyledStatusIcon>
            <StyledName>{name}</StyledName>
            {testCase.runtime && <StyledMeta>{testCase.runtime}</StyledMeta>}
            {testCase.memory && <StyledMeta>{testCase.memory}</StyledMeta>}
            <StyledStatusText>{text}</StyledStatusText>
        </>
    );

    if (details.length === 0) {
        return (
            <StyledRow>
                <StyledHeader>{header}</StyledHeader>
            </StyledRow>
        );
    }

    return (
        <StyledRow>
            <StyledToggle
                type="button"
                aria-expanded={isExpanded}
                aria-controls={isExpanded ? panelId : undefined}
                onClick={onToggle}
            >
                {header}
                <StyledChevron $isOpen={isExpanded}>
                    <Icon name="chevron-down" size="16" color="currentColor" />
                </StyledChevron>
            </StyledToggle>
            {isExpanded && (
                <StyledPanel id={panelId}>
                    {details.map((detail) => (
                        <div key={detail.label}>
                            <StyledDetailLabel>
                                {detail.label}
                            </StyledDetailLabel>
                            {detail.text === '' ? (
                                <StyledNoOutput>Empty</StyledNoOutput>
                            ) : (
                                <StyledCode
                                    aria-label={`${detail.label}, ${name}`}
                                >
                                    {detail.text}
                                </StyledCode>
                            )}
                        </div>
                    ))}
                </StyledPanel>
            )}
        </StyledRow>
    );
};

export default TestCaseRow;
