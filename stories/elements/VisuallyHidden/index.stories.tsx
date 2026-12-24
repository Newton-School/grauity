import React from 'react';
import { NSTypography, NSVisuallyHidden } from 'ui/index';

export default {
    title: 'Elements/NSVisuallyHidden',
    component: NSVisuallyHidden,
};

export const Component = () => (
    <NSTypography variant="paragraph-md-p2">
        4.5
        <NSVisuallyHidden> out of 5 stars</NSVisuallyHidden>
    </NSTypography>
);

export const SkipLink = () => (
    <>
        <NSVisuallyHidden as="a" href="#main" isFocusable>
            Skip to content
        </NSVisuallyHidden>
        <main id="main">
            <NSTypography variant="paragraph-md-p2">
                Press Tab to show the skip link.
            </NSTypography>
        </main>
    </>
);
