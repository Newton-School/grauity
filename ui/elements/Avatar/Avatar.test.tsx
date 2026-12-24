import '@testing-library/jest-dom';

import { fireEvent, render, screen } from '@testing-library/react';
import React from 'react';
import { renderToString } from 'react-dom/server';

import Avatar from './Avatar';
import AvatarGroup from './AvatarGroup';
import { getInitials } from './utils';

const getImage = (container: HTMLElement) => container.querySelector('img');

describe('getInitials', () => {
    it.each([
        ['Arshiya Nanda', 'AN'],
        ['arshiya', 'A'],
        ['Arshiya Kumari Nanda', 'AN'],
        ['  Arshiya   Nanda  ', 'AN'],
        ['Élodie Ærø', 'ÉÆ'],
        ['😀 Nanda', '😀N'],
        ['', ''],
        ['   ', ''],
        [null, ''],
        [undefined, ''],
    ])('turns %p into %p', (name, initials) => {
        expect(getInitials(name)).toBe(initials);
    });
});

describe('Avatar', () => {
    it('shows the image and takes its name from the person', () => {
        const { container } = render(
            <Avatar src="/arshiya.png" name="Arshiya Nanda" />
        );
        const image = getImage(container);

        expect(
            screen.getByRole('img', { name: 'Arshiya Nanda' })
        ).toBeInTheDocument();
        expect(image).toHaveAttribute('src', '/arshiya.png');
        expect(image).toHaveAttribute('alt', '');
        expect(screen.queryByText('AN')).not.toBeInTheDocument();
    });

    it('falls back to initials when the image fails', () => {
        const { container } = render(
            <Avatar src="/missing.png" name="Arshiya Nanda" />
        );
        fireEvent.error(getImage(container));

        expect(getImage(container)).not.toBeInTheDocument();
        expect(screen.getByText('AN')).toBeInTheDocument();
        expect(
            screen.getByRole('img', { name: 'Arshiya Nanda' })
        ).toBeInTheDocument();
    });

    it('tries again when the image source changes', () => {
        const { container, rerender } = render(
            <Avatar src="/missing.png" name="Arshiya Nanda" />
        );
        fireEvent.error(getImage(container));
        rerender(<Avatar src="/new.png" name="Arshiya Nanda" />);

        expect(getImage(container)).toHaveAttribute('src', '/new.png');
    });

    it('falls back when the image failed before the component mounted', () => {
        const complete = jest
            .spyOn(HTMLImageElement.prototype, 'complete', 'get')
            .mockReturnValue(true);
        const { container } = render(
            <Avatar src="/missing.png" name="Arshiya Nanda" />
        );

        expect(getImage(container)).not.toBeInTheDocument();
        expect(screen.getByText('AN')).toBeInTheDocument();
        complete.mockRestore();
    });

    it('shows initials without an image', () => {
        render(<Avatar name="Arshiya Nanda" />);
        expect(screen.getByText('AN')).toBeInTheDocument();
    });

    it.each([[undefined], [null], ['  ']])(
        'shows an icon when the name is %p',
        (name) => {
            const { container } = render(<Avatar src={null} name={name} />);

            expect(
                container.querySelector('.grauity-icon-person-filled')
            ).toBeInTheDocument();
            expect(
                screen.getByRole('img', { name: 'Avatar' })
            ).toBeInTheDocument();
        }
    );

    it.each([
        ['extra-small', '24px'],
        ['small', '32px'],
        ['medium', '40px'],
        ['large', '56px'],
        ['extra-large', '80px'],
    ] as const)('renders the %s size', (size, diameter) => {
        render(<Avatar name="Arshiya Nanda" size={size} />);
        const avatar = screen.getByRole('img');

        expect(avatar).toHaveStyle(`width: ${diameter}`);
        expect(avatar).toHaveStyle(`height: ${diameter}`);
    });

    it.each([
        ['online', 'Online'],
        ['away', 'Away'],
        ['busy', 'Busy'],
        ['offline', 'Offline'],
    ] as const)('gives the %s status as text', (status, label) => {
        render(<Avatar name="Arshiya Nanda" status={status} />);

        expect(
            screen.getByRole('img', { name: `Arshiya Nanda, ${label}` })
        ).toBeInTheDocument();
        expect(screen.getByTitle(label)).toBeInTheDocument();
    });

    it('uses a custom status label', () => {
        render(
            <Avatar name="Arshiya Nanda" status="busy" statusLabel="In class" />
        );
        expect(
            screen.getByRole('img', { name: 'Arshiya Nanda, In class' })
        ).toBeInTheDocument();
    });

    it('ignores the status label without a status', () => {
        render(<Avatar name="Arshiya Nanda" statusLabel="In class" />);
        expect(
            screen.getByRole('img', { name: 'Arshiya Nanda' })
        ).toBeInTheDocument();
    });

    it('forwards the ref, class name, style and DOM props', () => {
        const ref = React.createRef<HTMLSpanElement>();
        render(
            <Avatar
                ref={ref}
                name="Arshiya Nanda"
                aria-hidden="true"
                data-testid="avatar"
                className="custom"
                style={{ margin: 4 }}
            />
        );
        const avatar = screen.getByTestId('avatar');

        expect(ref.current).toBe(avatar);
        expect(avatar).toHaveAttribute('aria-hidden', 'true');
        expect(avatar).toHaveClass('custom');
        expect(avatar).toHaveStyle('margin: 4px');
        expect(screen.queryByRole('img')).not.toBeInTheDocument();
    });

    it('renders on the server', () => {
        const html = renderToString(
            <Avatar src="/a.png" name="Arshiya Nanda" status="online" />
        );
        expect(html).toContain('src="/a.png"');
        expect(html).toContain('Arshiya Nanda, Online');
    });
});

