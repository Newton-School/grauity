import '@testing-library/jest-dom';

import { fireEvent, render, screen } from '@testing-library/react';
import React from 'react';
import { renderToString } from 'react-dom/server';

import TagInput from '.';

const getInput = () => screen.getByLabelText<HTMLInputElement>('Skills');
const type = (value: string) =>
    fireEvent.change(getInput(), { target: { value } });
const press = (key: string, init = {}) =>
    fireEvent.keyDown(getInput(), { key, ...init });
const paste = (text: string) =>
    fireEvent.paste(getInput(), { clipboardData: { getData: () => text } });
const getTags = () =>
    screen.queryAllByRole('listitem').map((item) => item.textContent);
const props = { name: 'skills', label: 'Skills' };

describe('TagInput', () => {
    let consoleError: jest.SpyInstance;

    beforeEach(() => {
        consoleError = jest.spyOn(console, 'error');
    });

    afterEach(() => {
        expect(consoleError).not.toHaveBeenCalled();
        consoleError.mockRestore();
        jest.useRealTimers();
    });

    it('renders the input and no list when it is empty', () => {
        render(<TagInput {...props} placeholder="Add a skill" />);
        expect(getInput()).toHaveAttribute('placeholder', 'Add a skill');
        expect(screen.queryByRole('list')).toBeNull();
    });

    it('adds a trimmed tag with Enter', () => {
        const onChange = jest.fn();
        render(<TagInput {...props} onChange={onChange} />);
        type('  React ');
        expect(press('Enter')).toBe(false);

        expect(onChange.mock.calls).toEqual([[['React']]]);
        expect(getTags()).toEqual(['React']);
        expect(getInput()).toHaveValue('');
        expect(screen.getByRole('status')).toHaveTextContent('React added');
    });

    it('lets Enter submit the form when there is no text', () => {
        const onChange = jest.fn();
        render(<TagInput {...props} onChange={onChange} />);
        expect(press('Enter')).toBe(true);
        type('   ');
        expect(press('Enter')).toBe(true);
        expect(onChange).not.toHaveBeenCalled();
    });

    it('does not add during IME composition', () => {
        const onChange = jest.fn();
        render(<TagInput {...props} onChange={onChange} />);
        type('に');
        press('Enter', { isComposing: true });
        expect(onChange).not.toHaveBeenCalled();
    });

    it('does not add with the Enter that ends a composition in Safari', () => {
        render(<TagInput {...props} />);
        type('にほん');
        press('Enter', { keyCode: 229 });
        expect(getTags()).toEqual([]);
        expect(getInput()).toHaveValue('にほん');
    });

    it('sends only its tags in a form, not the draft', () => {
        const { container } = render(
            <form>
                <TagInput {...props} defaultValue={['React', 'Node']} />
            </form>
        );
        type('draft');
        const data = new FormData(container.querySelector('form'));
        expect(data.getAll('skills')).toEqual(['React', 'Node']);
        expect(getInput()).not.toHaveAttribute('name');
        expect(getInput()).toHaveAttribute('id', 'skills');
    });

    it('sends nothing in a form when it is disabled', () => {
        const { container } = render(
            <form>
                <TagInput {...props} defaultValue={['React']} isDisabled />
            </form>
        );
        const data = new FormData(container.querySelector('form'));
        expect(data.getAll('skills')).toEqual([]);
    });

    it('adds a tag with a comma and keeps the text after it', () => {
        render(<TagInput {...props} />);
        type('React,');
        expect(getTags()).toEqual(['React']);
        expect(getInput()).toHaveValue('');
        type('Node, SQ');
        expect(getTags()).toEqual(['React', 'Node']);
        expect(getInput()).toHaveValue('SQ');
        type(',');
        expect(getTags()).toEqual(['React', 'Node']);
    });

    it('removes the last tag with Backspace only when the input is empty', () => {
        const onChange = jest.fn();
        render(
            <TagInput
                {...props}
                defaultValue={['React', 'Node']}
                onChange={onChange}
            />
        );
        type('a');
        press('Backspace');
        expect(onChange).not.toHaveBeenCalled();
        type('');
        press('Backspace', { repeat: true });
        expect(onChange).not.toHaveBeenCalled();
        press('Backspace');
        expect(onChange.mock.calls).toEqual([[['React']]]);
        expect(screen.getByRole('status')).toHaveTextContent('Node removed');
        press('Backspace');
        press('Backspace');
        expect(onChange).toHaveBeenCalledTimes(2);
    });

    it('adds many tags from a paste with one onChange', () => {
        const onChange = jest.fn();
        render(<TagInput {...props} onChange={onChange} />);
        type('dra');
        expect(paste('React, Node\nSQL\t\r\n react ,,Go')).toBe(false);

        expect(onChange.mock.calls).toEqual([[['React', 'Node', 'SQL', 'Go']]]);
        expect(getInput()).toHaveValue('dra');
        expect(getInput()).toHaveAccessibleDescription(
            '"react" is already in the list.'
        );
    });

    it('does not block a paste of one word', () => {
        render(<TagInput {...props} />);
        expect(paste('React')).toBe(true);
        expect(getTags()).toEqual([]);
    });

    it('rejects a duplicate, keeps the text and clears the error on typing', () => {
        const onChange = jest.fn();
        render(
            <TagInput {...props} defaultValue={['React']} onChange={onChange} />
        );
        type('REACT');
        press('Enter');

        expect(onChange).not.toHaveBeenCalled();
        expect(getInput()).toHaveValue('REACT');
        expect(getInput()).toHaveAttribute('aria-invalid', 'true');
        expect(getInput()).toHaveAccessibleDescription(
            '"REACT" is already in the list.'
        );
        type('REACTX');
        expect(getInput()).not.toHaveAttribute('aria-invalid');
    });

    it('stops at maxTags', () => {
        const onChange = jest.fn();
        render(<TagInput {...props} maxTags={2} onChange={onChange} />);
        paste('a,b,c');
        expect(onChange.mock.calls).toEqual([[['a', 'b']]]);
        expect(getInput()).toHaveAccessibleDescription('You can add up to 2.');

        fireEvent.click(screen.getByRole('button', { name: 'Remove a' }));
        expect(getInput()).not.toHaveAttribute('aria-invalid');
        type('c');
        press('Enter');
        expect(getTags()).toEqual(['b', 'c']);
    });

    it('shows the error from validateTag', () => {
        const validateTag = jest.fn((tag: string) =>
            tag.includes('@') ? undefined : 'Enter an email'
        );
        render(<TagInput {...props} validateTag={validateTag} />);
        type('ada');
        press('Enter');
        expect(getInput()).toHaveAccessibleDescription('Enter an email');
        expect(validateTag).toHaveBeenCalledWith('ada', []);

        type('ada@a.in');
        press('Enter');
        expect(getTags()).toEqual(['ada@a.in']);
    });

    it('removes a tag with its button and focuses the input', () => {
        const onChange = jest.fn();
        render(
            <TagInput
                {...props}
                defaultValue={['React', 'Node', 'SQL']}
                onChange={onChange}
            />
        );
        fireEvent.click(screen.getByRole('button', { name: 'Remove Node' }));
        expect(onChange.mock.calls).toEqual([[['React', 'SQL']]]);
        expect(getInput()).toHaveFocus();
    });

    it('works controlled and does not change the array', () => {
        const onChange = jest.fn();
        const value = ['React'];
        const { rerender } = render(
            <TagInput {...props} value={value} onChange={onChange} />
        );
        type('Node');
        press('Enter');
        expect(onChange).toHaveBeenCalledWith(['React', 'Node']);
        expect(value).toEqual(['React']);
        expect(getTags()).toEqual(['React']);

        rerender(<TagInput {...props} value={[]} onChange={onChange} />);
        expect(getTags()).toEqual([]);
        rerender(<TagInput {...props} value={null} onChange={onChange} />);
        expect(getTags()).toEqual([]);
    });

    it('cannot change when it is disabled or read-only', () => {
        const onChange = jest.fn();
        const base = { ...props, value: ['React'], onChange };
        const { rerender } = render(<TagInput {...base} isDisabled />);
        expect(getInput()).toBeDisabled();
        fireEvent.click(screen.getByRole('button', { name: 'Remove React' }));

        rerender(<TagInput {...base} isReadOnly />);
        expect(screen.queryByRole('button')).toBeNull();
        press('Backspace');
        paste('a,b');
        expect(onChange).not.toHaveBeenCalled();
    });

    it('passes the ref, class, style and TextField props', () => {
        const ref = React.createRef<HTMLInputElement>();
        const onKeyDown = jest.fn();
        const { container } = render(
            <TagInput
                {...props}
                ref={ref}
                className="custom"
                style={{ marginTop: 4 }}
                errorMessage="Add one skill"
                onKeyDown={onKeyDown}
            />
        );
        press('a');
        expect(ref.current).toBe(getInput());
        expect(container.firstChild).toHaveClass('custom');
        expect(container.firstChild).toHaveStyle({ marginTop: '4px' });
        expect(getInput()).toHaveAccessibleDescription('Add one skill');
        expect(onKeyDown).toHaveBeenCalledTimes(1);
    });
});

it('renders TagInput on the server', () => {
    const consoleError = jest.spyOn(console, 'error').mockImplementation();
    expect(
        renderToString(<TagInput {...props} defaultValue={['React']} />)
    ).toContain('React');
    consoleError.mockRestore();
});
