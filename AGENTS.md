# grauity (@newtonschool/grauity) - AI Agent Guide

This guide provides comprehensive information about grauity components, their props, and types to help AI coding assistants understand and correctly implement components in this design system.

> **Note:** the library is **grauity** (pronounced "gravity"), published as `@newtonschool/grauity`. It is unrelated to the similarly-named "Gravity UI" design system. For a shorter index of just the closed enum values, see [llms.txt](./llms.txt).

## Library Overview

grauity is a comprehensive React component library built with TypeScript. All components use the `NS` prefix (e.g., `NSButton`, `NSModal`) and are imported from the published package `@newtonschool/grauity` (source barrel: `ui/index.ts`).

## Core Design Tokens

### Color System

grauity uses a systematic color naming convention that follows the structure: `--<category>-<intensity>-<name>-<state>`. Understanding this system is crucial for proper component styling.

#### Color Categories
1. **Background Colors (`bg`)**: Used for component backgrounds, surfaces, and containers
2. **Text Colors (`text`)**: Used for all text content and typography
3. **Border Colors (`border`)**: Used for borders, dividers, and outlines

#### Color Intensities
- **`subtle`**: Light, understated colors for backgrounds and secondary elements
- **`moderate`**: Medium intensity colors for standard UI elements
- **`emphasis`**: High contrast colors for important elements and primary actions

#### Color Names
- **Neutral**: `primary`, `secondary`, `tertiary` - Grayscale colors for general UI
- **Semantic**: `success`, `warning`, `error` - Status and feedback colors
- **Brand**: `brand` - Primary brand identity color (typically blue)
- **Accent**: `yellow`, `purple` - Additional accent colors

#### Color States
- **`default`**: Normal/rest state
- **`hover`**: Mouse hover interaction state
- **`disabled`**: Inactive/disabled state

#### Component Color Props
- **Action Colors**: `brand`, `success`, `warning`, `error` (for buttons, form fields, interactive elements)
- **Text Colors**: `primary`, `secondary`, `brand`, `success`, `warning`, `error`, `yellow`, `purple` (for typography)

### Design Token Reference

#### Foundational Color Palette
```css
/* Neutral Colors (Grayscale) */
--neutral-0: #FFFFFF;     /* Pure white */
--neutral-100: #F6F7F9;   /* Very light gray */
--neutral-200: #EDEFF3;   /* Light gray */
--neutral-300: #E1E5EA;   /* Medium light gray */
--neutral-400: #C9CFD9;   /* Medium gray */
--neutral-500: #B2B9C7;   /* Medium gray */
--neutral-600: #8C95A6;   /* Medium dark gray */
--neutral-700: #5B6271;   /* Dark gray */
--neutral-750: #30363D;   /* Very dark gray */
--neutral-800: #23282F;   /* Near black */
--neutral-900: #16191D;   /* Very dark */
--neutral-1000: #0B0C0E;  /* Almost black */

/* Brand Colors (Blue) */
--brand-0: #E5F1FF;       /* Very light blue */
--brand-100: #C2DDFF;     /* Light blue */
--brand-200: #94C4FF;     /* Medium light blue */
--brand-300: #61A8FF;     /* Medium blue */
--brand-400: #2989FF;     /* Medium bright blue */
--brand-500: #0673F9;     /* Primary brand blue */
--brand-600: #005ED1;     /* Dark blue */
--brand-700: #004599;     /* Very dark blue */
--brand-800: #003270;     /* Near navy */
--brand-900: #002452;     /* Navy */

/* Success Colors (Green) */
--success-0: #D9FCED;     /* Very light green */
--success-100: #ACF7D3;   /* Light green */
--success-200: #7EE7B8;   /* Medium light green */
--success-300: #50CE99;   /* Medium green */
--success-400: #13B97C;   /* Medium bright green */
--success-500: #009965;   /* Primary success green */
--success-600: #007A51;   /* Dark green */
--success-700: #005C3D;   /* Very dark green */
--success-800: #003D29;   /* Forest green */
--success-900: #002D1E;   /* Deep green */

/* Warning Colors (Orange) */
--warning-0: #FFF1E5;     /* Very light orange */
--warning-100: #FFD2BA;   /* Light orange */
--warning-200: #FFB286;   /* Medium light orange */
--warning-300: #FD9254;   /* Medium orange */
--warning-400: #F37216;   /* Medium bright orange */
--warning-500: #DE5A02;   /* Primary warning orange */
--warning-600: #A83E00;   /* Dark orange */
--warning-700: #802D00;   /* Very dark orange */
--warning-800: #5C1F00;   /* Deep orange */
--warning-900: #441704;   /* Near brown */

/* Error Colors (Red) */
--error-0: #FFE5E7;       /* Very light red */
--error-100: #FBBBBF;     /* Light red */
--error-200: #FA9499;     /* Medium light red */
--error-300: #F8636B;     /* Medium red */
--error-400: #EE3F44;     /* Medium bright red */
--error-500: #D22D3A;     /* Primary error red */
--error-600: #A01B22;     /* Dark red */
--error-700: #7E1219;     /* Very dark red */
--error-800: #63080D;     /* Deep red */
--error-900: #4A040A;     /* Near maroon */

/* Accent Colors */
--yellow-0: #FFF3D6;      /* Very light yellow */
--yellow-400: #FEB000;    /* Bright yellow */
--yellow-500: #F59700;    /* Primary yellow */

--purple-0: #F5E5FF;      /* Very light purple */
--purple-400: #967CFD;    /* Bright purple */
--purple-500: #7B55EE;    /* Primary purple */
```

#### Semantic Color Variables (Theme-Aware)
```css
/* Modern Color System (follows --category-intensity-name-state pattern) */
--bg-subtle-primary-default: var(--neutral-0);
--bg-subtle-primary-hover: var(--neutral-100);
--bg-subtle-primary-disabled: var(--neutral-200);

--bg-emphasis-brand-default: var(--brand-500);
--bg-emphasis-brand-hover: var(--brand-400);
--bg-emphasis-brand-disabled: var(--brand-200);

--text-emphasis-primary-default: var(--neutral-900);
--text-emphasis-primary-disabled: var(--neutral-600);

--border-subtle-primary-default: var(--neutral-300);
--border-subtle-primary-disabled: var(--neutral-200);

/* Legacy Color System (for backward compatibility) */
--text-primary: var(--neutral-900);      /* Main text color */
--text-secondary: var(--neutral-600);    /* Secondary text color */
--text-brand: var(--brand-500);          /* Brand text color */
--text-success: var(--success-500);      /* Success text color */
--text-error: var(--error-500);          /* Error text color */
--text-warning: var(--warning-500);      /* Warning text color */

--bg-primary: var(--neutral-0);          /* Main background */
--bg-secondary: var(--neutral-100);      /* Secondary background */
--bg-brand: var(--brand-500);            /* Brand background */
--bg-success: var(--success-500);        /* Success background */
--bg-error: var(--error-500);            /* Error background */
--bg-warning: var(--warning-500);        /* Warning background */

--border: var(--neutral-300);            /* Default border */
--border-brand: var(--brand-500);        /* Brand border */
--border-success: var(--success-500);    /* Success border */
--border-error: var(--error-500);        /* Error border */
--border-warning: var(--warning-500);    /* Warning border */
```

#### Spacing System
```css
/* Spacing tokens (8px grid system) */
--spacing-0px: 0px;       --spacing-32px: 32px;
--spacing-4px: 4px;       --spacing-40px: 40px;
--spacing-8px: 8px;       --spacing-48px: 48px;
--spacing-12px: 12px;     --spacing-56px: 56px;
--spacing-16px: 16px;     --spacing-64px: 64px;
--spacing-20px: 20px;     --spacing-80px: 80px;
--spacing-24px: 24px;     --spacing-128px: 128px;
--spacing-28px: 28px;     --spacing-160px: 160px;
```

