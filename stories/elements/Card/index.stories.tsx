import React from 'react';
import Button from 'ui/elements/Button';
import Card from 'ui/elements/Card';
import { CardProps } from 'ui/elements/Card/types';
import Chip from 'ui/elements/Chip';
import { Grid } from 'ui/elements/Layout';
import Typography from 'ui/elements/Typography';

export default {
    title: 'Elements/Card',
    component: Card,
};

const SECONDARY_TEXT = 'var(--text-emphasis-secondary-default, #5b6271)';

const CardContent = () => (
    <>
        <Card.Header>
            <Typography variant="heading-sb-h6" as="h3">
                Data structures and algorithms
            </Typography>
            <Chip variant="success">Live</Chip>
        </Card.Header>
        <Card.Body>
            <Typography variant="paragraph-md-p3" color={SECONDARY_TEXT}>
                24 lectures and 18 contests. The next class starts at 7 pm.
            </Typography>
        </Card.Body>
    </>
);

const Template = (args: CardProps) => (
    <div style={{ maxWidth: 360 }}>
        <Card {...args}>
            <CardContent />
        </Card>
    </div>
);

export const Component = Template.bind({});

Component.args = { variant: 'outlined', padding: '16px' };

export const Variants = () => (
    <Grid minColumnWidth="260px">
        <Card variant="outlined">
            <CardContent />
        </Card>
        <Card variant="elevated">
            <CardContent />
        </Card>
        <Card variant="filled">
            <CardContent />
        </Card>
    </Grid>
);

export const Clickable = Template.bind({});

Clickable.args = { onClick: () => {} };

export const Link = Template.bind({});

Link.args = { href: '#course', ariaLabel: 'Open data structures' };

export const ClickableWithNestedAction = () => (
    <div style={{ maxWidth: 360 }}>
        <Card onClick={() => {}} ariaLabel="Open data structures">
            <CardContent />
            <Card.Footer>
                <Button size="small">Join class</Button>
                <Button size="small" variant="tertiary">
                    View notes
                </Button>
            </Card.Footer>
        </Card>
    </div>
);
