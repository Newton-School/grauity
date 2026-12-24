import React, { useId } from 'react';

import Chip from '../Chip';
import { IconSlot } from '../Icon';
import VisuallyHidden from '../VisuallyHidden';
import { useStatusListSlot } from './config';
import {
    StyledStatusCode,
    StyledStatusDescription,
    StyledStatusDetail,
    StyledStatusDetailLabel,
    StyledStatusDetails,
    StyledStatusDetailValue,
    StyledStatusEmptyDetail,
    StyledStatusExpand,
    StyledStatusExpandSpace,
    StyledStatusItemTitle,
    StyledStatusMark,
    StyledStatusMeta,
    StyledStatusPanel,
    StyledStatusRow,
    StyledStatusRowHeader,
    StyledStatusSuffix,
    StyledStatusText,
    StyledStatusToggle,
} from './StatusList.styles';
import { StatusListDetail, StatusListRowProps } from './types';
import { hasDetails } from './utils';

const isEmptyValue = (value: React.ReactNode) =>
    value === '' || value === null || value === undefined;

const StatusListRow = ({
    item,
    config,
    isExpanded,
    hasExpandSpace,
    onToggle,
    showStatusLabel,
    expandIcon,
    emptyDetailLabel,
}: StatusListRowProps) => {
    const slot = useStatusListSlot();

    const id = useId();
    const { status, title, description, meta, suffix, details, content } = item;
    const canExpand = hasDetails(item);

    const renderValue = (
        { value, isCode, color }: StatusListDetail,
        labelId: string
    ) => {
        if (isEmptyValue(value)) {
            return (
                <StyledStatusEmptyDetail {...slot('emptyDetail')}>
                    {emptyDetailLabel}
                </StyledStatusEmptyDetail>
            );
        }
        return isCode ? (
            <StyledStatusCode
                {...slot('code')}
                role="region"
                tabIndex={0}
                aria-labelledby={`${labelId} ${id}-title`}
                $color={color}
            >
                {value}
            </StyledStatusCode>
        ) : (
            value
        );
    };

    const labelledBy = [
        `${id}-title`,
        description && `${id}-description`,
        meta && `${id}-meta`,
        `${id}-label`,
    ]
        .filter(Boolean)
        .join(' ');

    const header = (
        <>
            <StyledStatusMark
                {...slot('mark')}
                $color={config.color}
                $status={status}
            >
                <IconSlot
                    icon={config.icon}
                    size="14"
                    color="currentColor"
                    isDrawn
                />
            </StyledStatusMark>
            <StyledStatusText {...slot('text')}>
                <StyledStatusItemTitle
                    {...slot('itemTitle')}
                    id={`${id}-title`}
                >
                    {title}
                </StyledStatusItemTitle>
                {description && (
                    <StyledStatusDescription
                        {...slot('description')}
                        id={`${id}-description`}
                    >
                        {description}
                    </StyledStatusDescription>
                )}
            </StyledStatusText>
            {meta && (
                <StyledStatusMeta {...slot('meta')} id={`${id}-meta`}>
                    {meta}
                </StyledStatusMeta>
            )}
            {showStatusLabel ? (
                <Chip
                    {...slot('label')}
                    id={`${id}-label`}
                    as="span"
                    variant={config.color}
                >
                    {config.label}
                </Chip>
            ) : (
                <VisuallyHidden id={`${id}-label`}>
                    {config.label}
                </VisuallyHidden>
            )}
            {suffix && (
                <StyledStatusSuffix {...slot('suffix')}>
                    {suffix}
                </StyledStatusSuffix>
            )}
        </>
    );

    if (!canExpand) {
        return (
            <StyledStatusRow {...slot('row')} data-status={status}>
                <StyledStatusRowHeader {...slot('rowHeader')}>
                    {header}
                    {hasExpandSpace && (
                        <StyledStatusExpandSpace {...slot('expandSpace')} />
                    )}
                </StyledStatusRowHeader>
            </StyledStatusRow>
        );
    }

    return (
        <StyledStatusRow {...slot('row')} data-status={status}>
            <StyledStatusRowHeader {...slot('rowHeader')} $isInteractive>
                <StyledStatusToggle
                    {...slot('toggle')}
                    type="button"
                    aria-labelledby={labelledBy}
                    aria-expanded={isExpanded}
                    aria-controls={isExpanded ? `${id}-panel` : undefined}
                    onClick={onToggle}
                />
                {header}
                <StyledStatusExpand {...slot('expand')} $isOpen={isExpanded}>
                    <IconSlot
                        icon={expandIcon}
                        size="16"
                        color="currentColor"
                    />
                </StyledStatusExpand>
            </StyledStatusRowHeader>
            {isExpanded && (
                <StyledStatusPanel {...slot('panel')} id={`${id}-panel`}>
                    {details?.length > 0 && (
                        <StyledStatusDetails {...slot('details')}>
                            {details.map((detail, index) => {
                                const labelId = `${id}-detail-${index + 1}`;
                                return (
                                    <StyledStatusDetail
                                        {...slot('detail')}
                                        key={labelId}
                                    >
                                        <StyledStatusDetailLabel
                                            {...slot('detailLabel')}
                                            id={labelId}
                                        >
                                            {detail.label}
                                        </StyledStatusDetailLabel>
                                        <StyledStatusDetailValue
                                            {...slot('detailValue')}
                                            $color={detail.color}
                                        >
                                            {renderValue(detail, labelId)}
                                        </StyledStatusDetailValue>
                                    </StyledStatusDetail>
                                );
                            })}
                        </StyledStatusDetails>
                    )}
                    {content}
                </StyledStatusPanel>
            )}
        </StyledStatusRow>
    );
};

export default StatusListRow;