#### Typography System
```css
/* Font sizes */
--font-size-12px: 12px;   --font-size-32px: 32px;
--font-size-14px: 14px;   --font-size-40px: 40px;
--font-size-16px: 16px;   --font-size-48px: 48px;
--font-size-18px: 18px;   --font-size-56px: 56px;
--font-size-20px: 20px;   --font-size-64px: 64px;
--font-size-24px: 24px;   --font-size-96px: 96px;
--font-size-28px: 28px;

/* Font weights */
--font-weight-400: 400;   /* Regular */
--font-weight-450: 450;   /* Medium */
--font-weight-500: 500;   /* Medium */
--font-weight-550: 550;   /* Semibold */
--font-weight-600: 600;   /* Semibold */
--font-weight-700: 700;   /* Bold */

/* Font families */
--font-family: "Mona Sans", sans-serif;
--font-family-code: "Fira Code", monospace;
```

#### Border Radius System
```css
--corner-radius-0px: 0px;
--corner-radius-4px: 4px;
--corner-radius-8px: 8px;
--corner-radius-12px: 12px;
--corner-radius-16px: 16px;
--corner-radius-24px: 24px;
--corner-radius-50percent: 50%;    /* Circular */
```

#### Z-Index System
```css
--z-index-tooltip: 3000;
--z-index-overlay-hoc: 2000;
--z-index-dropdown: 1400;
--z-index-modal: 1100;
--z-index-drawer: 1000;
--z-index-floating-action-button: 500;
```

#### Motion System
```css
/* Durations */
--motion-duration-0ms | 50ms | 100ms | 150ms | 200ms | 250ms | 300ms | 400ms | 600ms

/* Easings: use enter for things that appear, exit for things that leave, move for things that change place */
--motion-ease-enter  --motion-ease-exit  --motion-ease-move  --motion-ease-hover  --motion-ease-drawer
--motion-spring-standard  --motion-spring-gentle  --motion-spring-celebrate

/* Roles: duration and easing together. Prefer these. */
--motion-listitem-hover: 50ms;      --motion-control-hover: 100ms;     --motion-control-press: 150ms;
--motion-popover-enter: 150ms;      --motion-popover-exit: 100ms;
--motion-modal-enter: 250ms;        --motion-modal-exit: 200ms;
--motion-drawer-enter: 300ms;       --motion-drawer-exit: 200ms;
--motion-disclosure-enter: 200ms;   --motion-disclosure-exit: 150ms;
--motion-progress: 400ms;

/* Distances and scales. They become 0px and 1 when the user asks for less motion. */
--motion-distance-4px | 8px | 16px
--motion-press-scale: 0.97;  --motion-popover-scale: 0.96;  --motion-modal-scale: 0.95;
```

```css
.card { transition: box-shadow var(--motion-control-hover, 100ms ease); }
```

Do not animate `width`, `height`, `top` or `left`. Animate `transform` and `opacity`.

#### Elevation System
```css
--elevation-raised;     /* cards */
--elevation-popover;    /* menus, popovers, tooltips */
--elevation-floating;   /* floating panels */
--elevation-dialog;     /* modals */
```

Each theme has its own values. Do not write a raw `box-shadow`.

#### Breakpoints
| Name | Last width | `media.upTo(name)` | `media.above(name)` |
|---|---|---|---|
| `mobile` | 600px | `max-width: 600px` | `min-width: 601px` |
| `tablet` | 768px | `max-width: 768px` | `min-width: 769px` |
| `laptop` | 1024px | `max-width: 1024px` | `min-width: 1025px` |
| `desktop` | 1200px | `max-width: 1200px` | `min-width: 1201px` |

```ts
import { media } from '@newtonschool/grauity/foundations';

const Panel = styled.div`
    ${media.upTo('mobile')} { padding: var(--spacing-16px, 16px); }
    ${media.reducedMotion} { animation: none; }
`;
```

`@newtonschool/grauity/foundations` exports `BREAKPOINTS`, `media`, `MOTION_DURATIONS`, `MOTION_EASINGS`, `MOTION_TRANSITIONS` (for framer-motion) and the keyframes `spin`, `shimmer`, `pulse`, `fadeIn`, `fadeInUp`, `scaleIn`. The main package exports the same constants as `NS_BREAKPOINTS`, `nsMedia`, `NS_MOTION_DURATIONS`, `NS_MOTION_EASINGS` and `NS_MOTION_TRANSITIONS`.

#### Hooks
| Hook | Use |
|---|---|
| `useNSEscapeKey(isActive, handler)` | Only the layer on top reacts to Escape |
| `useNSFocusTrap(ref, isActive)` | Keeps Tab inside an element |
| `useNSReturnFocus(ref, isEnabled)` | Gives focus back to the trigger on unmount |
| `useNSDisableBodyScroll(isLocked)` | Counts locks, so nested dialogs work |
| `useNSControllableState(value, defaultValue, onChange)` | One state for controlled and uncontrolled use |
| `useNSCopyToClipboard(resetAfter)` | Returns `{ isCopied, copy }` |
| `useNSMergedRefs(...refs)` | Joins refs |
| `useNSClickAway(...)` | Reacts to a click outside |

### Common Component Patterns
- All components extend appropriate HTML element props (e.g., `HTMLButtonElement` for buttons)
- Most components support `className` and `style` props for customization
- Form components typically include validation states (`errorMessage`, `helpMessage`)
- Interactive components support disabled states

## Component Reference

### 1. Button Components

#### NSButton
```typescript
interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'tertiary' | 'text'   // Default: 'primary'
  color?: 'brand' | 'neutral' | 'error' | 'success' | 'warning' | 'yellow' | 'purple'  // Default: 'brand'
  size?: 'extra-small' | 'small' | 'medium' | 'large' | 'extra-large'  // Default: 'medium'
  icon?: grauityIconName                             // Optional icon
  iconSize?: grauityIconSizeName                     // Default: '20'
  iconPosition?: 'left' | 'right'                   // Default: 'left'
  disabled?: boolean                                 // Default: false
  loading?: boolean                                  // Default: false
  fullWidth?: boolean                                // Default: false
  type?: 'button' | 'submit' | 'reset'              // Default: 'button'
  showAnimationOnClick?: boolean                     // Default: true
  href?: string                                      // Renders an <a>
  target?: string
  rel?: string                                       // Default: 'noopener noreferrer' for target="_blank"
  as?: React.ElementType                             // For example a router link
  children: React.ReactNode
}
```
NSIconButton takes `href`, `target`, `rel` and `as` too.

#### NSIconButton
```typescript
interface IconButtonProps {
  variant?: 'primary' | 'secondary' | 'tertiary' | 'text'
  color?: 'brand' | 'neutral' | 'error' | 'success' | 'warning' | 'yellow' | 'purple'
  size?: 'extra-small' | 'small' | 'medium' | 'large' | 'extra-large'
  icon: grauityIconName                              // Required
  iconSize?: grauityIconSizeName
  disabled?: boolean
  loading?: boolean
  onClick?: (e?: any) => void
}
```

### 2. Typography

#### NSTypography
```typescript
interface TypographyProps {
  variant: TypographyVariantType                     // Required
  color?: string        // A CSS color VALUE, not a keyword. Use a token: 'var(--text-emphasis-error-default, #d22d3a)'
  as?: any                                          // HTML element type
  textAlign?: string
  textTransform?: string
  fontSize?: string
  lines?: number                                    // Cuts the text after N lines
  children: React.ReactNode
}
// DOM props such as id, style, role and aria-* go to the element.

// All 27 TypographyVariantType values:
// Display:   'display-bd-d1' | 'display-bd-d2' | 'display-bd-d3'
// Heading:   'heading-sb-h1' | 'heading-sb-h2' | 'heading-sb-h3' | 'heading-sb-h4' | 'heading-sb-h5' | 'heading-sb-h6'
// Para (sb): 'paragraph-sb-p1' | 'paragraph-sb-p2' | 'paragraph-sb-p3' | 'paragraph-sb-p4' | 'paragraph-sb-l1' | 'paragraph-sb-l2'
// Para (md): 'paragraph-md-p1' | 'paragraph-md-p2' | 'paragraph-md-p3' | 'paragraph-md-p4' | 'paragraph-md-c1' | 'paragraph-md-l1' | 'paragraph-md-l2'
// Overline:  'overline-sb-ol1' | 'overline-sb-ol2'
// Action:    'action-sb-p1' | 'action-sb-p2' | 'action-sb-lk1'
```

