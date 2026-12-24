import React from 'react';
import {
    NSButton,
    NSCard,
    NSChip,
    NSConfigProvider,
    NSGrid,
    NSInline,
    NSProgressBar,
    NSSegmentedControl,
    NSStack,
    NSSwitch,
    NSTypography,
} from 'ui/index';

type ConfigProviderProps = React.ComponentProps<typeof NSConfigProvider>;

export default {
    title: 'Elements/NSConfigProvider',
    component: NSConfigProvider,
};

const Sample = ({ title }: { title: string }) => (
    <NSCard>
        <NSCard.Header>
            <NSTypography variant="heading-sb-h6" as="h3">
                {title}
            </NSTypography>
            <NSChip variant="success">Active</NSChip>
        </NSCard.Header>
        <NSCard.Body>
            <NSStack gap="16px">
                <NSProgressBar label="Storage" value={68} />
                <NSSegmentedControl
                    ariaLabel="Period"
                    options={[
                        { value: 'day', label: 'Day' },
                        { value: 'week', label: 'Week' },
                    ]}
                    defaultValue="week"
                />
                <NSSwitch label="Send a weekly report" defaultChecked />
            </NSStack>
        </NSCard.Body>
        <NSCard.Footer>
            <NSInline>
                <NSButton>Save</NSButton>
                <NSButton variant="secondary" color="neutral">
                    Cancel
                </NSButton>
            </NSInline>
        </NSCard.Footer>
    </NSCard>
);

const Template = (args: ConfigProviderProps) => (
    <div style={{ maxWidth: 360 }}>
        <NSConfigProvider {...args}>
            <Sample title="Project" />
        </NSConfigProvider>
    </div>
);

export const Component = Template.bind({});

Component.args = {
    density: 'comfortable',
    cornerRadius: 'medium',
    cornerShape: 'round',
    motion: 'system',
};

const VARIANTS: (ConfigProviderProps & { title: string })[] = [
    { title: 'Compact and sharp', density: 'compact', cornerRadius: 'none' },
    { title: 'Comfortable', density: 'comfortable', cornerRadius: 'medium' },
    {
        title: 'Spacious and round',
        density: 'spacious',
        cornerRadius: 'large',
        cornerShape: 'squircle',
    },
];

export const DensityAndRadius = () => (
    <NSGrid minColumnWidth="280px">
        {VARIANTS.map(({ title, ...config }) => (
            <NSConfigProvider key={title} {...config}>
                <Sample title={title} />
            </NSConfigProvider>
        ))}
    </NSGrid>
);

export const OwnBrandAndDefaults = Template.bind({});

OwnBrandAndDefaults.args = {
    tokens: {
        '--bg-emphasis-brand-default': '#7b55ee',
        '--bg-emphasis-brand-hover': '#6138d3',
        '--text-emphasis-brand-default':
            'var(--text-emphasis-purple-default, #6138d3)',
    },
    components: {
        NSButton: { size: 'large' },
        NSProgressBar: { variant: 'segments', steps: 12 },
        NSCard: { variant: 'elevated', padding: '24px' },
    },
};
