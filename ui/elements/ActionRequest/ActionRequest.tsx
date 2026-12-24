import React, { forwardRef, useId, useRef } from 'react';

import { useControllableState, useMergedRefs } from '../../../hooks';
import Button, { IconButton } from '../Button';
import Checkbox from '../Form/Checkbox';
import HoldButton from '../HoldButton';
import { IconSlot } from '../Icon';
import IconTile from '../IconTile';
import Spinner from '../Spinner';
import VisuallyHidden from '../VisuallyHidden';
import {
    StyledActionRequest,
    StyledActionRequestActions,
    StyledActionRequestContent,
    StyledActionRequestDescription,
    StyledActionRequestDetail,
    StyledActionRequestDetailLabel,
    StyledActionRequestDetails,
    StyledActionRequestDetailValue,
    StyledActionRequestFooter,
    StyledActionRequestMain,
    StyledActionRequestMark,
    StyledActionRequestRemember,
    StyledActionRequestStatus,
    StyledActionRequestText,
    StyledActionRequestTitle,
} from './ActionRequest.styles';
import { configureActionRequest, useActionRequestSlot } from './config';
import { ACTION_REQUEST_LABELS, ACTION_REQUEST_STATUSES } from './constants';
import { ActionRequestProps } from './types';

const ActionRequest = forwardRef<HTMLDivElement, ActionRequestProps>(
    (props, ref) => {
        const {
            title,
            description,
            icon = 'shield-check',
            color = 'brand',
            status = 'pending',
            resolution,
            details,
            children,
            approveMode = 'click',
            holdDuration,
            onApprove,
            onDeny,
            onEdit,
            showRemember = false,
            isRemembered: isRememberedProp,
            defaultRemembered = false,
            onRememberChange,
            isDisabled = false,
            isCollapsible = true,
            isExpanded: isExpandedProp,
            defaultExpanded = false,
            onToggle,
            statuses,
            labels,
            renderActions,
            iconPosition = 'left',
            iconAlign = 'center',
            ...rest
        } = props;
        const slot = useActionRequestSlot();
        const texts = {
            ...ACTION_REQUEST_LABELS,
            ...labels,
            status: { ...ACTION_REQUEST_LABELS.status, ...labels?.status },
        };
        const id = useId();
        const rootRef = useRef<HTMLDivElement>(null);
        const mergedRef = useMergedRefs(rootRef, ref);
        const [isRemembered, setIsRemembered] = useControllableState(
            isRememberedProp,
            defaultRemembered,
            onRememberChange
        );
        const [isExpanded, setIsExpanded] = useControllableState(
            isExpandedProp,
            defaultExpanded,
            onToggle
        );

        const isPending = status === 'pending';
        const hasContent = !!children || !!details?.length;
        const canCollapse = isCollapsible && !isPending && hasContent;
        const isContentVisible = hasContent && (!canCollapse || isExpanded);
        const isCompact = !isPending;
        const decision = { shouldRemember: isRemembered };

        const decide = (
            handler: ActionRequestProps['onApprove'] | undefined
        ) => {
            rootRef.current?.focus({ preventScroll: true });
            handler?.(decision);
        };
        const approve = () => decide(onApprove);
        const deny = () => decide(onDeny);

        const approveProps = {
            size: 'small' as const,
            color: color === 'error' ? ('error' as const) : ('brand' as const),
            disabled: isDisabled,
        };

        const statusIcon = statuses?.[status]?.icon;
        const statusConfig = {
            ...ACTION_REQUEST_STATUSES[status],
            ...statuses?.[status],
        };
        const statusColor = statusConfig.color;

        const renderMark = () => {
            if (isPending) {
                return (
                    <IconTile
                        icon={statusIcon === undefined ? icon : statusIcon}
                        color={statuses?.pending?.color ?? color}
                    />
                );
            }
            if (status === 'running' && statusIcon === undefined) {
                return <Spinner size="medium" label={null} />;
            }
            if (!statusConfig.icon) {
                return null;
            }
            return (
                <StyledActionRequestMark {...slot('mark')} $color={statusColor}>
                    <IconSlot
                        icon={statusConfig.icon}
                        size="14"
                        color="currentColor"
                    />
                </StyledActionRequestMark>
            );
        };

        return (
            <StyledActionRequest
                {...slot('root')}
                role="group"
                aria-labelledby={`${id}-title`}
                aria-describedby={
                    description && isPending ? `${id}-text` : undefined
                }
                {...rest}
                ref={mergedRef}
                tabIndex={-1}
                data-status={status}
                $isPending={isPending}
            >
                <StyledActionRequestMain
                    {...slot('main')}
                    $isCompact={isCompact}
                    $iconPosition={isPending ? iconPosition : 'left'}
                    $iconAlign={isPending ? iconAlign : 'center'}
                >
                    {renderMark()}
                    <StyledActionRequestText {...slot('text')}>
                        <StyledActionRequestTitle
                            {...slot('title')}
                            id={`${id}-title`}
                        >
                            {title}
                        </StyledActionRequestTitle>
                        {description && isPending && (
                            <StyledActionRequestDescription
                                {...slot('description')}
                                id={`${id}-text`}
                            >
                                {description}
                            </StyledActionRequestDescription>
                        )}
                    </StyledActionRequestText>
                    {!isPending && (
                        <StyledActionRequestStatus
                            {...slot('status')}
                            $color={statusColor}
                        >
                            {resolution ?? texts.status[status]}
                        </StyledActionRequestStatus>
                    )}
                    {canCollapse && (
                        <IconButton
                            icon={isExpanded ? 'chevron-up' : 'chevron-down'}
                            iconSize="16"
                            size="extra-small"
                            variant="tertiary"
                            color="neutral"
                            ariaLabel={
                                isExpanded
                                    ? texts.hideDetails
                                    : texts.showDetails
                            }
                            aria-expanded={isExpanded}
                            onClick={() => setIsExpanded(!isExpanded)}
                        />
                    )}
                </StyledActionRequestMain>
                {isContentVisible && (
                    <StyledActionRequestContent {...slot('content')}>
                        {details?.length > 0 && (
                            <StyledActionRequestDetails {...slot('details')}>
                                {details.map((detail, index) => (
                                    <StyledActionRequestDetail
                                        {...slot('detail')}
                                        key={detail.id ?? `detail-${index + 1}`}
                                    >
                                        <StyledActionRequestDetailLabel
                                            {...slot('detailLabel')}
                                        >
                                            {detail.label}
                                        </StyledActionRequestDetailLabel>
                                        <StyledActionRequestDetailValue
                                            {...slot('detailValue')}
                                        >
                                            {detail.value}
                                        </StyledActionRequestDetailValue>
                                    </StyledActionRequestDetail>
                                ))}
                            </StyledActionRequestDetails>
                        )}
                        {children}
                    </StyledActionRequestContent>
                )}
                {isPending && (
                    <StyledActionRequestFooter {...slot('footer')}>
                        {showRemember && (
                            <StyledActionRequestRemember {...slot('remember')}>
                                <Checkbox
                                    name={`${id}-remember`}
                                    label={texts.remember}
                                    isChecked={isRemembered}
                                    isDisabled={isDisabled}
                                    onChange={(event) =>
                                        setIsRemembered(event.target.checked)
                                    }
                                />
                            </StyledActionRequestRemember>
                        )}
                        <StyledActionRequestActions {...slot('actions')}>
                            {renderActions ? (
                                renderActions({
                                    status,
                                    shouldRemember: isRemembered,
                                    approve,
                                    deny,
                                })
                            ) : (
                                <>
                                    {onEdit && (
                                        <Button
                                            variant="text"
                                            color="neutral"
                                            size="small"
                                            disabled={isDisabled}
                                            onClick={onEdit}
                                        >
                                            {texts.edit}
                                        </Button>
                                    )}
                                    <Button
                                        variant="secondary"
                                        color="neutral"
                                        size="small"
                                        disabled={isDisabled}
                                        onClick={deny}
                                    >
                                        {texts.deny}
                                    </Button>
                                    {approveMode === 'hold' ? (
                                        <HoldButton
                                            {...approveProps}
                                            holdDuration={holdDuration}
                                            onConfirm={approve}
                                        >
                                            {texts.approve}
                                        </HoldButton>
                                    ) : (
                                        <Button
                                            {...approveProps}
                                            onClick={approve}
                                        >
                                            {texts.approve}
                                        </Button>
                                    )}
                                </>
                            )}
                        </StyledActionRequestActions>
                    </StyledActionRequestFooter>
                )}
                <VisuallyHidden role="status">
                    {isPending ? '' : texts.status[status]}
                </VisuallyHidden>
            </StyledActionRequest>
        );
    }
);

ActionRequest.displayName = 'NSActionRequest';

export default configureActionRequest(ActionRequest);