### 3. Form Components

#### NSTextField
```typescript
interface TextFieldProps {
  name: string                                       // Required
  label?: string
  placeholder?: string
  type?: HTMLInputTypeAttribute                      // Default: 'text'
  value?: string
  isRequired?: boolean                               // Default: false
  isDisabled?: boolean                               // Default: false
  isReadOnly?: boolean                               // Default: false
  errorMessage?: string
  helpMessage?: string
  size?: 'small' | 'medium' | 'large' | 'extra-large'  // Default: 'medium'
  color?: 'brand' | 'success' | 'warning' | 'error' // Default: 'brand'
  inputMode?: 'none' | 'text' | 'search' | 'email' | 'tel' | 'url' | 'numeric' | 'decimal' // Default: 'text'
  adornments?: {
    start?: React.ReactNode
    end?: React.ReactNode
  }
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void
  onBlur?: (event: React.FocusEvent<HTMLInputElement>) => void
  id?: string                                        // Default: the value of name
  maxLength?: number                                 // Shows a counter
  shouldEnforceMaxLength?: boolean                   // Default: false. Stops the input at maxLength
}
```
`aria-*`, `data-*` and other DOM props go to the input.

#### NSTextArea
Same field props as NSTextField, plus `rows`, `cols`, `isAutoResize` (default `false`) and `maxRows`. It takes a ref.

#### NSOtpInput
`name`, `onChange`, `length` (default `4`), `type` (`'numeric' | 'alphanumeric'`, default `'numeric'`), `isFluid` (default `false`: the boxes share the width of the row).

#### NSRangeInput
`value` (`{ min, max }`), `onChange`, `minValue`, `maxValue`, `step`, `mode` (`'range' | 'single'`, default `'range'`; `'single'` changes only `max`), `isDisabled`, `formatValue(value)`, `ariaLabel`. `onChange` fires only when the user moves a thumb.

#### NSCheckbox
```typescript
interface CheckboxProps {
  name: string                                       // Required
  label?: string
  size?: 'small' | 'medium' | 'large'              // Default: 'medium'
  color?: 'brand' | 'success' | 'warning' | 'error' // Default: 'brand'
  isRequired?: boolean                               // Default: false
  isDisabled?: boolean                               // Default: false
  isChecked?: boolean                                // Default: false
  isIndeterminate?: boolean                          // Default: false
  value?: string | number
  helpMessage?: string
  errorMessage?: string
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void
}
```

#### NSDropdown
```typescript
interface DropdownProps {
  name: string                                       // Required
  label?: string
  placeholder?: string                               // Default: 'Select'
  isRequired?: boolean                               // Default: false
  isDisabled?: boolean                               // Default: false
  helpMessage?: string
  errorMessage?: string
  color?: 'brand' | 'success' | 'warning' | 'error' // Default: 'brand'
  showSelectedValueOnTrigger?: boolean               // Default: true
  trigger?: React.ReactNode                          // Custom trigger element
  items: BaseItemOptionProps[]                       // Dropdown items
  multiple?: boolean                                 // Enable multi-select
  size?: 'small' | 'medium' | 'large' | 'extra-large'  // Default: 'medium'
  ariaLabel?: string                                 // Needed when there is no label
  className?: string                                 // Goes to the menu
  triggerClassName?: string                          // Goes to the field
}
```
Escape closes the menu and does not apply a value. NSDropdownMenu alone takes `onEscape` and `onTabOut`.

### 4. Data Display

#### NSTable
```typescript
interface TableProps {
  columns?: TableColumn[]                            // Table structure
  rows?: TableRow[]                                 // Table data
  condensed?: boolean                               // Default: true (reduced padding)
  striped?: boolean                                 // Default: false (alternating row colors)
  borderAround?: boolean                            // Default: true
  borderWithin?: boolean                            // Default: true
  hoverable?: boolean                               // Default: false
  loading?: boolean                                 // Default: false. Shows skeleton rows
  capitalizeHeaders?: boolean                       // Default: false
  highlightHeaders?: boolean                        // Default: true
  emptyState?: React.ReactNode                      // Shows when there are no rows
  isScrollable?: boolean                            // Default: false. Scrolls on a small screen
  hasStickyHeader?: boolean                         // Default: false
  ariaLabel?: string
}

interface TableColumn {
  key: string                                       // Required
  display: string                                   // Required
  width?: string
  align?: 'left' | 'right' | 'center'             // Default: 'center'
  rowSpan?: number                                  // Default: 1
  colSpan?: number                                  // Default: 1
}
```

### 5. Overlay Components

#### NSModal
```typescript
interface ModalProps {
  isOpen: boolean                                   // Required
  title?: React.ReactNode
  description?: string
  children?: React.ReactNode                        // Modal body content
  hideOnClickAway: boolean                         // Required
  blurBackground?: boolean                          // Default: false
  showCloseButton?: boolean                         // Default: false
  width?: string                                    // Default: '500px'
  height?: string                                   // Default: 'auto'
  maxWidth?: string                                 // Default: '95vw'
  maxHeight?: string                                // Default: '95vh'
  animatePresence?: false | 'slide' | 'slide-reverse' | 'fade' | 'emanate' // Default: 'fade'
  onClose?: () => void
  closeOnEscape?: boolean                           // Default: the value of hideOnClickAway
  onCloseWithReason?: (reason: 'escape' | 'overlay' | 'close-button') => void  // Fires together with onClose
  isBodyScrollable?: boolean                        // Default: false. Title and actions stay in place
  ariaLabel?: string                                // Needed when there is no title
}
```

NSModal keeps focus inside while it is open and gives it back to the trigger.

#### NSResponsiveModal
NSModal on a wide screen, NSBottomSheet on a small screen. It takes the NSModal props, plus:
```typescript
{
  hideOnClickAway?: boolean                         // Default: true
  breakpoint?: 'mobile' | 'tablet'                  // Default: 'mobile'
  sheetHeight?: string                              // Default: 'auto'
}
```

#### NSDrawer and NSBottomSheet
Both accept `title`, `showCloseButton`, `closeOnEscape` (default: the value of `closeOnBackdropClick`), `onCloseWithReason` and `ariaLabel`. NSBottomSheet accepts `height="auto"`.

#### NSTooltip
`delay` (ms, default `0`) and `isPortaled` (default `false`: use it when a parent cuts the tooltip). It opens on hover and on keyboard focus, and closes on Escape.

#### NSAlert
```typescript
interface AlertProps {
  type?: 'default' | 'outlined' | 'filled'         // Default: 'default'
  variant?: 'primary' | 'success' | 'warning' | 'error' | 'default' // Default: 'primary'
  icon?: grauityIconName | 'auto' | null            // Default: null
  title?: React.ReactNode
  description?: React.ReactNode
  showCloseButton?: boolean                         // Default: false
  actionButtons?: ButtonProps[]                     // Action buttons array
  inlineButtons?: boolean                           // Default: false
  maxWidth?: string                                 // Default: '440px'
  alignItems?: 'start' | 'center' | 'end'           // Default: 'start'. 'center' puts the icon on the centre of the text
  iconSize?: grauityIconSizeName                    // Default: '20'
  style?: React.CSSProperties
  onClose?: () => void
}
```
```jsx
<NSAlert alignItems="center" icon="auto" title="Saved" description="All changes are saved." />
```

