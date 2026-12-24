import '@testing-library/jest-dom';

import { act, fireEvent, render, screen } from '@testing-library/react';
import React from 'react';
import { renderToString } from 'react-dom/server';

import SearchField from '.';

const getInput = () => screen.getByRole<HTMLInputElement>('searchbox');
const type = (value: string) =>
    fireEvent.change(getInput(), { target: { value } });
const queryClear = () => screen.queryByRole('button', { name: 'Clear search' });

describe('SearchField', () => {
    let consoleError: jest.SpyInstance;

    beforeEach(() => {
        consoleError = jest.spyOn(console, 'error');
    });

    afterEach(() => {
        expect(consoleError).not.toHaveBeenCalled();
        consoleError.mockRestore();
        jest.useRealTimers();
    });

    it('renders a named search input with an icon', () => {
        const { container } = render(<SearchField />);
        expect(getInput()).toHaveAttribute('type', 'search');
        expect(getInput()).toHaveAccessibleName('Search');
        expect(getInput()).toHaveAttribute('placeholder', 'Search');
        expect(
            container.querySelector('.grauity-icon-search')
        ).toBeInTheDocument();
        expect(queryClear()).toBeNull();
    });

    it('uses the label or the ariaLabel as its name', () => {
        const { rerender } = render(
            <SearchField ariaLabel="Search reviewers" />
        );
        expect(getInput()).toHaveAccessibleName('Search reviewers');
        rerender(
            <SearchField label="Reviewers" ariaLabel="Search reviewers" />
        );
        expect(getInput()).toHaveAccessibleName('Reviewers');
    });

    it('has a unique id for each field', () => {
        render(
            <>
                <SearchField label="First" />
                <SearchField label="Second" />
            </>
        );
        expect(screen.getByLabelText('First').id).not.toBe(
            screen.getByLabelText('Second').id
        );
    });

    it('works uncontrolled and calls onChange at once', () => {
        const onChange = jest.fn();
        render(<SearchField defaultValue="re" onChange={onChange} />);
        expect(getInput()).toHaveValue('re');
        type('react');
        expect(getInput()).toHaveValue('react');
        expect(onChange.mock.calls).toEqual([['react']]);
    });

    it('works controlled', () => {
        const onChange = jest.fn();
        const { rerender } = render(
            <SearchField value="re" onChange={onChange} />
        );
        type('react');
        expect(onChange).toHaveBeenCalledWith('react');
        expect(getInput()).toHaveValue('re');
        rerender(<SearchField value="react" onChange={onChange} />);
        expect(getInput()).toHaveValue('react');
    });

    it('debounces onSearch and uses the latest callback', () => {
        jest.useFakeTimers();
        const first = jest.fn();
        const second = jest.fn();
        const { rerender } = render(<SearchField onSearch={first} />);
        type('r');
        act(() => jest.advanceTimersByTime(200));
        type('re');
        rerender(<SearchField onSearch={second} />);
        act(() => jest.advanceTimersByTime(299));
        expect(second).not.toHaveBeenCalled();
        act(() => jest.advanceTimersByTime(1));

        expect(first).not.toHaveBeenCalled();
        expect(second.mock.calls).toEqual([['re']]);
    });

    it('calls onSearch at once when debounceDuration is 0', () => {
        const onSearch = jest.fn();
        render(<SearchField onSearch={onSearch} debounceDuration={0} />);
        type('r');
        expect(onSearch.mock.calls).toEqual([['r']]);
    });

    it('searches at once on Enter and does not search again', () => {
        jest.useFakeTimers();
        const onSearch = jest.fn();
        render(<SearchField onSearch={onSearch} />);
        type('react');
        fireEvent.keyDown(getInput(), { key: 'Enter' });
        act(() => jest.advanceTimersByTime(1000));
        expect(onSearch.mock.calls).toEqual([['react']]);
    });

    it.each([
        ['isComposing', { isComposing: true }],
        ['key code 229', { keyCode: 229 }],
    ])('leaves the keys to an IME that composes: %s', (_, init) => {
        const onSearch = jest.fn();
        const onChange = jest.fn();
        render(
            <SearchField
                defaultValue="にほん"
                onSearch={onSearch}
                onChange={onChange}
            />
        );
        fireEvent.keyDown(getInput(), { key: 'Enter', ...init });
        fireEvent.keyDown(getInput(), { key: 'Escape', ...init });
        expect(onSearch).not.toHaveBeenCalled();
        expect(onChange).not.toHaveBeenCalled();
        expect(getInput()).toHaveValue('にほん');
    });

    it('clears with the button and focuses the input', () => {
        jest.useFakeTimers();
        const onChange = jest.fn();
        const onSearch = jest.fn();
        render(<SearchField onChange={onChange} onSearch={onSearch} />);
        type('react');
        fireEvent.click(queryClear());
        act(() => jest.advanceTimersByTime(1000));

        expect(getInput()).toHaveValue('');
        expect(getInput()).toHaveFocus();
        expect(onChange).toHaveBeenLastCalledWith('');
        expect(onSearch.mock.calls).toEqual([['']]);
        expect(queryClear()).toBeNull();
    });

    it('clears with Escape and keeps Escape for the parent when empty', () => {
        const onDocumentKeyDown = jest.fn();
        document.addEventListener('keydown', onDocumentKeyDown);
        render(<SearchField defaultValue="react" />);

        fireEvent.keyDown(getInput(), { key: 'Escape' });
        expect(getInput()).toHaveValue('');
        expect(onDocumentKeyDown).not.toHaveBeenCalled();

        fireEvent.keyDown(getInput(), { key: 'Escape' });
        expect(onDocumentKeyDown).toHaveBeenCalledTimes(1);
        document.removeEventListener('keydown', onDocumentKeyDown);
    });

    it('cannot be cleared when it is disabled or read-only', () => {
        const onChange = jest.fn();
        const { rerender } = render(
            <SearchField value="react" isDisabled onChange={onChange} />
        );
        expect(getInput()).toBeDisabled();
        expect(queryClear()).toBeNull();

        rerender(<SearchField value="react" isReadOnly onChange={onChange} />);
        fireEvent.keyDown(getInput(), { key: 'Escape' });
        expect(queryClear()).toBeNull();
        expect(onChange).not.toHaveBeenCalled();
    });

    it('passes the ref and TextField props', () => {
        const ref = React.createRef<HTMLInputElement>();
        const onKeyDown = jest.fn();
        const { container } = render(
            <SearchField
                ref={ref}
                name="q"
                id="site-search"
                className="custom"
                helpMessage="Type a name"
                onKeyDown={onKeyDown}
                data-testid="input"
            />
        );
        fireEvent.keyDown(getInput(), { key: 'a' });
        expect(ref.current).toBe(screen.getByTestId('input'));
        expect(getInput()).toHaveAttribute('name', 'q');
        expect(getInput()).toHaveAttribute('id', 'site-search');
        expect(getInput()).toHaveAccessibleDescription('Type a name');
        expect(container.firstChild).toHaveClass('custom');
        expect(onKeyDown).toHaveBeenCalledTimes(1);
    });

    it('stops the debounce timer on unmount', () => {
        jest.useFakeTimers();
        const onSearch = jest.fn();
        const { unmount } = render(<SearchField onSearch={onSearch} />);
        type('react');
        unmount();
        act(() => jest.advanceTimersByTime(1000));
        expect(onSearch).not.toHaveBeenCalled();
    });
});

it('renders SearchField on the server', () => {
    const consoleError = jest.spyOn(console, 'error').mockImplementation();
    expect(renderToString(<SearchField defaultValue="react" />)).toContain(
        'value="react"'
    );
    consoleError.mockRestore();
});
