import React from 'react';

import { type SlotProps } from '../../config';
import { ComponentColor, IconPlacementProps } from '../../foundations';
import { IconValue } from '../Icon';
import { type ActionRequestSlot } from './config';

export type ActionRequestStatus =
    | 'pending'
    | 'running'
    | 'approved'
    | 'denied'
    | 'failed';

export type ActionRequestApproveMode = 'click' | 'hold';

export interface ActionRequestDetail {
    id?: string | number;
    label: React.ReactNode;
    value: React.ReactNode;
}

export interface ActionRequestLabels {
    approve: string;
    deny: string;
    edit: string;
    remember: string;
    showDetails: string;
    hideDetails: string;
    status: Record<ActionRequestStatus, string>;
}

export interface ActionRequestDecision {
    shouldRemember: boolean;
}

export interface ActionRequestActionsContext {
    status: ActionRequestStatus;
    shouldRemember: boolean;
    approve: () => void;
    deny: () => void;
}

export interface ActionRequestStatusConfig {
    icon: IconValue;
    color: ComponentColor;
}

export interface ActionRequestProps
    extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title' | 'color'>,
        IconPlacementProps,
        SlotProps<ActionRequestSlot> {
    title: React.ReactNode;
    description?: React.ReactNode;
    icon?: IconValue;
    color?: ComponentColor;
    status?: ActionRequestStatus;
    resolution?: React.ReactNode;
    details?: ActionRequestDetail[];
    children?: React.ReactNode;
    approveMode?: ActionRequestApproveMode;
    holdDuration?: number;
    onApprove?: (decision: ActionRequestDecision) => void;
    onDeny?: (decision: ActionRequestDecision) => void;
    onEdit?: () => void;
    showRemember?: boolean;
    isRemembered?: boolean;
    defaultRemembered?: boolean;
    onRememberChange?: (isRemembered: boolean) => void;
    isDisabled?: boolean;
    isCollapsible?: boolean;
    isExpanded?: boolean;
    defaultExpanded?: boolean;
    onToggle?: (isExpanded: boolean) => void;
    statuses?: Partial<
        Record<ActionRequestStatus, Partial<ActionRequestStatusConfig>>
    >;
    labels?: Partial<Omit<ActionRequestLabels, 'status'>> & {
        status?: Partial<ActionRequestLabels['status']>;
    };
    renderActions?: (context: ActionRequestActionsContext) => React.ReactNode;
}