### 6. Navigation

#### NSTab
```typescript
interface TabProps {
  size?: 'small' | 'medium' | 'large' | 'extra-large' // Default: 'medium'
  variant?: 'rounded' | 'bordered'                  // Default: 'bordered'
  children?: React.ReactNode                        // Tab content
  subText?: React.ReactNode                         // Optional subtext
  icon?: grauityIconName                            // Optional icon
  iconSize?: grauityIconSizeName                    // Default: '20'
  iconPosition?: 'left' | 'right' | 'top' | 'bottom' // Default: 'left'
  isActive?: boolean                                // Default: false
  disabled?: boolean                                // Default: false
  onClick?: () => void
  ariaControls?: string                             // Associated tabpanel ID
  suffix?: React.ReactNode                          // Content after the text
}
```
NSTabList skips disabled tabs with the arrow keys, takes Home and End, and scrolls when the tabs do not fit.

#### NSPagination, NSTabs and NSAccordion
- NSPagination: `currentPage` makes it controlled.
- NSTabs: `activeTab` makes it controlled.
- NSAccordion: `isDisabled` (default `false`). The header works with Enter and Space.

### 7. Data Input

#### NSIcon

> **`grauityIconName` is a closed set of 483 kebab-case names**, defined as a union in
> [`ui/core/icons/iconTypes.ts`](./ui/core/icons/iconTypes.ts) (and as the `GRAUITY_ICONS` enum).
> Every `icon` / `buttonIcon` / `*IconName` prop in this library takes one of those values.
> An unknown name renders **nothing** - no throw, no console warning - so read the union
> rather than guessing. Most glyphs ship a solid `-filled` counterpart (`star` / `star-filled`).
>
> Names agents commonly guess wrong:
>
> | guessed | actual |
> | --- | --- |
> | `user` | `person` |
> | `user-plus` | `person-plus` |
> | `settings` | `gear` |
> | `trash` | `bin` |
> | `minus` | `minus-circle` (or `remove`) |
> | `calendar` | `calender` *(spelled this way in source)* |
> | `edit` | `pen` |

```typescript
interface IconProps {
  name: grauityIconName                             // Required
  size?: grauityIconSizeName                        // '4'|'8'|'12'|'14'|'16'|'20'|'24'|'28'|'32'|'36'|'40' (default '24')
  color?: string        // A CSS color VALUE, not a keyword (default 'grey')
  disabled?: boolean                                // Inactive state
  loading?: boolean                                 // Loading spinner
  flipped?: grauityFlippedChoiceName               // Flip direction
  rotated?: grauityRotatedChoiceName               // Rotation
  bordered?: boolean                                // Add border
  circular?: boolean                                // Circular background
  fitted?: boolean                                  // Remove margins
  link?: boolean                                    // Link styling
  inverted?: boolean                                // Invert colors
}
```

### 8. Calendar Components

#### NSCalendar (Unified Calendar)
```typescript
interface CalendarProps<T = {}> {
  events: CalendarEvent<T>[]                        // Required
  eventRenderer: (item: CalendarEvent<T>, view: CalendarView) => React.ReactNode // Required
  date: Date                                        // Required
  view?: 'monthly' | 'weekly'                       // Default: 'weekly'
  onViewChange?: (view: CalendarView) => void
  onDateChange?: (date: Date) => void
  shouldShowControls?: boolean
  loading?: boolean
}

interface CalendarEvent<T = {}> {
  id?: string | number
  title?: string
  start: Date                                       // Required
  end: Date                                         // Required
  allDay?: boolean
  render?: (event: CalendarEvent<T>) => React.ReactNode
  focused?: boolean
}
```

### 9. Layout and Basics

These components take a ref, `className`, `style` and DOM props on the root element. NSSwitch gives `ref` and `id` to its input.

#### NSStack, NSInline and NSGrid
```typescript
interface StackProps {
  gap?: SpacingValue                                // A spacing token value such as '16px'. Default: '16px' (NSInline: '8px')
  align?: 'start' | 'center' | 'end' | 'stretch' | 'baseline'  // Default: 'stretch' (NSInline: 'center')
  justify?: 'start' | 'center' | 'end' | 'between'  // Default: 'start'
  as?: React.ElementType
}
// NSInline takes the same props. It is horizontal and it wraps.

interface GridProps {
  columns?: number | { mobile?: number; tablet?: number; laptop?: number; desktop?: number }  // Default: 1
  minColumnWidth?: string                           // Fits as many columns as possible. It wins over columns
  gap?: SpacingValue                                // Default: '16px'
  align?: 'start' | 'center' | 'end' | 'stretch'    // Default: 'stretch'
  justify?: 'start' | 'center' | 'end' | 'stretch'  // Default: 'stretch'
}
```
A missing key in `columns` keeps the value of the smaller range.

```jsx
<NSGrid columns={{ mobile: 1, tablet: 2, desktop: 4 }} gap="16px">...</NSGrid>
```

#### NSCard
```typescript
interface CardProps {
  variant?: 'outlined' | 'elevated' | 'filled'      // Default: 'outlined'
  padding?: SpacingValue                            // Default: '16px'
  onClick?: (event) => void                         // Makes the whole card one button
  href?: string                                     // Makes the whole card one link
  target?: string
  rel?: string
  ariaLabel?: string                                // Name of the action. Default: the text of the card
}
```
```jsx
<NSCard onClick={openCourse} ariaLabel="Open course">
  <NSCard.Header>...</NSCard.Header>
  <NSCard.Body>...</NSCard.Body>
  <NSCard.Footer><NSButton>Join</NSButton></NSCard.Footer>
</NSCard>
```
Buttons inside a clickable card keep their own click.

#### NSStatTile
```typescript
interface StatTileProps extends CardProps {
  label: React.ReactNode                            // Required
  value?: React.ReactNode
  change?: { value: React.ReactNode; direction: 'up' | 'down' | 'flat'; color?: 'success' | 'error' | 'neutral' }
  helperText?: React.ReactNode
  icon?: grauityIconName
  color?: 'neutral' | 'brand' | 'success' | 'warning' | 'error' | 'yellow' | 'purple'  // Colour of the icon. Default: 'neutral'
  isLoading?: boolean
}
```

#### NSAsyncState, NSEmptyState, NSSkeleton and NSSpinner
Use NSAsyncState for the loading, error, empty and content states of a request.
```jsx
<NSAsyncState
  isLoading={isLoading}
  isRefreshing={isFetching && !!data}
  error={error}
  isEmpty={!data?.length}
  onRetry={refetch}
  skeleton={<NSSkeleton.TableRows rows={3} columns={5} />}
  emptyState={<NSEmptyState title="No assignments yet" />}
>
  {() => <AssignmentList items={data} />}
</NSAsyncState>
```
- `isRefreshing` keeps the content on the page. Set it only when data exists.
- NSEmptyState: `title` (required), `description`, `variant` (`'default' | 'error' | 'search'`), `icon`, `illustration`, `actions`, `size` (`'small' | 'medium'`).
- NSSkeleton parts: `NSSkeleton.Text` (`lines`), `NSSkeleton.Avatar` (`size`), `NSSkeleton.Card` (`lines`), `NSSkeleton.TableRows` (`rows`, `columns`). Put several parts in one `<NSSkeleton label="Loading">` to announce them once.
- NSSpinner: `size` (`'small' | 'medium' | 'large'`), `color` (a CSS value), `label` (default `'Loading'`; `null` makes it decorative).

#### NSSwitch
```typescript
interface SwitchProps {
  name?: string
  value?: string
  label?: React.ReactNode
  labelPosition?: 'left' | 'right'                  // Default: 'right'
  helpMessage?: string
  size?: 'small' | 'medium' | 'large'               // Default: 'medium'
  isChecked?: boolean                               // Controlled
  defaultChecked?: boolean                          // Uncontrolled. Default: false
  isDisabled?: boolean
  isLoading?: boolean
  onChange?: (isChecked: boolean) => void
  ariaLabel?: string                                // Required when there is no label
}
```

