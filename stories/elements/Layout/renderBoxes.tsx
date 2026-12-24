import React from 'react';

const boxStyle: React.CSSProperties = {
    padding: 'var(--spacing-16px, 16px)',
    borderRadius: 'var(--corner-radius-8px, 8px)',
    fontFamily: 'var(--font-family)',
    background: 'var(--bg-subtle-brand-default, #e5f1ff)',
    color: 'var(--text-emphasis-primary-default, #16191d)',
};

const renderBoxes = (count: number) =>
    Array.from({ length: count }, (_, index) => `Week ${index + 1}`).map(
        (label) => (
            <div key={label} style={boxStyle}>
                {label}
            </div>
        )
    );

export default renderBoxes;
