import React from 'react';

import { NSConfigProvider } from '../../ui';

const BACKGROUND =
    'radial-gradient(circle at 12% 8%, #2989ff 0 18%, transparent 18.2%), radial-gradient(circle at 88% 20%, #feb000 0 16%, transparent 16.2%), radial-gradient(circle at 60% 90%, #13b97c 0 24%, transparent 24.2%), radial-gradient(circle at 24% 88%, #7b55ee 0 17%, transparent 17.2%)';

const withLook = (Story, context) => {
    const { look } = context.globals;

    if (!look || look === 'solid') {
        return <Story />;
    }

    return (
        <NSConfigProvider look={look}>
            <div
                style={{
                    minHeight: '100vh',
                    margin: '-1rem',
                    padding: '2rem',
                    background: BACKGROUND,
                }}
            >
                <Story />
            </div>
        </NSConfigProvider>
    );
};

export default withLook;