#### NSAvatar and NSAvatarGroup
`src`, `name`, `size` (`'extra-small' | 'small' | 'medium' | 'large' | 'extra-large'`), `status` (`'online' | 'away' | 'busy' | 'offline'`), `statusLabel`. The image falls back to initials, then to an icon. NSAvatarGroup takes `max`, `size` and `ariaLabel`.

#### NSProgressBar
`value`, `max` (default `100`), `label`, `valueText`, `color` (`'brand' | 'success' | 'warning' | 'error' | 'yellow' | 'purple'`), `size` (`'small' | 'medium' | 'large'`), `isIndeterminate`, `ariaLabel`.

#### NSCopyButton, NSReadMore, NSDivider and NSVisuallyHidden
- NSCopyButton: `text` (required), `label`, `copiedLabel`, `failedLabel`, `isIconOnly`, `isDisabled`, `onCopy(isCopied)`, plus `variant`, `color` and `size` of NSButton.
- NSReadMore: `lines` (default `3`), `moreLabel`, `lessLabel`, `isExpanded`, `defaultExpanded`, `onToggle(isExpanded)`. The button shows only when the text does not fit.
- NSDivider: `orientation` (`'horizontal' | 'vertical'`), `label`.
- NSVisuallyHidden: `as` (default `'span'`), `isFocusable` (shows on focus, for skip links).

### 10. Learning and AI

These components take a ref, `className`, `style` and DOM props on the root element. The NSPromptInput ref goes to the text area. The NSCoachmark ref goes to the card.

#### NSChatThread, NSChatMessage, NSChatThinking, NSChatSources and NSChatSuggestions
```typescript
interface ChatThreadProps {
  children: React.ReactNode
  ariaLabel?: string                                // Default: 'Conversation'
  jumpToLatestLabel?: string                        // Default: 'Jump to latest'
}
interface ChatMessageProps {
  sender: 'user' | 'assistant' | 'system'           // Required
  children?: React.ReactNode
  avatar?: React.ReactNode
  actions?: React.ReactNode                         // Hidden while the message streams
  isStreaming?: boolean                             // Default: false
  errorMessage?: React.ReactNode
  onRetry?: () => void
  retryLabel?: string                               // Default: 'Retry'
}
interface ChatThinkingProps {
  label?: string                                    // Default: 'Thinking'
  isActive?: boolean                                // Default: true
  elapsedSeconds?: number
  steps?: { id?; label; status?: 'pending' | 'active' | 'done' | 'failed' }[]
  isOpen?: boolean
  defaultOpen?: boolean                             // Default: false
  onToggle?: (isOpen: boolean) => void
}
interface ChatSourcesProps {
  sources: { id?; title; url; description? }[]
  title?: string                                    // Default: 'Sources'
  onSourceClick?: (source, index) => void
}
interface ChatSuggestionsProps {
  suggestions: { id?; label; icon? }[]
  onSelect: (suggestion, index) => void
  isDisabled?: boolean                              // Default: false
}
```
The thread follows the newest message until the user scrolls up.

#### NSPromptInput
```typescript
interface PromptInputProps {
  value?: string                                    // Controlled
  defaultValue?: string                             // Default: ''
  onChange?: (value: string) => void
  onSend?: (value: string) => void
  onStop?: () => void
  isStreaming?: boolean                             // Default: false. Send becomes Stop
  isLoading?: boolean                               // Default: false
  isDisabled?: boolean                              // Default: false
  canSend?: boolean                                 // Default: true when there is text
  maxLength?: number                                // Shows a counter
  maxRows?: number                                  // Default: 8
  placeholder?: string                              // Default: 'Ask a question'
  attachments?: React.ReactNode
  tools?: React.ReactNode
}
```
Enter sends. Shift+Enter adds a line. The text clears on send, so restore the draft if the request fails.

#### NSAnswerOptionGroup
```typescript
interface AnswerOptionGroupProps {
  options: { value: string; content: React.ReactNode; isDisabled?: boolean }[]
  isMultiple?: boolean                              // Default: false
  value?: string[]                                  // Controlled
  defaultValue?: string[]
  onChange?: (value: string[]) => void
  label?: React.ReactNode
  ariaLabel?: string
  isSubmitted?: boolean                             // Default: false. Shows the results
  correctValues?: string[]
  explanation?: React.ReactNode
  isLocked?: boolean                                // Default: false
  isDisabled?: boolean                              // Default: false
}
```

#### NSTestCaseList and NSConsoleOutput
```typescript
interface TestCaseListProps {
  testCases: {
    id; status: 'passed' | 'failed' | 'running' | 'hidden' | 'error'
    name?; input?; expectedOutput?; actualOutput?; errorMessage?
    runtime?: string; memory?: string
  }[]
  title?: string                                    // Default: 'Test cases'
  expandedIds?; defaultExpandedIds?; onExpandedChange?: (ids) => void
  emptyMessage?: React.ReactNode
}
interface ConsoleOutputProps { stdout?: string; stderr?: string; title?: string; emptyMessage?: React.ReactNode }
```

#### NSHintLadder
```typescript
interface HintLadderProps {
  hints: { content?; title?; cost?: string; confirmMessage?: React.ReactNode }[]
  solution?: HintLadderStep                         // The last step
  revealedCount?: number                            // Controlled
  defaultRevealedCount?: number                     // Default: 0
  onReveal?: (revealedCount: number) => void
  title?: string                                    // Default: 'Hints'
  isLoading?: boolean                               // Default: false
  isDisabled?: boolean                              // Default: false
}
```

#### NSStreakCalendar
```typescript
interface StreakCalendarProps {
  days: { date: string; level: number; count?: number }[]  // date is 'YYYY-MM-DD', level is 0 to 4
  endDate: string                                   // Required
  startDate?: string                                // Default: 364 days before endDate
  today?: string
  variant?: 'grid' | 'week'                         // Default: 'grid'
  weekStartsOn?: 0 | 1                              // Default: 0
  locale?: string                                   // Default: 'en-US'
  getDayLabel?: (day) => string
  summary?: string
}
```

#### NSLeaderboard
```typescript
interface LeaderboardProps {
  entries: { id; rank: number; name: string; score: React.ReactNode; avatar?; description?; rankChange?: number }[]
  currentUser?: LeaderboardEntry                    // Stays visible when it is not in entries
  scoreLabel?: string                               // Default: 'Score'
  maxHeight?: string                                // Makes the list scroll
  isLoading?: boolean                               // Default: false
  loadingRowCount?: number                          // Default: 5
  emptyMessage?: React.ReactNode
}
```

#### NSCoachmark
```typescript
interface CoachmarkProps {
  steps: { target: RefObject<HTMLElement> | string; content: React.ReactNode; title?: string; placement?: Placement }[]
  isOpen: boolean                                   // Required
  onClose: (reason: 'finished' | 'skipped' | 'unavailable') => void  // Required
  stepIndex?: number                                // Controlled
  defaultStepIndex?: number                         // Default: 0
  onStepChange?: (stepIndex: number) => void
}
```
It skips a step that has no target on the page.

```jsx
<NSChatThread>
  <NSChatMessage sender="user">How does a tree work?</NSChatMessage>
  <NSChatMessage sender="assistant" isStreaming>{answer}</NSChatMessage>
</NSChatThread>
<NSPromptInput onSend={ask} onStop={stop} isStreaming={isStreaming} />
<NSAnswerOptionGroup label="Pick one" options={[{ value: 'a', content: 'O(n)' }]} onChange={setValue} />
```

### 11. Product Components

These components take a ref, `className`, `style` and DOM props. In the four fields, `onChange` gives the value, not the event.

