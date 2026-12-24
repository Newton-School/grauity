import React from 'react';

import { IconSlot, IconValue } from '../Icon';
import { useTextDiffSlot } from './config';
import {
    StyledTextDiffAction,
    StyledTextDiffChange,
    StyledTextDiffChangeActions,
    StyledTextDiffLines,
    StyledTextDiffSettled,
} from './TextDiff.styles';
import TextDiffLines from './TextDiffLines';
import TextDiffMark from './TextDiffMark';
import {
    TextDiffDecision,
    TextDiffGranularity,
    TextDiffLabels,
    TextDiffSegment,
} from './types';
import { splitOuterSpace } from './utils';

interface TextDiffChangeProps {
    segment: TextDiffSegment;
    granularity: TextDiffGranularity;
    decision?: TextDiffDecision;
    hasActions: boolean;
    isDisabled: boolean;
    acceptIcon: IconValue;
    rejectIcon: IconValue;
    undoIcon: IconValue;
    labels: TextDiffLabels;
    onDecide: (index: number, decision?: TextDiffDecision) => void;
}

const TextDiffChange = ({
    segment,
    granularity,
    decision,
    hasActions,
    isDisabled,
    acceptIcon,
    rejectIcon,
    undoIcon,
    labels,
    onDecide,
}: TextDiffChangeProps) => {
    const slot = useTextDiffSlot();
    const { index, removed, added } = segment;
    const position = index + 1;
    const isLine = granularity === 'line';
    const settledText = decision === 'accepted' ? added : removed;

    const renderAction = (
        next: TextDiffDecision | undefined,
        icon: IconValue,
        label: string,
        color: 'success' | 'error' | 'neutral'
    ) => (
        <StyledTextDiffAction
            type="button"
            aria-label={label}
            title={label}
            disabled={isDisabled}
            data-change={index}
            onClick={() => onDecide(index, next)}
            $color={color}
        >
            <IconSlot icon={icon} size="14" color="currentColor" />
        </StyledTextDiffAction>
    );

    const actions = hasActions && (
        <StyledTextDiffChangeActions
            {...slot('changeActions')}
            $isFloating={isLine}
        >
            {decision ? (
                renderAction(
                    undefined,
                    undoIcon,
                    labels.undo(position),
                    'neutral'
                )
            ) : (
                <>
                    {renderAction(
                        'accepted',
                        acceptIcon,
                        labels.accept(position),
                        'success'
                    )}
                    {renderAction(
                        'rejected',
                        rejectIcon,
                        labels.reject(position),
                        'error'
                    )}
                </>
            )}
        </StyledTextDiffChangeActions>
    );

    if (isLine) {
        return (
            <StyledTextDiffLines {...slot('change')} data-decision={decision}>
                {decision ? (
                    <TextDiffLines type="same" text={settledText} />
                ) : (
                    <>
                        <TextDiffLines
                            type="removed"
                            text={removed}
                            label={labels.removed}
                        />
                        <TextDiffLines
                            type="added"
                            text={added}
                            label={labels.added}
                        />
                    </>
                )}
                {actions}
            </StyledTextDiffLines>
        );
    }

    const [before, content, after] = splitOuterSpace(settledText);

    return (
        <StyledTextDiffChange {...slot('change')} data-decision={decision}>
            {decision ? (
                <>
                    {before}
                    <StyledTextDiffSettled $decision={decision}>
                        {content}
                    </StyledTextDiffSettled>
                    {actions}
                    {after}
                </>
            ) : (
                <>
                    {removed && (
                        <TextDiffMark
                            type="removed"
                            text={removed}
                            label={labels.removed}
                        >
                            {!added && actions}
                        </TextDiffMark>
                    )}
                    {added && (
                        <TextDiffMark
                            type="added"
                            text={added}
                            label={labels.added}
                        >
                            {actions}
                        </TextDiffMark>
                    )}
                </>
            )}
        </StyledTextDiffChange>
    );
};

export default TextDiffChange;