describe('AvatarGroup', () => {
    const names = ['Ana Ruiz', 'Ben Kaur', 'Chen Li', 'Dan Shaw'];
    const renderAvatars = () =>
        names.map((name) => <Avatar key={name} name={name} />);

    it('shows every avatar without max', () => {
        render(
            <AvatarGroup ariaLabel="Reviewers">{renderAvatars()}</AvatarGroup>
        );

        expect(
            screen.getByRole('group', { name: 'Reviewers' })
        ).toBeInTheDocument();
        expect(screen.getAllByRole('img')).toHaveLength(4);
        expect(screen.queryByText(/^\+/)).not.toBeInTheDocument();
    });

    it('limits the avatars to max and counts the rest', () => {
        render(<AvatarGroup max={2}>{renderAvatars()}</AvatarGroup>);

        expect(screen.getByRole('img', { name: 'Ana Ruiz' })).toBeVisible();
        expect(screen.getByRole('img', { name: 'Ben Kaur' })).toBeVisible();
        expect(
            screen.queryByRole('img', { name: 'Chen Li' })
        ).not.toBeInTheDocument();
        expect(screen.getByRole('img', { name: '2 more' })).toHaveTextContent(
            '+2'
        );
    });

    it.each([
        [4, 4, 0],
        [10, 4, 0],
        [0, 0, 4],
        [-1, 0, 4],
    ])('handles max=%p', (max, visible, hidden) => {
        render(<AvatarGroup max={max}>{renderAvatars()}</AvatarGroup>);

        expect(screen.getAllByRole('img')).toHaveLength(
            visible + (hidden ? 1 : 0)
        );
        if (hidden) {
            expect(screen.getByText(`+${hidden}`)).toBeInTheDocument();
        }
    });

    it('gives its size to the avatars and to the counter', () => {
        render(
            <AvatarGroup max={1} size="small">
                {renderAvatars()}
            </AvatarGroup>
        );
        screen
            .getAllByRole('img')
            .forEach((avatar) => expect(avatar).toHaveStyle('width: 32px'));
    });

    it('ignores empty children and renders with none', () => {
        render(
            <AvatarGroup max={1}>
                {null}
                {false}
                <Avatar name="Ana Ruiz" />
            </AvatarGroup>
        );
        expect(screen.getAllByRole('img')).toHaveLength(1);

        render(<AvatarGroup ariaLabel="Nobody" />);
        expect(
            screen.getByRole('group', { name: 'Nobody' })
        ).toBeEmptyDOMElement();
    });

    it('forwards the ref and renders on the server', () => {
        const ref = React.createRef<HTMLDivElement>();
        render(<AvatarGroup ref={ref}>{renderAvatars()}</AvatarGroup>);
        expect(ref.current).toBe(screen.getByRole('group'));

        expect(
            renderToString(<AvatarGroup max={1}>{renderAvatars()}</AvatarGroup>)
        ).toContain('3 more');
    });
});