#### NSTimeline
```typescript
interface TimelineProps {
  items?: TimelineItemData[]                        // Or children: <NSTimeline.Item>
  orientation?: 'vertical' | 'horizontal'           // Default: 'vertical'
  align?: 'left' | 'right' | 'alternate'            // Default: 'left'. Vertical only
  size?: 'small' | 'medium'                         // Default: 'medium'
  maxVisibleItems?: number                          // Shows a "Show more" button
  showMoreLabel?: string
  showLessLabel?: string
  isLoading?: boolean                               // Default: false
  ariaLabel?: string
}
interface TimelineItemData {
  id?: string | number
  title?: React.ReactNode
  description?: React.ReactNode
  timestamp?: React.ReactNode
  dateTime?: string                                 // Machine-readable date
  status?: 'completed' | 'current' | 'pending' | 'failed'
  statusLabel?: string
  icon?: grauityIconName
  marker?: React.ReactNode                          // Replaces the marker
  content?: React.ReactNode
}
```

#### NSStepper
```typescript
interface StepperProps {
  steps: { id?; label; description?; status?; isDisabled?: boolean }[]
  activeStep?: number                               // Default: 0
  onStepClick?: (index: number) => void             // Finished steps become buttons
  orientation?: 'horizontal' | 'vertical'           // Default: 'horizontal'
  size?: 'small' | 'medium'                         // Default: 'medium'
  isCompactOnMobile?: boolean                       // Default: true
}
```

#### NSMenu
```typescript
interface MenuProps {
  trigger: React.ReactElement                       // Required
  items: MenuEntry[]                                // Required
  isOpen?: boolean
  defaultOpen?: boolean
  onOpenChange?: (isOpen: boolean) => void
  triggerOn?: 'click' | 'contextmenu'               // Default: 'click'
  placement?: Placement                             // Default: 'bottom-start'
}
type MenuEntry =
  | { label; icon?; description?; shortcut?; isDisabled?; isDanger?; onSelect? }
  | { type: 'checkbox' | 'radio'; label; isChecked; onSelect }
  | { type: 'submenu'; label; items }
  | { type: 'group'; label; items }
  | { type: 'divider' }
```
Use NSMenu for actions. Use NSDropdown to select a form value.

#### NSSegmentedControl and NSChoiceCardGroup
```typescript
interface SegmentedControlProps {
  options: { value: string; label?; icon?; ariaLabel?; isDisabled? }[]
  value?: string
  defaultValue?: string                             // Default: the first enabled option
  onChange?: (value: string) => void
  size?: 'small' | 'medium' | 'large'               // Default: 'medium'
  isFullWidth?: boolean                             // Default: false
  isDisabled?: boolean                              // Default: false
  ariaLabel?: string
}
interface ChoiceCardGroupProps {
  options: { value: string; title; description?; icon?; badge?; isDisabled? }[]
  multiple?: boolean                                // Default: false. The value is then string[]
  value?: string | string[]
  defaultValue?: string | string[]
  onChange?: (value) => void
  label?: React.ReactNode
  columns?: number                                  // Default: 2. One column on mobile
  isRequired?: boolean
  isDisabled?: boolean
  helpMessage?: string
  errorMessage?: string
}
```

#### NSSearchField, NSPasswordField, NSNumberField and NSTagInput
They also take the NSTextField props `label`, `size`, `helpMessage`, `errorMessage`, `isDisabled`, `isReadOnly` and so on.
- NSSearchField: `value`, `defaultValue`, `onChange(value)`, `onSearch(value)`, `debounceDuration` (default `300`), `ariaLabel`.
- NSPasswordField: `name` (required), `value`, `defaultValue`, `onChange(value)`.
- NSNumberField: `name` (required), `value` (`number | null`), `onChange(value)`, `min`, `max`, `step` (default `1`). It limits the value on blur.
- NSTagInput: `name` (required), `value` (`string[]`), `onChange(tags)`, `maxTags`, `validateTag(tag, tags)` returns an error text.

#### NSBreadcrumb, NSPageHeader, NSSidebarNav and NSFilterBar
```typescript
interface BreadcrumbProps {
  items: { label; href?; onClick?; icon? }[]        // The last item is the current page
  maxItems?: number
  renderLink?: (props: NavLinkProps) => React.ReactNode  // For a router link
}
interface PageHeaderProps {
  title: React.ReactNode                            // Required
  description?: React.ReactNode
  breadcrumb?: React.ReactNode
  status?: React.ReactNode
  actions?: React.ReactNode
  tabs?: React.ReactNode
  headingLevel?: 1 | 2 | 3 | 4 | 5 | 6              // Default: 1
}
interface SidebarNavProps {
  groups: { id: string; label?: string; items: SidebarNavItem[] }[]
  activeItemId?: string
  isCollapsed?: boolean                             // Default: false
  renderLink?: (props: NavLinkProps) => React.ReactNode
  ariaLabel?: string                                // Default: 'Main'
}
// SidebarNavItem: { id, label, icon?, href?, onClick?, badge?, isDisabled?, items? }
interface FilterBarProps {
  search?: React.ReactNode
  children?: React.ReactNode                        // Controlled filter fields. A bottom sheet on mobile
  activeFilters?: { id: string; label: string }[]
  onRemoveFilter?: (id: string) => void
  onClearAll?: () => void
  label?: string                                    // Default: 'Filters'
}
```

```jsx
<NSTimeline items={[{ title: 'Applied', status: 'completed' }, { title: 'Interview', status: 'current' }]} />
<NSStepper steps={[{ label: 'Details' }, { label: 'Review' }]} activeStep={1} onStepClick={setStep} />
<NSMenu
  trigger={<NSIconButton icon="kebab-vertical" ariaLabel="More" />}
  items={[{ label: 'Rename', icon: 'pen', onSelect: rename }, { type: 'divider' }, { label: 'Delete', isDanger: true, onSelect: remove }]}
/>
<NSSearchField ariaLabel="Search students" onSearch={search} />
<NSBreadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Batch' }]} />
```

## Common Patterns and Best Practices

### 1. Form Field Pattern
Most form components follow this pattern:
- `name` (required) - field identifier
- `label` - descriptive label
- `isRequired` - validation requirement
- `isDisabled` - disabled state
- `errorMessage` - validation error
- `helpMessage` - helpful guidance
- `onChange` - value change handler

### 2. Size Variants
Standard size options across components:
- `small` - Compact size
- `medium` - Default size (most common)
- `large` - Larger size for emphasis

### 3. Color Usage Guidelines

#### Using Component Color Props
**Action** components accept semantic color *keywords* that map to CSS variables internally. **Typography and Icon do not** — their `color` prop is a raw CSS value. Getting this backwards fails silently (see the warning below).

**For Action Components (Buttons, Form Fields, Interactive Elements):**
```jsx
// Brand color (primary blue) - default for most actions
<NSButton color="brand">Primary Action</NSButton>

// Success color (green) - for positive actions
<NSButton color="success">Save</NSButton>
<NSCheckbox color="success" />

// Warning color (orange) - for cautionary actions
<NSButton color="warning">Proceed with Caution</NSButton>

// Error color (red) - for destructive actions
<NSButton color="error">Delete</NSButton>
<NSTextField color="error" errorMessage="Invalid input" />
```

**For Typography and Icon — pass a CSS value, NOT a keyword:**

> ⚠️ **`NSTypography` `color` is interpolated straight into CSS** (`color: ${$color}` in `Typography.styles.ts`). A keyword like `color="secondary"` emits `color: secondary`, which is not a valid CSS color — the browser discards the declaration and the text silently falls back to primary. Nothing throws, nothing warns. `color="primary"` *appears* to work only because primary is already the fallback.

