import React from 'react';
import Table from 'ui/elements/Table';
import { DARK_ELEVATION, LIGHT_ELEVATION } from 'ui/themes/foundationTokens';

import TokenBlock from '../../helper-components/TokenBlock';

export default {
    title: 'Atoms/Elevation',
    tags: ['!autodocs'],
};

export const ElevationTokens = () => (
    <Table
        columns={[
            { key: 'token', display: 'Token', align: 'left' },
            { key: 'light', display: 'Light', align: 'left' },
            { key: 'dark', display: 'Dark', align: 'left' },
            { key: 'visual', display: 'Example', align: 'left' },
        ]}
        rows={Object.entries(LIGHT_ELEVATION).map(([name, light]) => ({
            token: {
                render: () => (
                    <TokenBlock copy>{`--elevation-${name}`}</TokenBlock>
                ),
            },
            light: { render: () => <TokenBlock>{light}</TokenBlock> },
            dark: {
                render: () => (
                    <TokenBlock>
                        {DARK_ELEVATION[name as keyof typeof DARK_ELEVATION]}
                    </TokenBlock>
                ),
            },
            visual: {
                render: () => (
                    <div
                        style={{
                            width: '120px',
                            height: '72px',
                            margin: 'var(--spacing-16px, 16px)',
                            borderRadius: 'var(--corner-radius-8px, 8px)',
                            backgroundColor:
                                'var(--bg-subtle-primary-default, #ffffff)',
                            boxShadow: `var(--elevation-${name})`,
                        }}
                    />
                ),
            },
        }))}
        capitalizeHeaders
        borderAround={false}
        highlightHeaders={false}
        borderVertical={false}
    />
);
