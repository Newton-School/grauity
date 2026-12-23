import { OtpInputType } from './types';

/**
 * Splits the OTP value into an array of individual digits.
 * @param value - The OTP value as a string.
 * @param length - The desired length of the OTP input fields.
 * @returns An array of individual OTP digits or empty strings.
 *
 * @example
 * getSplitOtpValue('1234', 4) -> ['1', '2', '3', '4']
 *
 * @example
 * getSplitOtpValue('12', 4) -> ['1', '2', '', '']
 *
 * @example
 * getSplitOtpValue('', 4) -> ['', '', '', '']
 */
export const getSplitOtpValue = (value: string, length: number) =>
    value ? value.split?.('').slice?.(0, length) : Array(length).fill('');

const ALLOWED_CHARACTERS: Record<OtpInputType, RegExp> = {
    numeric: /[0-9]/,
    alphanumeric: /[a-zA-Z0-9]/,
};

export const getAllowedCharacters = (
    text: string,
    type: OtpInputType
): string[] =>
    text.split('').filter((char) => ALLOWED_CHARACTERS[type].test(char));

export const fillOtpValue = (
    otpValue: string[],
    characters: string[],
    startIndex: number,
    length: number
): string[] => {
    const updatedOtpValue = [...otpValue];
    characters.slice(0, length - startIndex).forEach((character, index) => {
        updatedOtpValue[startIndex + index] = character;
    });
    return updatedOtpValue;
};