```jsx
// Primary text color - this is the default, so you can omit `color` entirely
<NSTypography>Main content</NSTypography>

// Secondary text color (lighter gray)
<NSTypography color="var(--text-emphasis-secondary-default, #5b6271)">
  Supporting text
</NSTypography>

// Brand color for emphasis
<NSTypography color="var(--text-emphasis-brand-default, #0673f9)">
  Highlighted brand content
</NSTypography>

// Semantic colors for status messages
<NSTypography color="var(--text-emphasis-success-default, #007a51)">Success message</NSTypography>
<NSTypography color="var(--text-emphasis-error-default, #d22d3a)">Error message</NSTypography>

// ❌ WRONG - renders as primary, silently
// <NSTypography color="error">Error message</NSTypography>
```

#### Custom Color Usage
For advanced styling, use design tokens directly:

**Using Foundational Color Tokens:**
```jsx
// Direct color references for precise control
<div 
  style={{
    backgroundColor: 'var(--neutral-0)',
    border: '1px solid var(--neutral-300)',
    color: 'var(--neutral-900)'
  }}
>
  Using foundational tokens directly
</div>

// Brand color variations
<div className="brand-card">
  <NSTypography style={{ color: 'var(--brand-700)' }}>
    Dark Brand Text
  </NSTypography>
  <NSButton style={{ backgroundColor: 'var(--brand-100)' }}>
    Light Brand Button
  </NSButton>
</div>
```

**Using Semantic Color Variables:**
```jsx
// Modern semantic approach (recommended)
<NSTypography 
  style={{ 
    color: 'var(--text-emphasis-brand-default)',
    backgroundColor: 'var(--bg-subtle-brand-default)'
  }}
>
  Semantic color styling
</NSTypography>

// Legacy semantic approach (for compatibility)
<div 
  style={{
    backgroundColor: 'var(--bg-primary)',
    color: 'var(--text-primary)',
    border: '1px solid var(--border)'
  }}
>
  Legacy semantic styling
</div>
```

**Complete Design Token Usage:**
```jsx
// Comprehensive styling with all design tokens
<div 
  className="custom-card"
  style={{
    // Colors
    backgroundColor: 'var(--bg-primary)',
    color: 'var(--text-primary)',
    border: '1px solid var(--border)',
    
    // Spacing
    padding: 'var(--spacing-24px)',
    margin: 'var(--spacing-16px)',
    gap: 'var(--spacing-12px)',
    
    // Typography
    fontFamily: 'var(--font-family)',
    fontSize: 'var(--font-size-16px)',
    fontWeight: 'var(--font-weight-450)',
    
    // Border radius
    borderRadius: 'var(--corner-radius-12px)',
    
    // Z-index (if needed)
    position: 'relative',
    zIndex: 'var(--z-index-dropdown)'
  }}
>
  <NSTypography 
    variant="heading-sb-h3"
    style={{ 
      color: 'var(--brand-600)',
      marginBottom: 'var(--spacing-8px)'
    }}
  >
    Card Title
  </NSTypography>
  
  <NSTypography 
    variant="paragraph-md-p1"
    style={{ 
      color: 'var(--text-secondary)',
      marginBottom: 'var(--spacing-16px)'
    }}
  >
    Card description with proper spacing and typography.
  </NSTypography>
  
  <NSButton 
    style={{
      backgroundColor: 'var(--success-500)',
      borderRadius: 'var(--corner-radius-8px)',
      padding: 'var(--spacing-12px) var(--spacing-20px)'
    }}
  >
    Action Button
  </NSButton>
</div>

/* CSS Class Approach */
.custom-card {
  background-color: var(--bg-primary);
  border: 1px solid var(--border);
  border-radius: var(--corner-radius-12px);
  padding: var(--spacing-24px);
  font-family: var(--font-family);
}

.custom-card:hover {
  background-color: var(--bg-secondary);
  border-color: var(--border-brand);
}

/* State-based styling */
.custom-card.success {
  background-color: var(--success-0);
  border-color: var(--success-300);
  color: var(--success-700);
}

.custom-card.error {
  background-color: var(--error-0);
  border-color: var(--error-300);
  color: var(--error-700);
}
```

#### Color Mapping Reference

**Component Props to Design Tokens:**
| Component Prop | Modern CSS Variable | Legacy CSS Variable | Foundational Token | Use Case |
|---|---|---|---|---|
| `color="brand"` | `--*-emphasis-brand-*` | `--*-brand` | `--brand-500` | Primary brand actions |
| `color="success"` | `--*-emphasis-success-*` | `--*-success` | `--success-500` | Positive actions/feedback |
| `color="warning"` | `--*-emphasis-warning-*` | `--*-warning` | `--warning-500` | Cautionary actions |
| `color="error"` | `--*-emphasis-error-*` | `--*-error` | `--error-500` | Destructive actions/errors |
| `color="var(--text-emphasis-primary-default)"` (text) | `--text-emphasis-primary-*` | `--text-primary` | `--neutral-900` | Main content |
| `color="var(--text-emphasis-secondary-default)"` (text) | `--text-emphasis-secondary-*` | `--text-secondary` | `--neutral-700` | Supporting content |

**Design Token Categories:**
| Token Category | Purpose | Example Variables |
|---|---|---|
| **Foundational** | Raw color values | `--brand-500`, `--neutral-900`, `--success-400` |
| **Semantic (Modern)** | Theme-aware, follows naming convention | `--bg-emphasis-brand-default`, `--bg-subtle-primary-hover` |
| **Legacy** | Backward compatibility | `--text-primary`, `--bg-brand`, `--border-success` |
| **Spacing** | Layout and spacing | `--spacing-16px`, `--spacing-24px` |
| **Typography** | Text styling | `--font-size-16px`, `--font-weight-450` |
| **Border Radius** | Corner styling | `--corner-radius-8px`, `--corner-radius-50percent` |
| **Z-Index** | Layer management | `--z-index-modal`, `--z-index-tooltip` |

**Color Intensity Guide:**
| Intensity Level | Number Range | Use Case | Example |
|---|---|---|---|
| **0-100** | Lightest tints | Backgrounds, subtle highlights | `--brand-0`, `--success-100` |
| **200-300** | Light colors | Secondary backgrounds, disabled states | `--neutral-200`, `--error-300` |
| **400-500** | Primary colors | Main component colors, default states | `--brand-500`, `--warning-400` |
| **600-700** | Dark colors | Text on light backgrounds, emphasis | `--neutral-700`, `--success-600` |
| **800-900** | Darkest shades | High contrast text, deep backgrounds | `--neutral-900`, `--brand-800` |

#### Dark Mode Considerations
All color variables automatically adapt to theme changes:
```jsx
// These components will automatically adapt to light/dark themes
<GrauityThemeProvider theme="dark">
  <NSButton color="brand">Works in dark mode</NSButton>
  <NSTypography>Adapts to dark theme</NSTypography>
</GrauityThemeProvider>
```

### 4. State Management
Components support common states:
- `disabled` - Non-interactive state
- `loading` - Loading state with spinner
- `isActive` - Active/selected state
- `isOpen` - Open/expanded state (for overlays)

## Few-Shot Examples

### Example 1: Basic Button Usage
```jsx
// Simple primary button
<NSButton onClick={handleClick}>
  Save Changes
</NSButton>

// Secondary button with icon
<NSButton 
  variant="secondary" 
  icon="person-plus" 
  iconPosition="left"
>
  Add User
</NSButton>

// Icon-only button
<NSIconButton 
  icon="gear" 
  variant="tertiary" 
  onClick={openSettings}
/>
```

### Example 2: Form with Validation
```jsx
<form>
  <NSTextField
    name="email"
    label="Email Address"
    type="email"
    isRequired
    placeholder="Enter your email"
    errorMessage={errors.email}
    onChange={handleEmailChange}
  />
  
  <NSCheckbox
    name="newsletter"
    label="Subscribe to newsletter"
    isChecked={subscribeToNewsletter}
    onChange={handleNewsletterChange}
  />
  
  <NSButton type="submit" loading={isSubmitting}>
    {isSubmitting ? 'Submitting...' : 'Submit'}
  </NSButton>
</form>
```

