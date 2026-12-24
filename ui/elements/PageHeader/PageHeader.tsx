import React, { forwardRef } from 'react';

import { configurePageHeader, usePageHeaderSlot } from './config';
import {
    StyledPageHeader,
    StyledPageHeaderActions,
    StyledPageHeaderDescription,
    StyledPageHeaderHeading,
    StyledPageHeaderIntro,
    StyledPageHeaderMain,
    StyledPageHeaderMeta,
    StyledPageHeaderTabs,
    StyledPageHeaderText,
    StyledPageHeaderTitle,
} from './PageHeader.styles';
import { PageHeaderProps } from './types';

const PageHeader = forwardRef<HTMLElement, PageHeaderProps>((props, ref) => {
    const {
        title,
        description,
        leading,
        meta,
        breadcrumb,
        status,
        actions,
        tabs,
        size = 'medium',
        showDivider = false,
        headingLevel = 1,
        ...rest
    } = props;
    const slot = usePageHeaderSlot();

    return (
        <StyledPageHeader
            {...slot('root')}
            {...rest}
            ref={ref}
            $showDivider={showDivider}
        >
            {breadcrumb}
            <StyledPageHeaderMain {...slot('main')}>
                <StyledPageHeaderIntro {...slot('intro')}>
                    {leading}
                    <StyledPageHeaderText {...slot('text')}>
                        <StyledPageHeaderTitle {...slot('title')}>
                            <StyledPageHeaderHeading
                                {...slot('heading')}
                                as={`h${headingLevel}`}
                                $size={size}
                            >
                                {title}
                            </StyledPageHeaderHeading>
                            {status}
                        </StyledPageHeaderTitle>
                        {description && (
                            <StyledPageHeaderDescription
                                {...slot('description')}
                            >
                                {description}
                            </StyledPageHeaderDescription>
                        )}
                        {meta && (
                            <StyledPageHeaderMeta {...slot('meta')}>
                                {meta}
                            </StyledPageHeaderMeta>
                        )}
                    </StyledPageHeaderText>
                </StyledPageHeaderIntro>
                {actions && (
                    <StyledPageHeaderActions {...slot('actions')}>
                        {actions}
                    </StyledPageHeaderActions>
                )}
            </StyledPageHeaderMain>
            {tabs && (
                <StyledPageHeaderTabs {...slot('tabs')}>
                    {tabs}
                </StyledPageHeaderTabs>
            )}
        </StyledPageHeader>
    );
});

PageHeader.displayName = 'NSPageHeader';

export default configurePageHeader(PageHeader);
