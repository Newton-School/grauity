import '@testing-library/jest-dom';

import { createEvent, fireEvent, render, screen } from '@testing-library/react';
import React, { useState } from 'react';
import { renderToString } from 'react-dom/server';

import PromptInput, { PromptInputProps } from '.';

const setup = (props: Partial<PromptInputProps> = {}) => {
    const onSend = jest.fn();
    const onChange = jest.fn();
    const view = render(
        <PromptInput onSend={onSend} onChange={onChange} {...props} />
    );
    return { ...view, onSend, onChange, input: screen.getByRole('textbox') };
};

const type = (input: HTMLElement, value: string) =>
    fireEvent.change(input, { target: { value } });

const getSend = () => screen.getByRole('button', { name: 'Send message' });

describe('PromptInput', () => {
    it('renders a labelled text area with one row', () => {
        const { input } = setup({
            placeholder: 'Ask anything',
            name: 'prompt',
        });
        expect(input).toHaveAttribute('aria-label', 'Message');
        expect(input).toHaveAttribute('placeholder', 'Ask anything');
        expect(input).toHaveAttribute('name', 'prompt');
        expect(input).toHaveAttribute('rows', '1');
        expect(input).not.toHaveAttribute('aria-describedby');
    });

    it('sends on Enter once, then clears and keeps focus', () => {
        const { input, onSend, onChange } = setup();
        type(input, 'Explain closures');
        expect(onChange).toHaveBeenLastCalledWith('Explain closures');
        fireEvent.keyDown(input, { key: 'Enter' });
        expect(onSend).toHaveBeenCalledTimes(1);
        expect(onSend).toHaveBeenCalledWith('Explain closures');
        expect(onChange).toHaveBeenLastCalledWith('');
        expect(input).toHaveValue('');
        expect(input).toHaveFocus();
    });

    it('stops the new line on Enter but not on Shift+Enter', () => {
        const { input, onSend } = setup({ defaultValue: 'Hi' });
        const shiftEnter = createEvent.keyDown(input, {
            key: 'Enter',
            shiftKey: true,
        });
        fireEvent(input, shiftEnter);
        expect(shiftEnter.defaultPrevented).toBe(false);
        expect(onSend).not.toHaveBeenCalled();
        const enter = createEvent.keyDown(input, { key: 'Enter' });
        fireEvent(input, enter);
        expect(enter.defaultPrevented).toBe(true);
        expect(onSend).toHaveBeenCalledTimes(1);
    });

    it.each([
        ['isComposing', { isComposing: true }],
        ['key code 229', { keyCode: 229 }],
    ])('does not send while an IME composes: %s', (_, init) => {
        const { input, onSend } = setup({ defaultValue: 'にほん' });
        const event = createEvent.keyDown(input, { key: 'Enter', ...init });
        fireEvent(input, event);
        expect(onSend).not.toHaveBeenCalled();
        expect(event.defaultPrevented).toBe(false);
    });

    it('sends from the button and moves focus to the text area', () => {
        const { input, onSend } = setup({ defaultValue: 'Explain closures' });
        fireEvent.click(getSend());
        expect(onSend).toHaveBeenCalledTimes(1);
        expect(input).toHaveFocus();
    });

    it.each(['', '   ', '\n\n'])('does not send blank text: %j', (text) => {
        const { input, onSend } = setup({ defaultValue: text });
        expect(getSend()).toBeDisabled();
        fireEvent.keyDown(input, { key: 'Enter' });
        expect(onSend).not.toHaveBeenCalled();
    });

    it('lets canSend allow an empty message or block a full one', () => {
        const { onSend, rerender } = setup({ canSend: true });
        fireEvent.click(getSend());
        expect(onSend).toHaveBeenCalledWith('');
        rerender(
            <PromptInput onSend={onSend} value="Uploading" canSend={false} />
        );
        expect(getSend()).toBeDisabled();
    });

    it('turns send into stop while a response streams', () => {
        const onStop = jest.fn();
        const { input, onSend } = setup({
            defaultValue: 'Next question',
            isStreaming: true,
            onStop,
        });
        expect(
            screen.queryByRole('button', { name: 'Send message' })
        ).not.toBeInTheDocument();
        const event = createEvent.keyDown(input, { key: 'Enter' });
        fireEvent(input, event);
        expect(event.defaultPrevented).toBe(true);
        expect(onSend).not.toHaveBeenCalled();
        expect(input).toHaveValue('Next question');
        fireEvent.click(screen.getByRole('button', { name: 'Stop response' }));
        expect(onStop).toHaveBeenCalledTimes(1);
        expect(input).toHaveFocus();
    });

    it('does not stop the response on the second click of a double click', () => {
        const onStop = jest.fn();
        setup({ isStreaming: true, onStop });
        const stop = screen.getByRole('button', { name: 'Stop response' });
        fireEvent.click(stop, { detail: 2 });
        expect(onStop).not.toHaveBeenCalled();
        fireEvent.click(stop, { detail: 1 });
        expect(onStop).toHaveBeenCalledTimes(1);
    });

    it('clears the text when there is no onSend', () => {
        const { input } = setup({ onSend: undefined });
        type(input, 'Hello');
        fireEvent.click(getSend());
        expect(input).toHaveValue('');
    });

    it('counts characters and blocks text over the limit', () => {
        const { input, onSend } = setup({ maxLength: 5 });
        expect(screen.getByText('0/5')).toBeInTheDocument();
        expect(input).toHaveAccessibleDescription('0/5');
        type(input, '12345');
        expect(screen.getByText('5/5')).toBeInTheDocument();
        expect(getSend()).toBeEnabled();
        expect(input).not.toHaveAttribute('aria-invalid');
        type(input, '1234567');
        expect(screen.getByText('2 over the limit of 5')).toBeInTheDocument();
        expect(screen.getByRole('status')).toHaveTextContent(
            'Message is longer than 5 characters'
        );
        expect(input).toHaveAttribute('aria-invalid', 'true');
        expect(getSend()).toBeDisabled();
        fireEvent.keyDown(input, { key: 'Enter' });
        expect(onSend).not.toHaveBeenCalled();
    });

    it('treats a limit of zero as a limit', () => {
        const { input } = setup({ maxLength: 0 });
        type(input, 'a');
        expect(getSend()).toBeDisabled();
    });

    it('is fully disabled', () => {
        const { input, onSend } = setup({
            isDisabled: true,
            defaultValue: 'Hi',
        });
        expect(input).toBeDisabled();
        expect(getSend()).toBeDisabled();
        fireEvent.keyDown(input, { key: 'Enter' });
        fireEvent.click(getSend());
        expect(onSend).not.toHaveBeenCalled();
    });

    it('keeps the text editable but blocks send while it loads', () => {
        const { input, onSend } = setup({ loading: true });
        expect(input).toBeEnabled();
        type(input, 'Draft');
        expect(getSend()).toBeDisabled();
        fireEvent.keyDown(input, { key: 'Enter' });
        expect(onSend).not.toHaveBeenCalled();
        expect(input).toHaveValue('Draft');
    });

    it('supports controlled use', () => {
        const Controlled = () => {
            const [value, setValue] = useState('One');
            return (
                <PromptInput
                    value={value}
                    onChange={(next) => setValue(next.toUpperCase())}
                    onSend={jest.fn()}
                />
            );
        };
        render(<Controlled />);
        const input = screen.getByRole('textbox');
        type(input, 'two');
        expect(input).toHaveValue('TWO');
        fireEvent.keyDown(input, { key: 'Enter' });
        expect(input).toHaveValue('');
    });

    it('mirrors the text so that the box grows with it', () => {
        const { input } = setup();
        type(input, 'line 1\nline 2');
        expect(input.parentElement).toHaveAttribute(
            'data-value',
            'line 1\nline 2'
        );
    });

    it('renders the attachment and tool slots', () => {
        setup({
            attachments: <span>notes.pdf</span>,
            tools: <button type="button">Attach a file</button>,
        });
        expect(screen.getByText('notes.pdf')).toBeInTheDocument();
        expect(
            screen.getByRole('button', { name: 'Attach a file' })
        ).toBeInTheDocument();
    });

    it('describes the text area with the help message and the counter', () => {
        const helpMessage = 'Do not share secrets.';
        const { input, onSend, rerender } = setup({ helpMessage });
        expect(input).toHaveAccessibleDescription(helpMessage);
        rerender(
            <PromptInput
                onSend={onSend}
                helpMessage={helpMessage}
                maxLength={5}
            />
        );
        expect(input).toHaveAccessibleDescription(`0/5 ${helpMessage}`);
    });

    it('keeps the text and the focus when a help message comes and goes', () => {
        const { input, onSend, rerender } = setup({ defaultValue: 'Draft' });
        input.focus();
        rerender(
            <PromptInput onSend={onSend} helpMessage="Check the answer." />
        );
        expect(screen.getByRole('textbox')).toBe(input);
        expect(input).toHaveFocus();
        expect(input).toHaveValue('Draft');
        rerender(<PromptInput onSend={onSend} />);
        expect(screen.getByRole('textbox')).toBe(input);
        expect(input).toHaveFocus();
    });

    it('puts root props on one root and box props on the surface', () => {
        const { container } = setup({
            helpMessage: 'Check the answer.',
            className: 'own',
            classNames: { root: 'root', box: 'surface' },
            styles: { root: { marginTop: 4 }, box: { minHeight: 90 } },
        });
        const root = container.firstElementChild;
        expect(container.children).toHaveLength(1);
        expect(root).toHaveClass('own', 'root');
        expect(root).toHaveStyle({ marginTop: '4px' });
        expect(root).toHaveAttribute('data-slot', 'prompt-input');
        const box = root.querySelector('[data-slot="prompt-input-box"]');
        expect(box).toHaveClass('surface');
        expect(box).toHaveStyle({ minHeight: '90px' });
        expect(box).toContainElement(screen.getByRole('textbox'));
        expect(box).not.toHaveTextContent('Check the answer.');
    });

    it('forwards the ref to the text area and DOM props to the root', () => {
        const ref = React.createRef<HTMLTextAreaElement>();
        const { container } = render(
            <PromptInput
                ref={ref}
                onSend={jest.fn()}
                id="prompt"
                className="custom"
            />
        );
        expect(ref.current).toBe(screen.getByRole('textbox'));
        expect(container.firstChild).toHaveAttribute('id', 'prompt');
        expect(container.firstChild).toHaveClass('custom');
    });

    it('renders on the server', () => {
        expect(
            renderToString(<PromptInput onSend={jest.fn()} defaultValue="Hi" />)
        ).toContain('Send message');
    });
    it('shows the light only while the answer streams', () => {
        const count = (props: Partial<PromptInputProps>) => {
            const { container, unmount } = setup(props);
            const { length } = container.querySelectorAll('*');
            unmount();
            return length;
        };
        expect(count({ isStreaming: true })).toBeGreaterThan(
            count({ isStreaming: true, showStreamingLight: false })
        );
    });
});
