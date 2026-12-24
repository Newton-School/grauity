import '@testing-library/jest-dom';

import { render, screen } from '@testing-library/react';
import React from 'react';

import VoiceOrb from './VoiceOrb';

describe('VoiceOrb', () => {
    it.each([
        ['idle', 'Ready'],
        ['listening', 'Listening'],
        ['thinking', 'Thinking'],
        ['speaking', 'Speaking'],
    ] as const)('announces %p as %p', (status, text) => {
        const { container } = render(<VoiceOrb status={status} />);
        expect(screen.getByRole('status')).toHaveTextContent(text);
        const path = container.querySelector('path').getAttribute('d');
        expect(path.match(/M/g)).toHaveLength(48);
        expect(path).not.toMatch(/NaN/);
    });

    it('follows the level only while it listens or speaks', () => {
        const getLevel = () => 1;
        const { container, rerender } = render(
            <VoiceOrb status="listening" getLevel={getLevel} barCount={12} />
        );
        const orb = container.firstChild as HTMLElement;
        expect(orb.style.getPropertyValue('--voice-level')).toBe('1.000');
        rerender(
            <VoiceOrb status="thinking" getLevel={getLevel} barCount={12} />
        );
        expect(
            Number(orb.style.getPropertyValue('--voice-level'))
        ).toBeLessThan(1);
        expect(
            container.querySelector('path').getAttribute('d').match(/M/g)
        ).toHaveLength(12);
    });

    it('takes an icon, content, texts, slots and a ref', () => {
        const ref = React.createRef<HTMLDivElement>();
        const { container, rerender } = render(
            <VoiceOrb
                ref={ref}
                icon="mic"
                labels={{ idle: 'Say hello' }}
                classNames={{ core: 'core' }}
            />
        );
        expect(ref.current).toHaveAttribute('data-slot', 'voice-orb');
        expect(screen.getByRole('status')).toHaveTextContent('Say hello');
        expect(
            container.querySelector('.core .grauity-icon-mic')
        ).toBeInTheDocument();
        rerender(<VoiceOrb icon="mic">12</VoiceOrb>);
        expect(screen.getByText('12')).toBeInTheDocument();
        expect(container.querySelector('.grauity-icon-mic')).toBeNull();
    });
});
