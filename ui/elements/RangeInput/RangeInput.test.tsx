import '@testing-library/jest-dom';

import { fireEvent, render, screen } from '@testing-library/react';
import React from 'react';
import { renderToString } from 'react-dom/server';

import RangeInput from './RangeInput';

describe('RangeInput Component', () => {
    // Rendering
    it('should render correctly', () => {
        render(<RangeInput />);
        expect(screen.getAllByRole('slider')).not.toHaveLength(0);
    });

    // Sliding the range input
    it('should call onChange when min value is changed', () => {
        const onChange = jest.fn();
        render(<RangeInput onChange={onChange} />);
        fireEvent.change(screen.getAllByRole('slider')[0], {
            target: { value: '10' },
        });
        expect(onChange).toHaveBeenCalledWith({ min: 10, max: 100 });
    });
    it('should call onChange when max value is changed', () => {
        const onChange = jest.fn();
        render(<RangeInput onChange={onChange} />);
        fireEvent.change(screen.getAllByRole('slider')[1], {
            target: { value: '90' },
        });
        expect(onChange).toHaveBeenCalledWith({ min: 0, max: 90 });
    });
    it('should call onChange when min and max values are changed', () => {
        const onChange = jest.fn();
        render(<RangeInput onChange={onChange} />);
        fireEvent.change(screen.getAllByRole('slider')[0], {
            target: { value: '10' },
        });
        fireEvent.change(screen.getAllByRole('slider')[1], {
            target: { value: '90' },
        });
        expect(onChange).toHaveBeenCalledWith({ min: 10, max: 90 });
    });

    // Sliding the min and max values to cross each other
    it('should call onChange when min and max values cross each other', () => {
        const onChange = jest.fn();
        render(<RangeInput onChange={onChange} />);
        fireEvent.change(screen.getAllByRole('slider')[0], {
            target: { value: '90' },
        });
        fireEvent.change(screen.getAllByRole('slider')[1], {
            target: { value: '10' },
        });
        expect(onChange).toHaveBeenCalledWith({ min: 10, max: 90 });
    });

    // Display the values
    it('should display the correct min and max values', () => {
        render(<RangeInput />);
        expect(screen.getByText('0')).toBeInTheDocument();
        expect(screen.getByText('100')).toBeInTheDocument();
    });
    it('should display the correct min and max values when min value is changed', () => {
        render(<RangeInput />);
        fireEvent.change(screen.getAllByRole('slider')[0], {
            target: { value: '10' },
        });
        expect(screen.getByText('10')).toBeInTheDocument();
        expect(screen.getByText('100')).toBeInTheDocument();
    });
    it('should display the correct min and max values when max value is changed', () => {
        render(<RangeInput />);
        fireEvent.change(screen.getAllByRole('slider')[1], {
            target: { value: '90' },
        });
        expect(screen.getByText('0')).toBeInTheDocument();
        expect(screen.getByText('90')).toBeInTheDocument();
    });

    it('applies custom class name', () => {
        render(<RangeInput className="custom-class" />);
        expect(screen.getByRole('form')).toHaveClass('custom-class');
    });

    describe('Value', () => {
        const getThumbs = () =>
            screen
                .getAllByRole<HTMLInputElement>('slider')
                .map((slider) => slider.value);

        it('does not call onChange before the user moves a thumb', () => {
            const onChange = jest.fn();
            const { rerender } = render(
                <RangeInput value={{ min: 10, max: 20 }} onChange={onChange} />
            );
            rerender(
                <RangeInput value={{ min: 30, max: 40 }} onChange={onChange} />
            );
            expect(onChange).not.toHaveBeenCalled();
        });

        it('calls onChange once for one change', () => {
            const onChange = jest.fn();
            render(<RangeInput onChange={onChange} />);
            fireEvent.change(screen.getAllByRole('slider')[0], {
                target: { value: '10' },
            });
            expect(onChange).toHaveBeenCalledTimes(1);
        });

        it('follows the later values of the parent', () => {
            const { rerender } = render(
                <RangeInput value={{ min: 10, max: 20 }} />
            );
            rerender(<RangeInput value={{ min: 0, max: 40 }} />);
            expect(getThumbs()).toEqual(['0', '40']);
            expect(screen.getByText('40')).toBeInTheDocument();
        });

        it('goes back when the parent resets the value', () => {
            const Reset = () => {
                const [value, setValue] = React.useState({ min: 0, max: 100 });
                return (
                    <>
                        <RangeInput value={value} onChange={setValue} />
                        <button
                            type="button"
                            onClick={() => setValue({ min: 0, max: 100 })}
                        >
                            Reset
                        </button>
                    </>
                );
            };
            render(<Reset />);
            fireEvent.change(screen.getAllByRole('slider')[0], {
                target: { value: '60' },
            });
            fireEvent.change(screen.getAllByRole('slider')[1], {
                target: { value: '30' },
            });
            expect(getThumbs()).toEqual(['60', '30']);
            expect(
                screen.getByRole('slider', { name: 'Min value: 30' })
            ).toHaveValue('30');
            fireEvent.click(screen.getByText('Reset'));
            expect(getThumbs()).toEqual(['0', '100']);
        });

        it('keeps zero as a value', () => {
            render(
                <RangeInput
                    minValue={-50}
                    maxValue={50}
                    value={{ min: 0, max: 0 }}
                />
            );
            expect(getThumbs()).toEqual(['0', '0']);
        });

        it('uses the limits when there is no value', () => {
            render(<RangeInput minValue={10} maxValue={20} />);
            expect(getThumbs()).toEqual(['10', '20']);
            expect(screen.getByText('20')).toBeInTheDocument();
        });

        it('keeps decimal steps', () => {
            const onChange = jest.fn();
            render(<RangeInput maxValue={1} step={0.1} onChange={onChange} />);
            fireEvent.change(screen.getAllByRole('slider')[0], {
                target: { value: '0.3' },
            });
            expect(onChange).toHaveBeenCalledWith({ min: 0.3, max: 1 });
        });

        it('renders when the limits are equal', () => {
            const { container } = render(
                <RangeInput minValue={5} maxValue={5} />
            );
            expect(getThumbs()).toEqual(['5', '5']);
            expect(container.innerHTML).not.toContain('NaN');
        });
    });

    describe('Single mode', () => {
        it('has one thumb and keeps the shape of the value', () => {
            const onChange = jest.fn();
            render(
                <RangeInput
                    mode="single"
                    value={{ min: 0, max: 30 }}
                    onChange={onChange}
                    ariaLabel="Volume"
                />
            );
            const slider = screen.getByRole('slider', { name: 'Volume' });
            expect(slider).toHaveValue('30');
            expect(screen.queryByText('0')).not.toBeInTheDocument();
            fireEvent.change(slider, { target: { value: '45' } });
            expect(onChange).toHaveBeenCalledTimes(1);
            expect(onChange).toHaveBeenCalledWith({ min: 0, max: 45 });
        });

        it('has a default name', () => {
            render(<RangeInput mode="single" value={{ min: 0, max: 30 }} />);
            expect(screen.getByRole('slider')).toHaveAccessibleName(
                'Value: 30'
            );
        });
    });

    it('disables both thumbs', () => {
        render(<RangeInput isDisabled />);
        screen
            .getAllByRole('slider')
            .forEach((slider) => expect(slider).toBeDisabled());
    });

    it('uses formatValue for the text and for aria-valuetext', () => {
        render(
            <RangeInput
                value={{ min: 10, max: 20 }}
                formatValue={(value) => `${value} km`}
                ariaLabel="Distance"
            />
        );
        expect(screen.getByText('10 km')).toBeInTheDocument();
        const slider = screen.getByRole('slider', {
            name: 'Max value: 20 km',
        });
        expect(slider).toHaveAttribute('aria-valuetext', '20 km');
        expect(
            screen.getByRole('form', { name: 'Distance' })
        ).toBeInTheDocument();
    });

    it('has no aria-valuetext without formatValue', () => {
        render(<RangeInput />);
        screen
            .getAllByRole('slider')
            .forEach((slider) =>
                expect(slider).not.toHaveAttribute('aria-valuetext')
            );
    });

    it('renders on the server', () => {
        expect(renderToString(<RangeInput />)).toContain('Max value: 100');
    });
});