### Example 3: Data Table
```jsx
<NSTable
  columns={[
    { key: 'name', display: 'Name', width: '200px' },
    { key: 'email', display: 'Email', width: '300px' },
    { key: 'role', display: 'Role', align: 'center' }
  ]}
  rows={users.map(user => ({
    name: { display: user.name },
    email: { display: user.email },
    role: { display: user.role }
  }))}
  hoverable
  striped
/>
```

### Example 4: Modal Dialog
```jsx
<NSModal
  isOpen={showModal}
  title="Confirm Action"
  description="Are you sure you want to delete this item?"
  hideOnClickAway={false}
  showCloseButton
  onClose={handleCloseModal}
>
  <div style={{ marginTop: '20px' }}>
    <NSButton 
      variant="primary" 
      color="error" 
      onClick={handleConfirm}
      style={{ marginRight: '10px' }}
    >
      Delete
    </NSButton>
    <NSButton 
      variant="secondary" 
      onClick={handleCloseModal}
    >
      Cancel
    </NSButton>
  </div>
</NSModal>
```

### Example 5: Alert Messages
```jsx
// Success alert with action
<NSAlert
  variant="success"
  icon="auto"
  title="Operation Successful"
  description="Your changes have been saved successfully."
  showCloseButton
  actionButtons={[
    { 
      children: 'View Details', 
      variant: 'tertiary',
      onClick: handleViewDetails 
    }
  ]}
  onClose={handleDismissAlert}
/>

// Error alert
<NSAlert
  variant="error"
  type="outlined"
  title="Validation Error"
  description="Please check the form fields and try again."
  showCloseButton
/>
```

### Example 6: Typography Hierarchy
```jsx
<div>
  <NSTypography variant="display-bd-d1" as="h1">
    Page Title
  </NSTypography>
  
  <NSTypography variant="heading-sb-h2" as="h2">
    Section Heading
  </NSTypography>
  
  <NSTypography variant="paragraph-md-p1">
    This is body text with medium weight and standard size.
  </NSTypography>
  
  <NSTypography 
    variant="action-sb-lk1" 
    as="button" 
    onClick={handleLinkClick}
  >
    Click here for more info
  </NSTypography>
</div>
```

### Example 7: Dropdown Selection
```jsx
<NSDropdown
  name="category"
  label="Select Category"
  placeholder="Choose a category"
  isRequired
  items={[
    { key: 'tech', display: 'Technology' },
    { key: 'design', display: 'Design' },
    { key: 'marketing', display: 'Marketing' }
  ]}
  onSelectionChange={handleCategoryChange}
  errorMessage={errors.category}
/>
```

### Example 8: Color Usage Patterns
```jsx
// Action buttons with semantic colors
<div className="button-group">
  <NSButton color="brand">Primary Action</NSButton>
  <NSButton color="success" icon="check">Save Changes</NSButton>
  <NSButton color="warning" variant="secondary">Draft</NSButton>
  <NSButton color="error" variant="tertiary">Delete</NSButton>
</div>

// Form validation with colors
<form>
  <NSTextField
    name="username"
    label="Username"
    color="brand"
    value={username}
    onChange={handleUsernameChange}
  />
  
  <NSTextField
    name="email"
    label="Email"
    color="error"
    value={email}
    errorMessage="Please enter a valid email"
    onChange={handleEmailChange}
  />
  
  <NSCheckbox
    name="terms"
    label="I agree to the terms and conditions"
    color="success"
    isChecked={acceptedTerms}
    onChange={handleTermsChange}
  />
</form>

// Status messages with typography colors
<div className="status-messages">
  <NSTypography variant="paragraph-sb-p2" color="var(--text-emphasis-success-default, #007a51)">
    ✓ Account created successfully
  </NSTypography>
  
  <NSTypography variant="paragraph-md-p2" color="var(--text-emphasis-warning-default, #de5a02)">
    ⚠ Please verify your email address
  </NSTypography>
  
  <NSTypography variant="paragraph-md-p2" color="var(--text-emphasis-error-default, #d22d3a)">
    ✗ Failed to save changes
  </NSTypography>
  
  <NSTypography variant="paragraph-md-p1" color="var(--text-emphasis-secondary-default, #5b6271)">
    Last updated 2 minutes ago
  </NSTypography>
</div>

// Advanced design token usage
<div 
  style={{
    backgroundColor: 'var(--bg-subtle-brand-default)',
    border: '1px solid var(--border-subtle-brand-default)',
    borderRadius: 'var(--corner-radius-12px)',
    padding: 'var(--spacing-20px)',
    margin: 'var(--spacing-16px)',
    fontFamily: 'var(--font-family)'
  }}
>
  <NSTypography 
    variant="heading-sb-h3"
    style={{ 
      color: 'var(--text-emphasis-brand-default)',
      marginBottom: 'var(--spacing-12px)',
      fontSize: 'var(--font-size-24px)',
      fontWeight: 'var(--font-weight-600)'
    }}
  >
    Design System Card
  </NSTypography>
  
  <NSTypography 
    variant="paragraph-md-p1"
    style={{ 
      color: 'var(--text-emphasis-primary-default)',
      marginBottom: 'var(--spacing-16px)',
      lineHeight: '1.5'
    }}
  >
    This demonstrates comprehensive design token usage with proper spacing, 
    typography, and color systems.
  </NSTypography>

  {/* Status indicators using foundational tokens */}
  <div style={{ display: 'flex', gap: 'var(--spacing-8px)' }}>
    <span 
      style={{
        backgroundColor: 'var(--success-100)',
        color: 'var(--success-700)',
        padding: 'var(--spacing-4px) var(--spacing-8px)',
        borderRadius: 'var(--corner-radius-4px)',
        fontSize: 'var(--font-size-12px)',
        fontWeight: 'var(--font-weight-500)'
      }}
    >
      Active
    </span>
    <span 
      style={{
        backgroundColor: 'var(--warning-100)',
        color: 'var(--warning-700)',
        padding: 'var(--spacing-4px) var(--spacing-8px)',
        borderRadius: 'var(--corner-radius-4px)',
        fontSize: 'var(--font-size-12px)',
        fontWeight: 'var(--font-weight-500)'
      }}
    >
      Pending
    </span>
  </div>
</div>
```

## Key Implementation Notes

1. **Import Pattern**: Always import components from the published package: `import { NSButton } from '@newtonschool/grauity'`

2. **Required Props**: Pay attention to required props (marked in interface). Missing required props will cause TypeScript errors.

3. **Event Handlers**: Most event handlers follow React's standard event signature patterns.

4. **Styling**: Use `className` for CSS classes and `style` for inline styles. The library provides design tokens through CSS variables following the `--<category>-<intensity>-<name>-<state>` pattern.

5. **Color Usage**: 
   - Use semantic color *keywords* (`brand`, `success`, `warning`, `error`) **only** on action components (Button, IconButton, Checkbox, RadioButton, TextField, TextArea, OtpInput, Dropdown, Pill, Chip)
   - On **Typography and Icon**, `color` is a raw CSS value — pass `var(--token, #hex)`, never a keyword
   - Use CSS variables (e.g., `var(--text-emphasis-primary-default)`) for custom styling
   - All colors automatically adapt to light/dark themes
   - Follow the color mapping reference for consistent color usage across components

6. **Accessibility**: Components include built-in ARIA attributes. Use additional props like `ariaLabel`, `ariaControls` when needed.

7. **Form Integration**: Form components work well with form libraries like React Hook Form or Formik through standard props like `name`, `value`, `onChange`.

8. **Theming**: Components automatically adapt to light/dark themes when wrapped in `GrauityThemeProvider` (note: not `NS`-prefixed, and there is no `NSThemeProvider`). Initialise with `GrauityInit`; `NSThemeScope` scopes a subtree.

This guide covers the most commonly used components. For specific implementation details or edge cases, refer to the individual component type definitions in the codebase.