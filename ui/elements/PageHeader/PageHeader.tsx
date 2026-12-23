import React, { forwardRef } from 'react';

import Typography from '../Typography';
import {
    StyledPageHeader,
    StyledPageHeaderActions,
    StyledPageHeaderMain,
    StyledPageHeaderText,
    StyledPageHeaderTitle,
} from './PageHeader.styles';
import { PageHeaderProps } from './types';

const PageHeader = forwardRef<HTMLElement, PageHeaderProps>((props, ref) => {
    const {
        title,
        description,
        breadcrumb,
        status,
        actions,
        tabs,
        headingLevel = 1,
        ...rest
    } = props;

    return (
        <StyledPageHeader {...rest} ref={ref}>
            {breadcrumb}
            <StyledPageHeaderMain>
                <StyledPageHeaderText>
                    <StyledPageHeaderTitle>
                        <Typography
                            as={`h${headingLevel}`}
                            variant="heading-sb-h3"
                            color="var(--text-emphasis-primary-default, #16191d)"
                        >
                            {title}
                        </Typography>
                        {status}
                    </StyledPageHeaderTitle>
                    {description && (
                        <Typography
                            as="div"
                            variant="paragraph-md-p3"
                            color="var(--text-emphasis-secondary-default, #5b6271)"
                        >
                            {description}
                        </Typography>
                    )}
                </StyledPageHeaderText>
                {actions && (
                    <StyledPageHeaderActions>{actions}</StyledPageHeaderActions>
                )}
            </StyledPageHeaderMain>
            {tabs}
        </StyledPageHeader>
    );
});

PageHeader.displayName = 'PageHeader';

export default PageHeader;
