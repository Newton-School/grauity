import React from 'react';

export interface PageHeaderProps
    extends Omit<React.HTMLAttributes<HTMLElement>, 'title' | 'children'> {
    title: React.ReactNode;
    description?: React.ReactNode;
    breadcrumb?: React.ReactNode;
    status?: React.ReactNode;
    actions?: React.ReactNode;
    tabs?: React.ReactNode;
    headingLevel?: 1 | 2 | 3 | 4 | 5 | 6;
}
