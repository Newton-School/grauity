import { ThemeConfigType } from './types';

const DARK_THEME_CONFIG: ThemeConfigType = {
    colors: {
        bg: {
            subtle: {
                raised: {
                    default: 'var(--neutral-900, #16191D)',
                    hover: '',
                    disabled: '',
                },
                primary: {
                    default: 'var(--neutral-1000, #0B0C0E)',
                    hover: 'var(--neutral-900, #16191D)',
                    disabled: 'var(--neutral-800, #23282F)',
                },
                'invert-primary': {
                    default: 'var(--neutral-0, #FFF)',
                    hover: 'var(--neutral-100, #F6F7F9)',
                    disabled: 'var(--neutral-750, #30363D)',
                },
                secondary: {
                    default: 'var(--neutral-900, #16191D)',
                    hover: '',
                    disabled: '',
                },
                'invert-secondary': {
                    default: 'var(--neutral-100, #F6F7F9)',
                    hover: '',
                    disabled: '',
                },
                tertiary: {
                    default: 'var(--neutral-800, #23282F)',
                    hover: '',
                    disabled: '',
                },
                'invert-tertiary': {
                    default: 'var(--neutral-200, #EDEFF3)',
                    hover: '',
                    disabled: '',
                },
                brand: {
                    default: 'var(--brand-900, #002452)',
                    hover: '',
                    disabled: '',
                },
                success: {
                    default: 'var(--success-800, #003D29)',
                    hover: '',
                    disabled: '',
                },
                error: {
                    default: 'var(--error-900, #4A040A)',
                    hover: '',
                    disabled: '',
                },
                warning: {
                    default: 'var(--warning-900, #441704)',
                    hover: '',
                    disabled: '',
                },
                yellow: {
                    default: 'var(--yellow-900, #3D1A00)',
                    hover: '',
                    disabled: '',
                },
                purple: {
                    default: 'var(--purple-800, #331D72)',
                    hover: '',
                    disabled: '',
                },
            },
            moderate: {
                primary: {
                    default: '',
                    hover: '',
                    disabled: '',
                },
                secondary: {
                    default: '',
                    hover: '',
                    disabled: '',
                },
                tertiary: {
                    default: '',
                    hover: '',
                    disabled: '',
                },
                brand: {
                    default: '',
                    hover: '',
                    disabled: '',
                },
                success: {
                    default: '',
                    hover: '',
                    disabled: '',
                },
                error: {
                    default: '',
                    hover: '',
                    disabled: '',
                },
                warning: {
                    default: '',
                    hover: '',
                    disabled: '',
                },
                yellow: {
                    default: '',
                    hover: '',
                    disabled: '',
                },
                purple: {
                    default: '',
                    hover: '',
                    disabled: '',
                },
            },
            emphasis: {
                primary: {
                    default: '',
                    hover: '',
                    disabled: '',
                },
                secondary: {
                    default: '',
                    hover: '',
                    disabled: '',
                },
                tertiary: {
                    default: '',
                    hover: '',
                    disabled: '',
                },
                brand: {
                    default: 'var(--brand-500, #0673F9)',
                    hover: 'var(--brand-400, #2989FF)',
                    disabled: 'var(--brand-800, #003270)',
                },
                success: {
                    default: 'var(--success-500, #009965)',
                    hover: 'var(--success-400, #13B97C)',
                    disabled: 'var(--success-800, #003D29)',
                },
                error: {
                    default: 'var(--error-500, #D22D3A)',
                    hover: 'var(--error-400, #EE3F44)',
                    disabled: 'var(--error-800, #63080D)',
                },
                warning: {
                    default: 'var(--warning-400, #F37216)',
                    hover: 'var(--warning-300, #FD9254)',
                    disabled: 'var(--warning-800, #5C1F00)',
                },
                yellow: {
                    default: 'var(--yellow-500, #F59700)',
                    hover: 'var(--yellow-400, #FEB000)',
                    disabled: 'var(--yellow-800, #5C2900)',
                },
                purple: {
                    default: 'var(--purple-600, #6138D3)',
                    hover: 'var(--purple-500, #7B55EE)',
                    disabled: 'var(--purple-800, #331D72)',
                },
            },
        },
        text: {
            subtle: {
                primary: {
                    default: '',
                    hover: '',
                    disabled: '',
                },
                secondary: {
                    default: '',
                    hover: '',
                    disabled: '',
                },
                tertiary: {
                    default: '',
                    hover: '',
                    disabled: '',
                },
                brand: {
                    default: '',
                    hover: '',
                    disabled: '',
                },
                success: {
                    default: '',
                    hover: '',
                    disabled: '',
                },
                error: {
                    default: '',
                    hover: '',
                    disabled: '',
                },
                warning: {
                    default: '',
                    hover: '',
                    disabled: '',
                },
                yellow: {
                    default: '',
                    hover: '',
                    disabled: '',
                },
                purple: {
                    default: '',
                    hover: '',
                    disabled: '',
                },
            },
            moderate: {
                primary: {
                    default: '',
                    hover: '',
                    disabled: '',
                },
                secondary: {
                    default: '',
                    hover: '',
                    disabled: '',
                },
                tertiary: {
                    default: '',
                    hover: '',
                    disabled: '',
                },
                brand: {
                    default: '',
                    hover: '',
                    disabled: '',
                },
                success: {
                    default: '',
                    hover: '',
                    disabled: '',
                },
                error: {
                    default: '',
                    hover: '',
                    disabled: '',
                },
                warning: {
                    default: '',
                    hover: '',
                    disabled: '',
                },
                yellow: {
                    default: '',
                    hover: '',
                    disabled: '',
                },
                purple: {
                    default: '',
                    hover: '',
                    disabled: '',
                },
            },
            emphasis: {
                primary: {
                    default: 'var(--neutral-0, #FFF)',
                    hover: '',
                    disabled: 'var(--neutral-700, #5B6271)',
                },
                'invert-primary': {
                    default: 'var(--neutral-900, #16191D)',
                    hover: '',
                    disabled: 'var(--neutral-700, #5B6271)',
                },
                secondary: {
                    default: 'var(--neutral-500, #B2B9C7)',
                    hover: '',
                    disabled: 'var(--neutral-800, #23282F)',
                },
                white: {
                    default: 'var(--neutral-0, #FFF)',
                    hover: '',
                    disabled: 'var(--neutral-700, #5B6271)',
                },
                tertiary: {
                    default: '',
                    hover: '',
                    disabled: '',
                },
                brand: {
                    default: 'var(--brand-300, #61A8FF)',
                    hover: '',
                    disabled: 'var(--brand-600, #005ED1)',
                },
                success: {
                    default: 'var(--success-300, #50CE99)',
                    hover: '',
                    disabled: 'var(--success-600, #007A51)',
                },
                error: {
                    default: 'var(--error-300, #F8636B)',
                    hover: '',
                    disabled: 'var(--error-600, #A01B22)',
                },
                warning: {
                    default: 'var(--warning-300, #FD9254)',
                    hover: '',
                    disabled: 'var(--warning-600, #A83E00)',
                },
                yellow: {
                    default: 'var(--yellow-300, #FEC553)',
                    hover: '',
                    disabled: 'var(--yellow-700, #944500)',
                },
                purple: {
                    default: 'var(--purple-300, #B49DFE)',
                    hover: '',
                    disabled: 'var(--purple-700, #46279B)',
                },
            },
        },
        border: {
            subtle: {
                primary: {
                    default: 'var(--neutral-750, #30363D)',
                    hover: '',
                    disabled: 'var(--neutral-800, #23282F)',
                },
                'invert-primary': {
                    default: 'var(--neutral-300, #E1E5EA)',
                    hover: '',
                    disabled: 'var(--neutral-200, #EDEFF3)',
                },
                secondary: {
                    default: '',
                    hover: '',
                    disabled: '',
                },
                tertiary: {
                    default: '',
                    hover: '',
                    disabled: '',
                },
                brand: {
                    default: 'var(--brand-800, #003270)',
                    hover: '',
                    disabled: 'var(--brand-900, #002452)',
                },
                success: {
                    default: 'var(--success-700, #005C3D)',
                    hover: '',
                    disabled: 'var(--success-900, #002D1E)',
                },
                error: {
                    default: 'var(--error-800, #63080D)',
                    hover: '',
                    disabled: 'var(--error-900, #4A040A)',
                },
                warning: {
                    default: 'var(--warning-700, #802D00)',
                    hover: '',
                    disabled: 'var(--warning-900, #441704)',
                },
                yellow: {
                    default: 'var(--yellow-800, #5C2900)',
                    hover: '',
                    disabled: 'var(--yellow-900, #3D1A00)',
                },
                purple: {
                    default: 'var(--purple-700, #46279B)',
                    hover: '',
                    disabled: 'var(--purple-900, #221056)',
                },
            },
            moderate: {
                primary: {
                    default: 'var(--neutral-750, #30363D)',
                    hover: '',
                    disabled: '',
                },
                'invert-primary': {
                    default: 'var(--neutral-300, #E1E5EA)',
                    hover: '',
                    disabled: '',
                },
                secondary: {
                    default: '',
                    hover: '',
                    disabled: '',
                },
                tertiary: {
                    default: '',
                    hover: '',
                    disabled: '',
                },
                brand: {
                    default: 'var(--brand-800, #003270)',
                    hover: '',
                    disabled: '',
                },
                success: {
                    default: 'var(--success-700, #005C3D)',
                    hover: '',
                    disabled: '',
                },
                error: {
                    default: 'var(--error-800, #63080D)',
                    hover: '',
                    disabled: '',
                },
                warning: {
                    default: 'var(--warning-700, #802D00)',
                    hover: '',
                    disabled: '',
                },
                yellow: {
                    default: 'var(--yellow-800, #5C2900)',
                    hover: '',
                    disabled: '',
                },
                purple: {
                    default: 'var(--purple-700, #46279B)',
                    hover: '',
                    disabled: '',
                },
            },
            emphasis: {
                primary: {
                    default: 'var(--neutral-900, #16191D)',
                    hover: '',
                    disabled: '',
                },
                'invert-primary': {
                    default: 'var(--color-neutral-0, #FFF)',
                    hover: '',
                    disabled: '',
                },
                secondary: {
                    default: '',
                    hover: '',
                    disabled: '',
                },
                tertiary: {
                    default: '',
                    hover: '',
                    disabled: '',
                },
                brand: {
                    default: 'var(--brand-300, #61A8FF)',
                    hover: '',
                    disabled: '',
                },
                success: {
                    default: 'var(--success-500, #009965)',
                    hover: '',
                    disabled: '',
                },
                error: {
                    default: 'var(--error-300, #F8636B)',
                    hover: '',
                    disabled: '',
                },
                warning: {
                    default: 'var(--warning-300, #FD9254)',
                    hover: '',
                    disabled: '',
                },
                yellow: {
                    default: 'var(--yellow-300, #FEC553)',
                    hover: '',
                    disabled: '',
                },
                purple: {
                    default: 'var(--purple-300, #B49DFE)',
                    hover: '',
                    disabled: '',
                },
            },
        },
    },
    visibility: {
        lightVisible: 'none',
        darkVisible: 'block',
    },
    elevation: {
        elevationCard:
            '0px 1px 2px rgba(0, 0, 0, 0.4), 0px 12px 24px -16px rgba(0, 0, 0, 0.6), inset 0px 1px 0px rgba(255, 255, 255, 0.05)',
        elevationLift:
            '0px 4px 8px -2px rgba(0, 0, 0, 0.5), 0px 24px 40px -16px rgba(0, 0, 0, 0.8), inset 0px 1px 0px rgba(255, 255, 255, 0.09)',
        elevationPopover:
            '0px 4px 8px rgba(0, 0, 0, 0.32), 0px 24px 48px -8px rgba(0, 0, 0, 0.72), inset 0px 1px 0px rgba(255, 255, 255, 0.06)',
    },
    legacyColors: {
        text: {
            textPrimary: 'var(--neutral-0, #ffffff)',
            textSecondary: 'var(--neutral-600, #b2b9c7)',
            textDisabled: 'var(--neutral-700, #5b6271)',
            textAction: 'var(--neutral-0, #ffffff)',
            textAction2: 'var(--neutral-900, #16191D)',
            textBrand: 'var(--brand-300, #0673f9)',
            textSuccess: 'var(--success-300, #13b97c)',
            textError: 'var(--error-300, #ee3f44)',
            textWarning: 'var(--warning-300, #f37216)',
            textYellow: 'var(--yellow-300, #f59700)',
            textPurple: 'var(--purple-300, #b49dfe)',
        },
        background: {
            bgPrimary: 'var(--neutral-1000, #0b0c0e)',
            bgSecondary: 'var(--neutral-900, #16191d)',
            bgTertiary: 'var(--neutral-800, #23282f)',
            bgBrand: 'var(--brand-900, #002452)',
            bgSuccess: 'var(--success-800, #003d29)',
            bgError: 'var(--error-900, #4a040a)',
            bgWarning: 'var(--warning-900, #441704)',
            bgYellow: 'var(--yellow-900, #3d1a00)',
            bgPurple: 'var(--purple-800, #331d72)',
            bgDisabled: 'var(--neutral-800, #23282F)',

            bgActionBrand: 'var(--brand-500, #0673f9)',
            bgActionSuccess: 'var(--success-500, #009965)',
            bgActionError: 'var(--error-500, #d22d3a)',
            bgActionWarning: 'var(--warning-400, #f37216)',
            bgActionYellow: 'var(--yellow-400, #f59700)',
            bgActionPurple: 'var(--purple-600, #6138d3)',

            bgInvertPrimary: 'var(--neutral-0, #ffffff)',
            bgInvertSecondary: 'var(--neutral-100, #F6F7F9)',
            bgInvertTertiary: 'var(--neutral-200, #edeff3)',

            bgPrimaryHover: 'var(--neutral-900, #16191D)',
            bgInvertPrimaryHover: 'var(--neutral-100, #F6F7F9)',
            bgActionBrandHover: 'var(--brand-400, #2989FF)',
            bgActionSuccessHover: 'var(--success-400, #13B97C)',
            bgActionErrorHover: 'var(--error-400, #EE3F44)',
            bgActionWarningHover: 'var(--warning-300, #FD9254)',
            bgActionYellowHover: 'var(--yellow-400, #F37216)',
        },
        border: {
            border: 'var(--neutral-750, #30363d)',
            borderBrand: 'var(--brand-800, #003270)',
            borderSuccess: 'var(--success-700, #005c3d)',
            borderError: 'var(--error-800, #63080d)',
            borderWarning: 'var(--warning-700, #802d00)',
            borderYellow: 'var(--yellow-800, #5c2900)',
            borderPurple: 'var(--purple-700, #46279b)',
            borderNeutral: 'var(--neutral-800, #23282F)',
        },
    },
};

export default DARK_THEME_CONFIG;
