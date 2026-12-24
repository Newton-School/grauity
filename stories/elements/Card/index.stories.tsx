import React from 'react';
import { CardProps } from 'ui/elements/Card/types';
import {
    NSAvatar,
    NSAvatarGroup,
    NSButton,
    NSCard,
    NSChip,
    NSGrid,
    NSTypography,
} from 'ui/index';

export default {
    title: 'Elements/NSCard',
    component: NSCard,
};

const SECONDARY_TEXT = 'var(--text-emphasis-secondary-default, #5b6271)';

const CardContent = () => (
    <>
        <NSCard.Header>
            <NSTypography variant="heading-sb-h6" as="h3">
                Website redesign
            </NSTypography>
            <NSChip variant="success">On track</NSChip>
        </NSCard.Header>
        <NSCard.Body>
            <NSTypography variant="paragraph-md-p3" color={SECONDARY_TEXT}>
                12 of 18 tasks are done. The next review is on Friday at 4 pm.
            </NSTypography>
        </NSCard.Body>
    </>
);

const Template = (args: CardProps) => (
    <div style={{ maxWidth: 360 }}>
        <NSCard {...args}>
            <CardContent />
        </NSCard>
    </div>
);

export const Component = Template.bind({});

Component.args = { variant: 'outlined', padding: '16px' };

export const Variants = () => (
    <NSGrid minColumnWidth="260px">
        <NSCard variant="outlined">
            <CardContent />
        </NSCard>
        <NSCard variant="elevated">
            <CardContent />
        </NSCard>
        <NSCard variant="filled">
            <CardContent />
        </NSCard>
    </NSGrid>
);

const COVER =
    'linear-gradient(135deg, var(--brand-500, #0673f9), var(--purple-500, #7b55ee))';

export const Glass = () => (
    <div
        style={{
            maxWidth: 420,
            padding: 32,
            borderRadius: 12,
            background: `radial-gradient(circle at 80% 20%, var(--yellow-400, #feb000), transparent 40%), ${COVER}`,
        }}
    >
        <NSCard variant="glass">
            <CardContent />
        </NSCard>
    </div>
);

export const WithMedia = () => (
    <div style={{ maxWidth: 360 }}>
        <NSCard onClick={() => {}} ariaLabel="Open website redesign">
            <NSCard.Media style={{ height: 140, background: COVER }} />
            <CardContent />
            <NSCard.Footer>
                <NSAvatarGroup size="small" max={3} ariaLabel="Members">
                    <NSAvatar name="Maya Lopez" />
                    <NSAvatar name="Omar Haddad" />
                    <NSAvatar name="Ines Berg" />
                    <NSAvatar name="Theo Park" />
                </NSAvatarGroup>
            </NSCard.Footer>
        </NSCard>
    </div>
);

export const Clickable = Template.bind({});

Clickable.args = { onClick: () => {} };

export const Link = Template.bind({});

Link.args = { href: '#project', ariaLabel: 'Open website redesign' };

export const ClickableWithNestedAction = () => (
    <div style={{ maxWidth: 360 }}>
        <NSCard onClick={() => {}} ariaLabel="Open website redesign">
            <CardContent />
            <NSCard.Footer>
                <NSButton size="small">Open board</NSButton>
                <NSButton size="small" variant="tertiary">
                    Share
                </NSButton>
            </NSCard.Footer>
        </NSCard>
    </div>
);

export const Tilt = () => (
    <NSGrid minColumnWidth="260px">
        <NSCard variant="elevated" shouldTiltOnHover>
            <CardContent />
        </NSCard>
        <NSCard
            variant="elevated"
            shouldTiltOnHover
            onClick={() => {}}
            ariaLabel="Open"
        >
            <CardContent />
        </NSCard>
    </NSGrid>
);
