import React, { useState } from 'react';
import Button from 'ui/elements/Button';
import Table from 'ui/elements/Table';
import { motionTokens } from 'ui/themes/foundationTokens';

import { extractTokensFromGlobalStyles } from '../../utils/extractTokensFromGlobalStyles';

export default {
    title: 'Atoms/Motion',
    tags: ['!autodocs'],
};

const columns = [
    { key: 'token', display: 'Token', align: 'left' as const },
    { key: 'value', display: 'Value', align: 'left' as const },
];

const columnsWithExample = [
    ...columns,
    { key: 'visual', display: 'Example', align: 'left' as const },
];

const MotionTable = ({
    regExp,
    render,
}: {
    regExp: RegExp;
    render?: (token: string) => React.ReactNode;
}) => (
    <Table
        columns={render ? columnsWithExample : columns}
        rows={extractTokensFromGlobalStyles({
            type: render ? 'visual' : undefined,
            globalStyleString: motionTokens,
            regExp,
            render,
        })}
        capitalizeHeaders
        borderAround={false}
        highlightHeaders={false}
        borderVertical={false}
    />
);

const MovingDot = ({
    isMoved,
    transition,
}: {
    isMoved: boolean;
    transition: string;
}) => (
    <div style={{ width: '220px' }}>
        <div
            style={{
                width: '20px',
                height: '20px',
                borderRadius: 'var(--corner-radius-full, 9999px)',
                backgroundColor: 'var(--bg-emphasis-brand-default, #0673f9)',
                transform: `translateX(${isMoved ? 200 : 0}px)`,
                transition: `transform ${transition}`,
            }}
        />
    </div>
);

const MovingTable = ({
    regExp,
    getTransition,
}: {
    regExp: RegExp;
    getTransition: (token: string) => string;
}) => {
    const [isMoved, setIsMoved] = useState(false);

    return (
        <>
            <Button onClick={() => setIsMoved(!isMoved)}>Play</Button>
            <MotionTable
                regExp={regExp}
                render={(token) => (
                    <MovingDot
                        isMoved={isMoved}
                        transition={getTransition(token)}
                    />
                )}
            />
        </>
    );
};

export const Durations = () => (
    <MovingTable
        regExp={/--motion-duration-(\w+): (\w+);/g}
        getTransition={(token) => `${token} linear`}
    />
);

export const Easings = () => (
    <MovingTable
        regExp={/--motion-(ease-\w+|spring-\w+): (.+);/g}
        getTransition={(token) => `600ms ${token}`}
    />
);

export const Roles = () => (
    <MovingTable
        regExp={
            /--motion-((?:listitem|control|popover|modal|drawer|disclosure)-(?:hover|press|enter|exit)|progress): (.+);/g
        }
        getTransition={(token) => token}
    />
);

export const Distances = () => (
    <MotionTable regExp={/--motion-(distance-\w+|\w+-scale): (.+);/g} />
);
