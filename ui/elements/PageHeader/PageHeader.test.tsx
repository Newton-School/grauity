import '@testing-library/jest-dom';

import { render, screen } from '@testing-library/react';
import React from 'react';
import { renderToString } from 'react-dom/server';

import PageHeader from '.';

describe('PageHeader', () => {
    let consoleError: jest.SpyInstance;

    beforeEach(() => {
        consoleError = jest.spyOn(console, 'error');
    });

    afterEach(() => {
        expect(consoleError).not.toHaveBeenCalled();
        consoleError.mockRestore();
    });

    it('renders only the title as h1', () => {
        const { container } = render(<PageHeader title="Settings" />);
        expect(
            screen.getByRole('heading', { level: 1, name: 'Settings' })
        ).toBeInTheDocument();
        expect(container.firstChild.nodeName).toBe('HEADER');
        expect(container).toHaveTextContent(/^Settings$/);
        expect(container.firstChild).not.toHaveAttribute('title');
    });

    it.each([2, 3] as const)('uses heading level %p', (headingLevel) => {
        render(<PageHeader title="Settings" headingLevel={headingLevel} />);
        expect(
            screen.getByRole('heading', { level: headingLevel })
        ).toBeInTheDocument();
    });

    it('renders every slot in reading order', () => {
        const { container } = render(
            <PageHeader
                breadcrumb={<nav>Path</nav>}
                title="Batch"
                status={<span>Active</span>}
                description="128 students"
                actions={<button type="button">Export</button>}
                tabs={<div>Tabs</div>}
            />
        );
        expect(container).toHaveTextContent(
            'PathBatchActive128 studentsExportTabs'
        );
        expect(screen.getByRole('heading')).toHaveTextContent(/^Batch$/);
    });

    it('forwards the ref and DOM props', () => {
        const ref = React.createRef<HTMLElement>();
        render(
            <PageHeader
                ref={ref}
                title="Batch"
                className="custom"
                style={{ marginTop: 4 }}
                data-testid="header"
            />
        );
        expect(ref.current).toBe(screen.getByTestId('header'));
        expect(ref.current).toHaveClass('custom');
        expect(ref.current).toHaveStyle({ marginTop: '4px' });
    });

    it('renders on the server', () => {
        expect(renderToString(<PageHeader title="Batch" />)).toContain('Batch');
    });
});
