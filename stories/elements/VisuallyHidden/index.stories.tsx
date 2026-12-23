import React from 'react';
import Typography from 'ui/elements/Typography';
import VisuallyHidden from 'ui/elements/VisuallyHidden';

export default {
    title: 'Elements/VisuallyHidden',
    component: VisuallyHidden,
};

export const Component = () => (
    <Typography variant="paragraph-md-p2">
        4.5
        <VisuallyHidden> out of 5 stars</VisuallyHidden>
    </Typography>
);

export const SkipLink = () => (
    <>
        <VisuallyHidden as="a" href="#main" isFocusable>
            Skip to content
        </VisuallyHidden>
        <main id="main">
            <Typography variant="paragraph-md-p2">
                Press Tab to show the skip link.
            </Typography>
        </main>
    </>
);
