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
--motion-duration-0ms | 50ms | 100ms | 150ms | 200ms | 250ms | 300ms | 400ms | 600ms | 800ms | 1600ms | 3200ms

/* Easings: use enter for things that appear, exit for things that leave, move for things that change place */
--motion-ease-enter  --motion-ease-exit  --motion-ease-move  --motion-ease-hover  --motion-ease-drawer
--motion-spring-standard  --motion-spring-gentle  --motion-spring-celebrate

/* Roles: duration and easing together. Prefer these. */
--motion-listitem-hover: 50ms;      --motion-control-hover: 100ms;     --motion-control-press: 150ms;
--motion-popover-enter: 150ms;      --motion-popover-exit: 100ms;
--motion-modal-enter: 250ms;        --motion-modal-exit: 200ms;
--motion-drawer-enter: 300ms;       --motion-drawer-exit: 200ms;
--motion-disclosure-enter: 200ms;   --motion-disclosure-exit: 150ms;
--motion-mark-enter: 300ms;         --motion-mark-exit: 150ms;         /* a check, a dot, a badge */
--motion-listitem-enter: 400ms;     --motion-chart-enter: 600ms;       /* items and charts on mount */
--motion-progress: 400ms;           --motion-highlight: 600ms;         /* one light over a surface */
--motion-lift: 250ms;               /* a card that rises on hover */
--motion-glide: 300ms;              /* a surface that follows the pointer or the selection */
--motion-release: 400ms;            /* an element that comes back after a press or a drag */

/* Loops */
--motion-spin: 800ms;  --motion-shimmer: 1600ms;  --motion-pulse: 1600ms;  --motion-breathe: 3200ms;

/* Distances and scales. They become 0px and 1 when the user asks for less motion. */
--motion-distance-4px | 8px | 16px
--motion-press-scale: 0.97;  --motion-popover-scale: 0.96;  --motion-modal-scale: 0.95;
```

```css
.card { transition: box-shadow var(--motion-control-hover, 100ms ease); }
```

Do not animate `width`, `height`, `top` or `left`. Animate `transform` and `opacity`.

#### Elevation, Surfaces and Component Colors
```css
--elevation-control;    /* small controls */
--elevation-card;       /* cards at rest */
--elevation-lift;       /* cards on hover */
--elevation-popover;    /* menus, popovers, tooltips */
--elevation-dialog;     /* modals */

--bg-subtle-raised-default;   --bg-subtle-overlay-default;  --bg-subtle-sunken-default;
--bg-subtle-control-default;  --bg-subtle-track-default;    --border-subtle-surface-default;
```

Each theme has its own values. In the dark theme a raised surface is lighter. Do not write a raw `box-shadow`.
`NS_SURFACES`, `NS_ELEVATIONS` and `NS_COMPONENT_COLORS` hold the same values for styled-components. A component color (`neutral`, `brand`, `success`, `warning`, `error`, `yellow`, `purple`) has `solid`, `subtle`, `text`, `strongText`, `line` and `wash`.
The Tailwind theme has the same names: `bg-surface-raised`, `border-surface-line`, `shadow-card`, `ease-enter`.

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

`media` also has `hover`, `moreContrast`, `reducedTransparency` and `forcedColors`.

A component can follow the width of its container, not of the screen:
```ts
import { container, whenNarrow } from '@newtonschool/grauity/foundations';

const Panel = styled.div`${container.scope}`;
const Row = styled.div`
    display: flex;
    ${whenNarrow('mobile', 'flex-direction: column;')}
`;
```
NSContainer, NSSplitter.Panel and NSFloatingPanel are container scopes. Jest skips container rules, because jsdom cannot read them.

`@newtonschool/grauity/foundations` exports `BREAKPOINTS`, `media`, `MOTION_DURATIONS`, `MOTION_EASINGS`, `MOTION_TRANSITIONS` (for framer-motion) and the keyframes `spin`, `shimmer`, `pulse`, `fadeIn`, `fadeInUp`, `scaleIn`. The main package exports the same constants as `NS_BREAKPOINTS`, `nsMedia`, `NS_MOTION_DURATIONS`, `NS_MOTION_EASINGS` and `NS_MOTION_TRANSITIONS`.

#### Hooks
| Hook | Use |
|---|---|
| `useNSEscapeKey(isActive, handler)` | Only the layer on top reacts to Escape |
| `useNSFocusTrap(ref, isActive)` | Keeps Tab inside an element |
| `useNSReturnFocus(ref, isEnabled)` | Gives focus back to the trigger on unmount |
| `useNSDisableBodyScroll(isLocked)` | Counts locks, so nested dialogs work |
| `useNSControllableState(value, defaultValue, onChange)` | One state for controlled and uncontrolled use |
| `useNSCopyToClipboard(resetAfter)` | Returns `{ isCopied, hasFailed, copy }` |
| `useNSMergedRefs(...refs)` | Joins refs |
| `useNSClickAway(...)` | Reacts to a click outside |
| `useNSHotkey(keys, handler)` | A keyboard shortcut, for example `['mod', 'k']` |
| `useNSIsNarrow(maxWidth)` | Returns `{ ref, isNarrow }` for the screen or the element |
| `useNSSwipe(options)` | Reads a drag with the pointer |

### Configuration

#### NSConfigProvider
Put it at the root, or around one part of the page. Nested providers merge. Keep `tokens` and `components` outside of the component: a new object on each render updates all components inside.
```jsx
const TOKENS = { '--bg-emphasis-brand-default': '#7b55ee' };
const COMPONENTS = {
  NSButton: { size: 'small' },
  NSTimeline: { size: 'small', classNames: { header: 'my-header' } },
  NSActionRequest: { labels: { approve: 'Autoriser', deny: 'Refuser' } },
};

<NSConfigProvider
  density="compact"          // 'compact' | 'comfortable' | 'spacious'
  cornerRadius="small"       // 'none' | 'small' | 'medium' | 'large'
  cornerShape="squircle"     // 'round' | 'squircle'
  look="glass"               // 'solid' | 'glass' | 'liquid-glass' | 'neon' | your own
  motion="reduced"           // 'system' | 'reduced'. Loops such as a spinner only become slower
  tokens={TOKENS}
  components={COMPONENTS}
>
```
- `components` sets the default props of a component. A prop on the component wins.
- `className`, `classNames`, `style`, `styles` and `labels` merge. Other props replace the default.
- The settings also apply inside portals (modals, menus, sheets).
- In TypeScript use the types `ComponentDefaults`, `TokenOverrides` and `CustomLook`.

#### Looks
`look` changes the material of a component and of all components inside it. Set it on NSConfigProvider or on one component.

| Look | Result |
|---|---|
| `solid` | The default look of grauity |
| `glass` | A frosted surface that blurs the page behind it |
| `liquid-glass` | A clear lens that bends the page at its edges. Only Chromium bends; other browsers blur |
| `neon` | Dark surfaces with coloured light |

- Put an image or a gradient behind a glass look. On a flat page it looks like `solid`.
- Use NSConfigProvider to change the look while the page runs. If `look` goes from empty to a value on one component, that component mounts again.
- `liquid-glass` looks best with `cornerRadius="large"`.
- With `prefers-reduced-transparency` or `prefers-contrast: more`, and in a browser without `backdrop-filter`, the surfaces become opaque.

Make your own look from a base look and tokens:
```jsx
const SUNSET = {
  name: 'sunset',
  base: 'glass',
  light: { '--bg-emphasis-brand-default': '#a83e00', '--bg-subtle-raised-default': 'rgba(255, 241, 229, 0.72)' },
  dark: { '--bg-emphasis-brand-default': '#de5a02', '--bg-subtle-raised-default': 'rgba(68, 23, 4, 0.56)' },
};

<NSConfigProvider look={SUNSET}>...</NSConfigProvider>
<NSCard look="liquid-glass">...</NSCard>
```

#### Slots
Each component in sections 9 to 11 takes `classNames` and `styles` with one key for each inner part, plus `root`. Each part also has a `data-slot` attribute such as `card-header`.
```jsx
<NSCard classNames={{ header: 'my-header' }} styles={{ footer: { justifyContent: 'flex-end' } }} />
```

#### Other patterns
- An `icon` prop takes an icon name or a node. `null` removes a default icon.
- `iconPosition` and `iconAlign` move an icon in NSRevealList, NSActionRequest and other components that show one.
- `labels` changes the texts of a component, for example for a translation.
- A `value` prop has a `defaultValue` for uncontrolled use, and an `onChange`.
- A `render…` prop replaces one part and gets the state of the component.

#### Border radius
| Radius | Use |
|---|---|
| 4px | Chips, tags, badges, checkboxes, keys |
| 8px | Buttons, fields, menu items, small tiles |
| 12px | Cards, lists, menus, modals, panels |
| 16px | Drawers, sheets, chat bubbles, prompt input |
| full | Avatars, switches, progress bars, dots |

Use NSChip for each small label. Do not draw a chip by hand. An inner radius is the outer radius minus the gap.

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
Same field props as NSTextField, plus `rows`, `cols`, `shouldAutoResize` (default `false`) and `maxRows`. It takes a ref.

#### NSOtpInput
`name`, `onChange`, `length` (default `4`), `type` (`'numeric' | 'alphanumeric'`, default `'numeric'`), `fullWidth` (default `false`: the boxes share the width of the row).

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
  scrollable?: boolean                              // Default: false. Scrolls on a small screen
  stickyHeader?: boolean                         // Default: false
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
Each drag has a click alternative: the close button and the resize handle.
```typescript
DrawerCloseReason = 'escape' | 'overlay' | 'close-button' | 'swipe'
DrawerProps {
    children?: ReactNode; isOpen?: boolean = false; onClose?: () => void; fullScreen?: boolean = false;
    closeOnBackdropClick?: boolean = true; width?: string = '30%'; height?: string = '50%';
    position?: 'left' | 'right' | 'top' | 'bottom' = 'left'; shouldFocusOnFirstElement?: boolean = true;
    shouldDisableScroll?: boolean = true; title?: ReactNode; showCloseButton?: boolean = false;
    closeLabel?: string = 'Close'; closeOnEscape?: boolean = closeOnBackdropClick;
    onCloseWithReason?: (reason: DrawerCloseReason) => void; ariaLabel?: string; isDraggable?: boolean = false;
    closeThreshold?: number = 0.25; showDragHandle?: boolean = isDraggable || isResizable; dragHandle?: ReactNode;
    dragHandleLabel?: string = 'Resize drawer'; isResizable?: boolean = false; minWidth?: number = 240;
    maxWidth?: number = Infinity; onWidthChange?: (width: number) => void;
}
BottomSheetCloseReason = 'escape' | 'overlay' | 'close-button' | 'pull-down'
BottomSheetProps {
    children?: ReactNode; isOpen?: boolean = false; onClose?: () => void; fullScreen?: boolean = false;
    closeOnBackdropClick?: boolean = true; height?: string = '50%'; showDragHandle?: boolean = true;
    closeOnPullDown?: boolean = true; shouldFocusOnFirstElement?: boolean = isModal;
    shouldDisableScroll?: boolean = isModal; title?: ReactNode; showCloseButton?: boolean = false;
    closeLabel?: string = 'Close'; closeOnEscape?: boolean = closeOnBackdropClick;
    onCloseWithReason?: (reason: BottomSheetCloseReason) => void; ariaLabel?: string; snapPoints?: number[];
    activeSnapPoint?: number; defaultSnapPoint?: number = snapPoints[0];
    onSnapPointChange?: (snapPoint: number) => void; isContentDraggable?: boolean = snapPoints.length > 0;
    closeThreshold?: number; dragHandle?: ReactNode; dragHandleLabel?: string = 'Resize'; isModal?: boolean = true;
}
```
- `snapPoints`: a value from 0 to 1 is a part of the screen. A larger value is in pixels.
- Put `data-no-drag` on an element that must not start a drag.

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

These components take a ref, `className`, `style`, `classNames`, `styles` and DOM props.

#### NSStack, NSInline, NSGrid and NSContainer
NSInline is horizontal and it wraps. A missing key in `columns` takes the value of the next smaller range that has one. NSContainer limits the width of a page or a section, and its children adapt to the width of the container.
```typescript
StackProps {
    justify?: 'start' | 'center' | 'end' | 'between' = 'start'; as?: ElementType<any>; gap?: SpacingValue = '16px';
    align?: 'start' | 'center' | 'end' | 'stretch' | 'baseline' = 'stretch';
}
InlineProps {
    justify?: 'start' | 'center' | 'end' | 'between' = 'start'; as?: ElementType<any>; gap?: SpacingValue = '8px';
    align?: 'start' | 'center' | 'end' | 'stretch' | 'baseline' = 'center';
}
GridColumns = number | Partial<Record<'mobile' | 'tablet' | 'laptop' | 'desktop', number>>
GridProps {
    columns?: GridColumns = 1; minColumnWidth?: string;
    justify?: 'start' | 'center' | 'end' | 'stretch' = 'stretch'; as?: ElementType<any>;
    gap?: SpacingValue = '16px'; align?: 'start' | 'center' | 'end' | 'stretch' | 'baseline' = 'stretch';
}
ContainerProps {
    as?: ElementType<any>; maxWidth?: 'mobile' | 'tablet' | 'laptop' | 'desktop' | (string & {}) = 'none';
    padding?: SpacingValue = '0px'; isCentered?: boolean = true;
}
```
```jsx
<NSContainer maxWidth="desktop" padding="24px">
  <NSGrid columns={{ mobile: 1, tablet: 2, desktop: 4 }} gap="16px">...</NSGrid>
</NSContainer>
```

#### NSCard
Parts: `NSCard.Header`, `NSCard.Media`, `NSCard.Body`, `NSCard.Footer`. With `onClick` or `href` the whole card is one action, and buttons inside keep their own click. Use `glass` only on top of an image or a colour.
```typescript
CardProps {
    variant?: 'outlined' | 'elevated' | 'filled' | 'glass' = 'outlined'; padding?: SpacingValue = '16px';
    onClick?: (event: MouseEvent<HTMLElement, MouseEvent>) => void; href?: string; target?: string;
    rel?: string = target === '_blank' ? 'noopener noreferrer' : undefined; ariaLabel?: string;
    shouldTiltOnHover?: boolean = false; look?: Look;
}
```
```jsx
<NSCard onClick={openProject} ariaLabel="Open project">
  <NSCard.Header>...</NSCard.Header>
  <NSCard.Body>...</NSCard.Body>
  <NSCard.Footer><NSButton>Share</NSButton></NSCard.Footer>
</NSCard>
```
Slots: `action`, `body`, `footer`, `header`, `media`.

#### NSIconTile
An icon on a coloured tile.
```typescript
IconTileProps {
    icon: IconValue; color?: ComponentColor = 'brand';
    size?: 'small' | 'medium' | 'large' | 'extra-large' = 'medium';
    variant?: 'subtle' | 'solid' | 'raised' = 'subtle'; shape?: 'circle' | 'square' = 'square';
    iconVariant?: 'line' | 'duotone' = 'duotone';
}
```

#### NSMorphIcon
The lines of one icon move into the next icon when `name` changes.
```typescript
MorphIconName = 'menu' | 'close' | 'plus' | 'minus' | 'equals' | 'check' | 'arrow-right' | 'arrow-left' | 'arrow-up' | 'arrow-down' | 'chevron-right' | 'chevron-left' | 'chevron-up' | 'chevron-down' | 'play' | 'pause' | 'filter' | 'more-horizontal' | 'more-vertical'
MorphIconProps {
    name: 'menu' | 'close' | 'plus' | 'minus' | 'equals' | 'check' | 'arrow-right' | 'arrow-left' | 'arrow-up' | 'arrow-down' | 'chevron-right' | 'chevron-left' | 'chevron-up' | 'chevron-down' | 'play' | 'pause' | 'filter' | 'more-horizontal' | 'more-vertical';
    size?: string | number = 20; color?: string = 'currentColor'; strokeWidth?: number = 1.5;
    duration?: number = 300; ariaLabel?: string;
}
```

#### NSIconSwap
It changes one icon for another with a short motion.
```typescript
IconSwapProps {
    icon: IconValue; swapKey?: string | number = getKey(icon); size?: grauityIconSizeName = '20';
    color?: string = 'currentColor'; isDrawn?: boolean = false;
}
```

#### NSAnimatedNumber
The digits roll when `value` changes. A screen reader gets the full number.
```typescript
AnimatedNumberProps {
    value: string | number; format?: NumberFormatOptions; locale?: string = 'en-US';
    formatValue?: (value: string | number) => string; prefix?: string = ''; suffix?: string = '';
    duration?: number = 600; stagger?: number = 40; shouldAnimateOnMount?: boolean = false; ariaLabel?: string;
}
```

#### NSStatTile and NSStatGroup
It also takes the NSCard props. `trend` draws a chart in one of four types. `trendGoal` draws a line, `previousTrend` draws a second line, and the person reads each point with the pointer. A screen reader gets the text of `getTrendSummary`. `chart` replaces the drawing.

NSStatGroup puts tiles in a row. `variant="joined"` draws them as one card. With `shouldSyncHover` the pointer reads the same point in each tile. It also takes `columns` and `minColumnWidth`.
```typescript
StatTileGoal {
    value: number; label?: ReactNode;
}
StatTileChange {
    value: ReactNode; direction: 'up' | 'down' | 'flat'; color?: 'success' | 'error' | 'neutral'; icon?: IconValue;
    label?: string;
}
StatTileProps {
    label: ReactNode; value?: ReactNode; change?: StatTileChange; helpMessage?: ReactNode; icon?: IconValue;
    color?: ComponentColor = 'brand'; size?: 'small' | 'medium' | 'large' = 'medium';
    iconPosition?: 'left' | 'right' = 'right'; trend?: number[];
    trendType?: 'change' | 'dots' | 'line' | 'bars' = 'line'; trendLabels?: string[]; trendGoal?: StatTileGoal;
    previousTrend?: number[]; trendReadout?: 'value' | 'tooltip' | 'none' = formatTrendValue ? 'value' : 'tooltip';
    trendHeight?: number; getTrendSummary?: (trend: number[]) => string = getDefaultSummary;
    formatTrendValue?: (value: number, index: number) => ReactNode; shouldAnimateValue?: boolean = true;
    chart?: ReactNode; chartPosition?: 'bottom' | 'side' | 'backdrop' = 'bottom'; footer?: ReactNode;
    loading?: boolean = false; loadingLabel?: string = 'Loading'; emptyValue?: ReactNode; target?: string;
    onClick?: (event: MouseEvent<HTMLElement, MouseEvent>) => void; rel?: string;
    variant?: 'outlined' | 'elevated' | 'filled' | 'glass'; padding?: SpacingValue; href?: string;
    shouldTiltOnHover?: boolean; look?: Look;
}
```
```jsx
<NSStatGroup columns={{ mobile: 1, tablet: 3 }}>
  <NSStatTile label="Revenue" value={48210} trend={revenue} color="brand" />
  <NSStatTile label="Orders" value={1204} trend={orders} trendType="bars" color="purple" />
</NSStatGroup>
```
Slots: `bar`, `change`, `chart`, `dots`, `goal`, `goalLabel`, `header`, `layout`, `main`, `meta`, `previous`, `sparkline`, `sparklineDot`, `sparklineLabel`, `value`.

#### NSAsyncState
One component for the loading, error, empty and content states of a request. Each state takes an icon, a text or a component of your own.
```typescript
AsyncStateContext {
    error: unknown; isRefreshing: boolean; onRetry?: () => void;
}
AsyncStateSlot = ReactNode | ((context: AsyncStateContext) => ReactNode)
AsyncStateProps {
    children?: AsyncStateSlot; loading?: boolean = false; isRefreshing?: boolean = false; error?: unknown;
    isEmpty?: boolean = false; onRetry?: () => void; size?: 'small' | 'medium' = 'medium';
    loadingState?: AsyncStateSlot; loadingIcon?: IconValue; loadingLabel?: string = 'Loading';
    loadedLabel?: string = 'Content loaded'; errorState?: AsyncStateSlot; errorIcon?: IconValue;
    errorTitle?: string = 'Something went wrong'; errorDescription?: ReactNode; errorActions?: ReactNode;
    retryText?: string = 'Try again'; retryIcon?: IconValue = 'refresh'; emptyState?: AsyncStateSlot;
    emptyIcon?: IconValue; emptyTitle?: string = 'Nothing here yet'; emptyDescription?: ReactNode;
    emptyActions?: ReactNode; look?: Look;
}
```
```jsx
<NSAsyncState
  loading={isLoading}
  isRefreshing={isFetching && !!data}
  error={error}
  isEmpty={!data?.length}
  onRetry={refetch}
  loadingState={<NSSkeleton.TableRows rows={3} columns={5} />}
  emptyState={<NSEmptyState title="No projects yet" icon="folder-open" />}
>
  {() => <ProjectList items={data} />}
</NSAsyncState>
```

Set `isRefreshing` only when data exists. It keeps the content on the page.
Slots: `spinner`.

#### NSEmptyState
```typescript
EmptyStateProps {
    title: ReactNode; description?: ReactNode; icon?: IconValue; illustration?: ReactNode; actions?: ReactNode;
    shouldFollowPointer?: boolean = true; color?: ComponentColor;
    variant?: 'search' | 'error' | 'default' = 'default'; size?: 'small' | 'medium' = 'medium'; look?: Look;
}
```
Slots: `orbit`, `orbitBody`, `orbitRing`, `text`.

#### NSSkeleton and NSSpinner
Parts: `NSSkeleton.Text`, `.Avatar`, `.Card`, `.TableRows`. Put several parts in one `<NSSkeleton label="Loading">` to announce them once. NSSpinner takes `size`, `color` (a CSS value) and `label` (`null` makes it decorative).
```typescript
SkeletonProps {
    label?: string; animation?: 'shimmer' | 'pulse' | 'none';
}
SkeletonTextProps {
    lines?: number; widths?: string[]; label?: string; animation?: 'shimmer' | 'pulse' | 'none';
}
SkeletonAvatarProps {
    size?: 'extra-small' | 'small' | 'medium' | 'large' | 'extra-large'; label?: string;
    animation?: 'shimmer' | 'pulse' | 'none';
}
SkeletonCardProps {
    lines?: number; label?: string; animation?: 'shimmer' | 'pulse' | 'none';
}
SkeletonTableRowsProps {
    rows?: number; columns?: number; label?: string; animation?: 'shimmer' | 'pulse' | 'none';
}
```

#### NSSwitch
```typescript
SwitchProps {
    name?: string; value?: string; label?: ReactNode; labelPosition?: 'left' | 'right' = 'right';
    helpMessage?: ReactNode; size?: 'small' | 'medium' | 'large' = 'medium'; isChecked?: boolean;
    defaultChecked?: boolean = false; isDisabled?: boolean = false; loading?: boolean = false;
    checkedIcon?: IconValue; uncheckedIcon?: IconValue; onChange?: (isChecked: boolean) => void;
    ariaLabel?: string; look?: Look;
}
```
Slots: `control`, `input`, `knob`, `label`, `row`, `track`.

#### NSHoldButton
The person holds the button to confirm. It also takes the NSButton props. A screen reader user presses it two times.
```typescript
HoldButtonLabels {
    description: string; confirm: string; done: string;
}
HoldButtonProps {
    onConfirm: () => void; onHoldChange?: (isHolding: boolean) => void; holdDuration?: number = 900;
    doneIcon?: IconValue = 'check'; doneDuration?: number = 1600; labels?: Partial<HoldButtonLabels>;
    variant?: 'primary' | 'secondary' | 'tertiary' | 'text' = 'primary';
    color?: 'brand' | 'neutral' | 'error' | 'success' | 'warning' | 'yellow' | 'purple' = 'brand';
    size?: 'extra-small' | 'small' | 'medium' | 'large' | 'extra-large'; icon?: IconValue;
    iconSize?: grauityIconSizeName = '20'; iconPosition?: 'left' | 'right'; disabled?: boolean = false;
    loading?: boolean = false; fullWidth?: boolean; children?: ReactNode; ariaLabel?: string; tooltip?: string;
    tabIndex?: number; onMouseEnter?: (e: MouseEvent<HTMLButtonElement, MouseEvent>) => void;
    onMouseLeave?: (e: MouseEvent<HTMLButtonElement, MouseEvent>) => void; buttonProps?: StyledButtonProps;
    showAnimationOnClick?: boolean; ref?: Ref<HTMLButtonElement>; look?: Look;
}
```
```jsx
<NSHoldButton icon="bin" color="error" onConfirm={remove}>Hold to delete</NSHoldButton>
```
Slots: `fill`, `label`.

#### NSAvatar and NSAvatarGroup
The image falls back to initials, then to an icon.
```typescript
AvatarProps {
    src?: string; name?: string; initials?: string = getInitials(name); icon?: IconValue = 'person-filled';
    fallbackLabel?: string = 'Avatar';
    color?: 'neutral' | 'brand' | 'success' | 'warning' | 'error' | 'yellow' | 'purple' | 'auto' = 'auto';
    shape?: 'circle' | 'square' = 'circle';
    size?: 'extra-small' | 'small' | 'medium' | 'large' | 'extra-large' = groupSize ?? 'medium';
    status?: 'online' | 'away' | 'busy' | 'offline'; statusLabel?: string; look?: Look;
}
AvatarGroupProps {
    max?: number; size?: 'extra-small' | 'small' | 'medium' | 'large' | 'extra-large' = 'medium';
    ariaLabel?: string; renderMore?: (hiddenCount: number) => ReactNode;
    getMoreLabel?: (hiddenCount: number) => string = getDefaultMoreLabel; look?: Look;
}
```
Slots: NSAvatar: `content`, `image`, `status`. NSAvatarGroup: `avatar`, `content`.

#### NSProgressBar
`parts` draws a stacked bar, `thresholds` changes the colour at a value, and `milestones` puts marks on the bar.
```typescript
ProgressPart {
    id?: string | number; label: ReactNode; value: number; valueText?: ReactNode; color?: ComponentColor;
}
ProgressThreshold {
    from: number; color: 'brand' | 'success' | 'warning' | 'error' | 'yellow' | 'purple';
}
ProgressMilestone {
    value: number; label?: ReactNode; icon?: IconValue;
}
ProgressGoal {
    value: number; label?: ReactNode;
}
ProgressBarProps {
    value?: number = 0; max?: number = 100; label?: ReactNode; valueText?: string;
    color?: 'brand' | 'success' | 'warning' | 'error' | 'yellow' | 'purple' = 'brand';
    size?: 'small' | 'medium' | 'large' = 'medium';
    variant?: 'ring' | 'bar' | 'segments' | 'wave' | 'dial' | 'gauge' | 'liquid' = 'bar'; children?: ReactNode;
    isIndeterminate?: boolean = false; isPaused?: boolean = false; ariaLabel?: string; buffer?: number;
    parts?: ProgressPart[]; showLegend?: boolean = true; thresholds?: ProgressThreshold[];
    milestones?: ProgressMilestone[]; goal?: ProgressGoal; steps?: number; thickness?: number; diameter?: number;
    shouldAnimateOnMount?: boolean = true; shouldCelebrate?: boolean = true; look?: Look;
}
```
```jsx
<NSProgressBar variant="gauge" value={72} thresholds={[{ from: 0, color: 'error' }, { from: 60, color: 'success' }]} ariaLabel="Health" />
```
Slots: `buffer`, `fill`, `goal`, `header`, `legend`, `legendItem`, `milestone`, `milestoneLabel`, `part`, `ring`, `ringContent`, `ringTrack`, `ringValue`, `segment`, `track`, `value`.

#### NSCopyButton
It also takes `variant`, `color` and `size` of NSButton.
```typescript
CopyButtonProps {
    text: string; buttonText?: string = 'Copy'; copiedText?: string = 'Copied';
    failedText?: string = 'Could not copy'; copyIcon?: IconValue = 'copy'; copiedIcon?: IconValue = 'check';
    failedIcon?: IconValue = 'exclamation-circle'; resetAfter?: number; isIconOnly?: boolean = false;
    disabled?: boolean = false; onCopy?: (isCopied: boolean) => void; ariaLabel?: string;
    variant?: 'primary' | 'secondary' | 'tertiary' | 'text' = 'tertiary';
    color?: 'brand' | 'neutral' | 'error' | 'success' | 'warning' | 'yellow' | 'purple' = 'neutral';
    size?: 'extra-small' | 'small' | 'medium' | 'large' | 'extra-large' = 'small';
}
```

#### NSReadMore
The button shows only when the text does not fit.
```typescript
ReadMoreProps {
    lines?: number = 3; showFade?: boolean = true; moreText?: string = 'Read more';
    lessText?: string = 'Read less'; moreIcon?: IconValue = 'chevron-down'; lessIcon?: IconValue = 'chevron-up';
    color?: 'brand' | 'neutral' | 'error' | 'success' | 'warning' | 'yellow' | 'purple' = 'brand';
    isExpanded?: boolean; defaultExpanded?: boolean = false; onToggle?: (isExpanded: boolean) => void;
    renderToggle?: (props: ReadMoreToggleProps) => ReactNode; look?: Look;
}
```
Slots: `content`, `toggle`.

#### NSKbd
`mod` shows Command on Apple devices and Ctrl on other devices.
```typescript
KbdProps {
    children?: ReactNode; keys?: string[]; size?: 'small' | 'medium' = 'medium';
    variant?: 'raised' | 'plain' = 'raised'; separator?: ReactNode; platform?: 'auto' | 'apple' | 'other' = 'auto';
    keyLabels?: KbdKeyLabels; ariaLabel?: string; isListening?: boolean = false; look?: Look;
}
```
```jsx
<NSKbd keys={['mod', 'k']} />
```
Slots: `key`, `separator`.

#### NSDivider and NSVisuallyHidden
NSVisuallyHidden takes `as` (default `span`) and `isFocusable` (it shows on focus, for skip links).
```typescript
DividerProps {
    orientation?: 'horizontal' | 'vertical' = 'horizontal'; variant?: 'solid' | 'dashed' | 'fade' = 'solid';
    label?: ReactNode; align?: 'start' | 'center' | 'end' = 'center';
    color?: string = 'var(--border-subtle-primary-default, #e1e5ea)';
}
```

### 10. AI and Data

These components take a ref, `className`, `style`, `classNames`, `styles` and DOM props.

#### NSChatThread and NSChatMessage
The thread follows the newest message until the person scrolls up. `actions` stay hidden while the message streams.
```typescript
ChatThreadProps {
    children?: ReactNode; ariaLabel?: string = 'Conversation'; jumpToLatestText?: string = 'Jump to latest';
    jumpToLatestIcon?: IconValue = 'arrow-down'; look?: Look;
}
ChatMessageProps {
    sender: 'user' | 'assistant' | 'system'; children?: ReactNode; ariaLabel?: string; avatar?: ReactNode;
    name?: ReactNode; timestamp?: ReactNode; variant?: 'bubble' | 'plain' = sender === 'user' ? 'bubble' : 'plain';
    color?: ComponentColor = sender === 'user' ? 'brand' : 'neutral'; attachments?: ReactNode; actions?: ReactNode;
    showActionsOnHover?: boolean = false; shouldAnimateOnMount?: boolean = true; isStreaming?: boolean = false;
    errorMessage?: ReactNode; errorIcon?: IconValue = 'exclamation-circle'; onRetry?: () => void;
    retryText?: string = 'Retry'; retryIcon?: IconValue = 'refresh'; look?: Look;
}
```
```jsx
<NSChatThread>
  <NSChatMessage sender="user">How did orders change?</NSChatMessage>
  <NSChatMessage sender="assistant" isStreaming>{answer}</NSChatMessage>
</NSChatThread>
<NSPromptInput onSend={ask} onStop={stop} isStreaming={isStreaming} />
```
Slots: NSChatMessage: `actions`, `attachments`, `avatar`, `body`, `caret`, `content`, `error`, `header`, `name`. NSChatSources: `link`, `list`, `mark`, `meta`, `source`, `text`, `title`. NSChatSuggestions: `button`, `description`, `text`. NSChatThinking: `chevron`, `elapsed`, `header`, `label`, `orbitLoader`, `step`, `stepDescription`, `stepIcon`, `stepText`, `steps`, `toggle`. NSChatThread: `jumpButton`, `jumpToLatest`, `messages`, `viewport`.

#### NSChatThinking, NSChatSources and NSChatSuggestions
```typescript
ChatThinkingStep {
    id?: string; label: ReactNode; description?: ReactNode; status?: 'pending' | 'active' | 'done' | 'failed';
    statusLabel?: string; icon?: IconValue;
}
ChatThinkingProps {
    label?: string = 'Thinking'; icon?: IconValue; toggleIcon?: IconValue = 'chevron-down';
    isActive?: boolean = true; elapsedSeconds?: number;
    formatElapsed?: (elapsedSeconds: number) => string = formatElapsedDefault; steps?: ChatThinkingStep[];
    isOpen?: boolean; defaultOpen?: boolean = false; onToggle?: (isOpen: boolean) => void; look?: Look;
}
ChatSource {
    id?: string; title: string; url: string; description?: ReactNode; icon?: IconValue;
}
ChatSourcesProps {
    sources: ChatSource[]; title?: string = 'Sources'; layout?: 'list' | 'cards' = 'cards';
    newTabLabel?: string = 'opens in a new tab'; renderSource?: (source: ChatSource, index: number) => ReactNode;
    onSourceClick?: (source: ChatSource, index: number) => void; look?: Look;
}
ChatSuggestion {
    id?: string; label: string; description?: ReactNode; icon?: IconValue;
}
ChatSuggestionsProps {
    suggestions: ChatSuggestion[]; onSelect: (suggestion: ChatSuggestion, index: number) => void;
    layout?: 'wrap' | 'stack' = 'wrap'; isDisabled?: boolean = false; ariaLabel?: string = 'Suggestions';
    look?: Look;
}
```

#### NSPromptInput
Enter sends. Shift+Enter adds a line. The text clears on send, so restore the draft if the request fails.
```typescript
PromptInputLabels {
    send: string; stop: string; count: (length: number, maxLength: number) => string;
    tooLong: (maxLength: number) => string;
}
PromptInputProps {
    value?: string; defaultValue?: string = ''; onChange?: (value: string) => void;
    onSend: (value: string) => void; onStop?: () => void; isStreaming?: boolean = false;
    showStreamingLight?: boolean = true; loading?: boolean = false; isDisabled?: boolean = false;
    canSend?: boolean; maxLength?: number; maxRows?: number = 8; placeholder?: string = 'Ask a question';
    name?: string; ariaLabel?: string = 'Message'; attachments?: ReactNode; tools?: ReactNode;
    helpMessage?: ReactNode; sendIcon?: IconValue = 'arrow-up'; stopIcon?: IconValue = 'square-filled';
    renderSubmit?: (state: PromptInputState) => ReactNode; labels?: Partial<PromptInputLabels>; look?: Look;
}
```
Slots: `attachments`, `box`, `counter`, `focusFrame`, `footer`, `helper`, `light`, `submit`, `textArea`, `textWrapper`, `tools`.

#### NSVoiceRecorder, NSAudioPlayer, NSWaveform and NSVoiceOrb
NSVoiceRecorder records the microphone: click, or hold and slide to cancel or lock. NSAudioPlayer plays a file with its wave. NSWaveform draws `peaks` or a live level. NSVoiceOrb shows the state of a voice assistant.
Use `useNSVoiceRecorder` and `useNSAudioLevel` to build your own recorder. Recording needs HTTPS and a permission from the person.
`onSend` gives the sound as a `Blob`. NSAudioPlayer takes a `Blob` or an address, so you create and free no object URL.
```typescript
VoiceRecording {
    blob: Blob; duration: number; peaks: number[]; mimeType: string;
}
VoiceRecorderLabels {
    record: string; pause: string; resume: string; stop: string; discard: string; send: string; lock: string;
    play: string; pausePlayback: string; seek: string; idleHint: string; holdHint: string; requesting: string;
    recording: string; paused: string; ready: string; slideToCancel: string; releaseToCancel: string;
    errors: Record<RecorderError, string>;
}
VoiceRecorderProps {
    onSend?: (recording: VoiceRecording) => void; onDiscard?: () => void;
    onStatusChange?: (status: RecorderStatus) => void; variant?: 'bar' | 'compact' = 'bar';
    trigger?: 'tap' | 'hold' = 'tap'; showReview?: boolean = true; showPauseButton?: boolean = true;
    showLimitRing?: boolean = true; color?: ComponentColor = 'brand'; waveform?: WaveformLook;
    micIcon?: IconValue = 'mic'; stopIcon?: IconValue = 'square-filled'; sendIcon?: IconValue = 'arrow-up';
    discardIcon?: IconValue = 'bin'; isDisabled?: boolean = false;
    formatTime?: (seconds: number) => string = formatSeconds;
    labels?: Partial<Omit<VoiceRecorderLabels, 'errors'>> & { errors?: Partial<Record<RecorderError, string>>; };
    maxDuration?: number; audioConstraints?: MediaTrackConstraints; mimeTypes?: string[];
    audioBitsPerSecond?: number; onStart?: () => void; onComplete?: (recording: VoiceRecording) => void;
    onError?: (error: RecorderError) => void; look?: Look;
}
AudioPlayerLabels {
    play: string; pause: string; seek: string; speed: (rate: string) => string;
    skipBack: (seconds: number) => string; skipForward: (seconds: number) => string; error: string;
}
AudioPlayerProps {
    src: string | Blob; peaks?: number[]; duration?: number; title?: ReactNode; description?: ReactNode;
    media?: ReactNode; actions?: ReactNode; variant?: 'raised' | 'plain' = 'raised';
    size?: 'small' | 'medium' = 'medium'; color?: ComponentColor = 'brand'; waveform?: WaveformLook;
    rates?: number[]; skipSeconds?: number; preload?: 'none' | 'metadata' | 'auto' = 'metadata';
    shouldReadPeaks?: boolean = true; shouldPauseOthers?: boolean = true; isDisabled?: boolean = false;
    onPlay?: () => void; onPause?: () => void; onEnded?: () => void; onTimeChange?: (seconds: number) => void;
    formatTime?: (seconds: number) => string = formatSeconds; labels?: Partial<AudioPlayerLabels>; look?: Look;
}
WaveformProps {
    peaks?: number[]; stream?: MediaStream; getLevel?: LevelReader;
    isLive?: boolean = Boolean(stream || (getLevelProp && !peaks)); isPaused?: boolean = false;
    isPlaying?: boolean = false; progress?: number = 0; getProgress?: () => number;
    onSeek?: (progress: number) => void; duration?: number; variant?: 'bars' | 'baseline' | 'ribbon' = 'bars';
    color?: ComponentColor = 'brand'; height?: number = 40; barWidth?: number = 3; barGap?: number = 2;
    sampleInterval?: number = 70; sensitivity?: number = 1; showFade?: boolean = isLive;
    showTimeOnHover?: boolean = true; isDisabled?: boolean = false;
    formatTime?: (seconds: number) => string = formatSeconds; ariaLabel?: string; look?: Look;
}
VoiceOrbProps {
    status?: 'idle' | 'listening' | 'thinking' | 'speaking' = 'idle'; stream?: MediaStream; getLevel?: LevelReader;
    size?: number = 160; color?: ComponentColor = 'brand'; icon?: IconValue; barCount?: number = 48;
    barWidth?: number = 4; sensitivity?: number = 1; labels?: Partial<Record<VoiceOrbStatus, string>>; look?: Look;
}
```
```jsx
<NSVoiceRecorder onSend={({ blob }) => { setBlob(blob); upload(blob); }} />
{blob && <NSAudioPlayer src={blob} />}
```
Slots: NSWaveform: `track`, `played`, `time`. NSVoiceRecorder: `content`, `discard`, `dot`, `halo`, `hint`, `lock`, `main`, `mainButton`, `time`, `waveform`. NSAudioPlayer: `body`, `button`, `controls`, `description`, `error`, `header`, `rate`, `text`, `time`, `title`, `waveform`. NSVoiceOrb: `core`, `halo`, `ring`.

#### NSActionRequest
An assistant asks a person before it acts. Change `status` when the action starts and ends.
```typescript
ActionRequestDetail {
    id?: string | number; label: ReactNode; value: ReactNode;
}
ActionRequestLabels {
    approve: string; deny: string; edit: string; remember: string; showDetails: string; hideDetails: string;
    status: Record<ActionRequestStatus, string>;
}
ActionRequestProps {
    title: ReactNode; description?: ReactNode; icon?: IconValue = 'shield-check'; color?: ComponentColor = 'brand';
    status?: 'pending' | 'running' | 'approved' | 'denied' | 'failed' = 'pending'; resolution?: ReactNode;
    details?: ActionRequestDetail[]; children?: ReactNode; approveMode?: 'hold' | 'click' = 'click';
    holdDuration?: number; onApprove?: (decision: ActionRequestDecision) => void;
    onDeny?: (decision: ActionRequestDecision) => void; onEdit?: () => void; showRemember?: boolean = false;
    isRemembered?: boolean; defaultRemembered?: boolean = false;
    onRememberChange?: (isRemembered: boolean) => void; isDisabled?: boolean = false;
    isCollapsible?: boolean = true; isExpanded?: boolean; defaultExpanded?: boolean = false;
    onToggle?: (isExpanded: boolean) => void;
    statuses?: Partial<Record<ActionRequestStatus, Partial<ActionRequestStatusConfig>>>;
    labels?: Partial<Omit<ActionRequestLabels, 'status'>> & { status?: Partial<Record<ActionRequestStatus, string>>; };
    renderActions?: (context: ActionRequestActionsContext) => ReactNode;
    iconPosition?: 'left' | 'right' | 'top' = 'left'; iconAlign?: 'start' | 'center' | 'end' = 'center';
    look?: Look;
}
```
```jsx
<NSActionRequest
  title="Send the email to 42 people?"
  details={[{ label: 'Subject', value: 'What changed this week' }]}
  status={status}
  showRemember
  onApprove={({ shouldRemember }) => send(shouldRemember)}
  onDeny={cancel}
/>
```
Slots: `main`, `mark`, `text`, `title`, `description`, `status`, `details`, `detail`, `detailLabel`, `detailValue`, `content`, `footer`, `remember`, `actions`.

#### NSTextDiff
It shows what changed between two texts. With `isReviewable` a person accepts or rejects each change, and `result.text` has the final text. Review works with the `inline` layout.
```typescript
TextDiffLabels {
    before: string; after: string; added: string; removed: string; accept: (position: number) => string;
    reject: (position: number) => string; undo: (position: number) => string; acceptAll: string; rejectAll: string;
    getProgress: (reviewed: number, total: number) => string; getStats: (added: number, removed: number) => string;
    noChanges: ReactNode;
}
TextDiffResult {
    text: string; decisions: TextDiffDecisions; isComplete: boolean;
}
TextDiffProps {
    before: string; after: string; granularity?: 'line' | 'word' = 'word'; layout?: 'inline' | 'split' = 'inline';
    title?: ReactNode; showStats?: boolean = true; isReviewable?: boolean = false;
    showChangeActions?: boolean = true; showBulkActions?: boolean = true; decisions?: TextDiffDecisions;
    defaultDecisions?: TextDiffDecisions;
    onDecisionsChange?: (decisions: TextDiffDecisions, result: TextDiffResult) => void;
    isDisabled?: boolean = false; acceptIcon?: IconValue = 'check'; rejectIcon?: IconValue = 'close';
    undoIcon?: IconValue = 'refresh'; actions?: ReactNode; footer?: ReactNode; maxHeight?: string;
    labels?: Partial<TextDiffLabels>; look?: Look;
}
```
```jsx
<NSTextDiff
  before={draft}
  after={suggestion}
  isReviewable
  onDecisionsChange={(decisions, { text, isComplete }) => isComplete && save(text)}
/>
```
Slots: `header`, `title`, `stats`, `body`, `column`, `columnLabel`, `change`, `removed`, `added`, `line`, `lineMark`, `lineText`, `changeActions`, `footer`, `progress`, `actions`.

#### NSCodeBlock
`renderCode` takes a syntax highlighter of your own.
```typescript
CodeBlockSection {
    id?: string | number; code: string; label?: ReactNode; icon?: IconValue; color?: ComponentColor;
}
CodeBlockProps {
    code?: string = ''; sections?: CodeBlockSection[]; title?: ReactNode; icon?: IconValue; language?: ReactNode;
    actions?: ReactNode; footer?: ReactNode; variant?: 'subtle' | 'inverted' = 'subtle';
    showLineNumbers?: boolean = false; highlightedLines?: number[]; isWrapped?: boolean = false;
    maxHeight?: string; renderCode?: (code: string, section: CodeBlockSection) => ReactNode;
    emptyStateMessage?: ReactNode = 'Nothing to show'; showCopyButton?: boolean = true; copyText?: string;
    copyButtonText?: string = 'Copy'; copiedText?: string = 'Copied'; copyFailedText?: string = 'Could not copy';
    copyIcon?: IconValue; copiedIcon?: IconValue; onCopy?: (isCopied: boolean) => void;
    ariaLabel?: string = 'Code'; look?: Look;
}
```
Slots: `actions`, `body`, `custom`, `empty`, `floatingActions`, `footer`, `header`, `headerIcon`, `label`, `language`, `line`, `lineText`, `number`, `pre`, `section`, `title`.

#### NSStatusList
A list of checks, jobs or steps with a status and optional details. `statuses` changes the text, the icon or the colour of a status. Buttons and links in `suffix` keep their own click.
```typescript
StatusListDetail {
    label: ReactNode; value: ReactNode; isCode?: boolean; color?: ComponentColor;
}
StatusListItem {
    id: StatusListItemId; status: 'success' | 'warning' | 'error' | 'running' | 'pending' | 'locked';
    title: ReactNode; description?: ReactNode; statusLabel?: string; icon?: IconValue; color?: ComponentColor;
    meta?: ReactNode; suffix?: ReactNode; details?: StatusListDetail[]; content?: ReactNode;
}
StatusListProps {
    items: StatusListItem[]; title?: ReactNode; actions?: ReactNode; summary?: ReactNode;
    getSummary?: (items: StatusListItem[]) => string = getDefaultSummary; showSummaryBar?: boolean = true;
    showStatusLabel?: boolean = true;
    statuses?: Partial<Record<StatusListStatus, Partial<StatusListStatusConfig>>>;
    expandedIds?: StatusListItemId[]; defaultExpandedIds?: StatusListItemId[];
    onExpandedIdsChange?: (expandedIds: StatusListItemId[]) => void; isSingleOpen?: boolean = false;
    expandIcon?: IconValue = 'chevron-down'; emptyStateMessage?: ReactNode = 'Nothing here yet';
    emptyDetailLabel?: ReactNode = 'Empty'; ariaLabel?: string = 'Status list'; look?: Look;
}
```
Slots: `code`, `description`, `detail`, `detailLabel`, `detailValue`, `details`, `empty`, `emptyDetail`, `expand`, `expandSpace`, `header`, `itemTitle`, `label`, `mark`, `meta`, `panel`, `row`, `rowHeader`, `rows`, `summary`, `summaryBar`, `summarySegment`, `suffix`, `text`, `title`, `toggle`.

#### NSRevealList
It opens one item at a time. `confirmMessage` asks first.
```typescript
RevealListItem {
    id?: string | number; title?: ReactNode; content?: ReactNode; preview?: ReactNode; meta?: ReactNode;
    icon?: IconValue; color?: ComponentColor; revealButtonText?: string; confirmMessage?: ReactNode;
    confirmText?: string; isDisabled?: boolean;
}
RevealListLabels {
    reveal: string; cancel: string; getItemTitle: (index: number) => string;
    getCount: (revealedCount: number, total: number) => string;
}
RevealListProps {
    items: RevealListItem[]; title?: ReactNode; revealedCount?: number; defaultRevealedCount?: number = 0;
    onReveal?: (revealedCount: number) => void; icon?: IconValue = 'eye-on'; lockedIcon?: IconValue = 'lock';
    revealIcon?: IconValue; color?: ComponentColor = 'brand'; showCount?: boolean = true;
    showStack?: boolean = true; loading?: boolean = false; isDisabled?: boolean = false;
    labels?: Partial<RevealListLabels>; renderFooter?: (revealedCount: number, total: number) => ReactNode;
    iconPosition?: 'left' | 'right' | 'top' = 'left'; iconAlign?: 'start' | 'center' | 'end' = 'center';
    look?: Look;
}
```
Slots: `actions`, `body`, `content`, `count`, `header`, `item`, `itemHeader`, `itemTitle`, `items`, `meta`, `next`, `nextMain`, `nextText`, `preview`, `stack`, `stackCard`, `title`.

#### NSActivityCalendar
`date` is `'YYYY-MM-DD'`. `level` is 0 to 4.
```typescript
ActivityDay {
    date: string; level: number; count?: number;
}
ActivityCalendarLabels {
    less: string; more: string; active: string; inactive: string; upcoming: string;
    getCount: (count: number) => string;
}
ActivityCalendarProps {
    days: ActivityDay[]; endDate: string; startDate?: string; today?: string; variant?: 'grid' | 'week' = 'grid';
    color?: ComponentColor = 'brand'; size?: 'small' | 'medium' | 'large' = 'medium'; weekStartsOn?: 0 | 1 = 0;
    locale?: string = 'en-US'; showMonthLabels?: boolean = true; showWeekdayLabels?: boolean = true;
    showLegend?: boolean = true; shouldAnimateOnMount?: boolean = true; legend?: ReactNode; footer?: ReactNode;
    activeIcon?: IconValue = 'check'; labels?: Partial<ActivityCalendarLabels>;
    getDayLabel?: (day: ActivityDay) => string; renderTooltip?: (day: ActivityDay, label: string) => ReactNode;
    onDayClick?: (day: ActivityDay) => void; summary?: string; ariaLabel?: string = 'Activity calendar';
    look?: Look;
}
```
Slots: `cell`, `day`, `footer`, `grid`, `gridScroll`, `legend`, `legendText`, `month`, `week`, `weekDay`, `weekMark`, `weekdayLabel`.

#### NSLeaderboard
`currentUser` stays visible when it is not in `entries`.
```typescript
LeaderboardEntry {
    id: string | number; rank: number; name: string; score: ReactNode; avatar?: ReactNode; avatarSrc?: string;
    description?: ReactNode; rankChange?: number; suffix?: ReactNode;
}
LeaderboardLabels {
    rank: string; name: string; change: string; score: string; you: string; loading: string; noChange: string;
    getChange: (rankChange: number) => string;
}
LeaderboardProps {
    entries: LeaderboardEntry[]; currentUser?: LeaderboardEntry; scoreLabel?: string;
    labels?: Partial<LeaderboardLabels>; showHeader?: boolean = true; showAvatars?: boolean = true;
    showPodium?: boolean = false; highlightColor?: ComponentColor = 'brand'; maxHeight?: string;
    renderRank?: (entry: LeaderboardEntry) => ReactNode; renderScore?: (entry: LeaderboardEntry) => ReactNode;
    onEntryClick?: (entry: LeaderboardEntry) => void; loading?: boolean = false; loadingRowCount?: number = 5;
    emptyStateMessage?: ReactNode = 'No rankings yet'; ariaLabel?: string = 'Leaderboard'; look?: Look;
}
```
Slots: `cell`, `columnHeader`, `description`, `empty`, `entryButton`, `medal`, `name`, `nameCell`, `person`, `personText`, `podium`, `podiumAvatar`, `podiumName`, `podiumPlace`, `podiumScore`, `podiumStep`, `rank`, `rankChange`, `row`, `scoreCell`, `scroll`, `table`, `you`.

### 11. Navigation, Fields and Overlays

These components take a ref, `className`, `style`, `classNames`, `styles` and DOM props.

#### NSCommandPalette
An item with `items` opens a nested page. Set `filter={false}` when the server does the search.
```typescript
CommandPaletteItem {
    id: string; label: string; description?: string; icon?: IconValue; iconColor?: ComponentColor;
    keywords?: string[]; shortcut?: string[]; badge?: ReactNode; isDisabled?: boolean; closeOnSelect?: boolean;
    onSelect?: (item: CommandPaletteItem, event: CommandPaletteEvent) => void; items?: CommandPaletteItem[];
    placeholder?: string;
}
CommandPaletteGroup {
    id: string; label?: ReactNode; items: CommandPaletteItem[];
}
CommandPaletteLabels {
    commands: string; back: string; close: string; loading: string; nested: string; navigateHint: string;
    selectHint: string; backHint: string; emptyTitle: (search: string) => string; emptyDescription: string;
    resultCount: (count: number) => string;
}
CommandPaletteProps {
    isOpen: boolean; onClose: (reason: CommandPaletteCloseReason) => void; groups: CommandPaletteGroup[];
    onItemSelect?: (item: CommandPaletteItem, event: CommandPaletteEvent) => void; search?: string;
    defaultSearch?: string; onSearchChange?: (search: string) => void; filter?: false | CommandPaletteFilter;
    shouldSearchNestedItems?: boolean; closeOnSelect?: boolean; shouldLoop?: boolean; loading?: boolean;
    hotkey?: string[]; onOpenRequest?: () => void; placeholder?: string; ariaLabel?: string;
    labels?: Partial<CommandPaletteLabels>;
    emptyState?: ReactNode | ((context: CommandPaletteContext) => ReactNode);
    footer?: ReactNode | ((context: CommandPaletteContext) => ReactNode);
    renderItem?: (item: CommandPaletteItem, state: CommandPaletteItemState) => ReactNode; searchIcon?: IconValue;
    backIcon?: IconValue; closeIcon?: IconValue; nestedIcon?: IconValue; iconVariant?: 'tile' | 'plain';
    width?: string; maxListHeight?: string; look?: Look;
}
```
```jsx
<NSCommandPalette
  isOpen={isOpen}
  onClose={close}
  hotkey={['mod', 'k']}
  onOpenRequest={open}
  groups={[{ id: 'pages', label: 'Pages', items: [{ id: 'home', label: 'Home', icon: 'home', onSelect: goHome }] }]}
/>
```
Slots: `backButton`, `badge`, `closeButton`, `closeIcon`, `closeKey`, `description`, `empty`, `footer`, `group`, `groupLabel`, `header`, `hint`, `hints`, `input`, `label`, `list`, `loadingBar`, `match`, `overlay`, `page`, `pageName`, `parent`, `plainIcon`, `row`, `rowEnd`, `rowText`, `searchIcon`, `skeletonRow`.

#### NSMenu
Use NSMenu for actions. Use NSDropdown to select a form value.
```typescript
MenuActionItem {
    type?: 'item'; isDanger?: boolean; onSelect?: () => void; label: ReactNode; icon?: IconValue;
    description?: ReactNode; shortcut?: string | string[]; suffix?: ReactNode; isDisabled?: boolean;
}
MenuChoiceItem {
    type: 'checkbox' | 'radio'; isChecked?: boolean; onSelect?: () => void; label: ReactNode; icon?: IconValue;
    description?: ReactNode; shortcut?: string | string[]; suffix?: ReactNode; isDisabled?: boolean;
}
MenuSubmenuItem {
    type: 'submenu'; items: MenuSubmenuEntry[]; label: ReactNode; icon?: IconValue; description?: ReactNode;
    shortcut?: string | string[]; suffix?: ReactNode; isDisabled?: boolean;
}
MenuGroup {
    type: 'group'; label: ReactNode; items: T[];
}
MenuProps {
    trigger: ReactElement; items: MenuEntry[]; isOpen?: boolean; defaultOpen?: boolean = false;
    onToggle?: (isOpen: boolean) => void; triggerOn?: 'click' | 'contextmenu' = 'click';
    placement?: Placement = 'bottom-start'; ariaLabel?: string; header?: ReactNode; footer?: ReactNode;
    submenuIcon?: IconValue = 'chevron-right'; checkIcon?: IconValue = 'check'; look?: Look;
}
```
```jsx
<NSMenu
  trigger={<NSIconButton icon="kebab-vertical" ariaLabel="More" />}
  items={[{ label: 'Rename', icon: 'pen', onSelect: rename }, { type: 'divider' }, { label: 'Delete', isDanger: true, onSelect: remove }]}
/>
```
Slots: `checkbox`, `divider`, `footer`, `group`, `groupLabel`, `header`, `item`, `itemContent`, `itemDescription`, `itemLabel`, `itemTrailing`, `shortcut`.

#### NSHoverCard
More details on hover, on keyboard focus and on a tap. The card stays open while the pointer is on it, and Escape closes it. Use NSTooltip for a short text.
```typescript
HoverCardProps {
    children: ReactElement; content: ReactNode | (() => ReactNode); placement?: Placement = 'top'; offset?: number;
    maxWidth?: string = '320px'; openDelay?: number; closeDelay?: number; isOpen?: boolean;
    defaultOpen?: boolean = false; onToggle?: (isOpen: boolean) => void; isDisabled?: boolean = false; look?: Look;
}
```
```jsx
<NSHoverCard content={() => <Profile id={id} />}>
  <NSButton variant="text">Maya Lopez</NSButton>
</NSHoverCard>
```
Slots: `root`.

#### NSTreeView
Set `hasLazyChildren` on an item and `onLoadChildren` on the tree to load children when the item opens.
```typescript
TreeViewItem {
    id: string; label: ReactNode; textValue?: string; icon?: IconValue; expandedIcon?: IconValue;
    badge?: ReactNode; isDisabled?: boolean; children?: TreeViewItem[]; hasLazyChildren?: boolean;
}
TreeViewLabels {
    loading: string; loadError: string; retry: string;
}
TreeViewProps {
    items: TreeViewItem[]; selectionMode?: 'none' | 'single' | 'multiple' = 'single'; selectedIds?: string[];
    defaultSelectedIds?: string[]; onSelectedIdsChange?: (selectedIds: string[]) => void; expandedIds?: string[];
    defaultExpandedIds?: string[]; onExpandedIdsChange?: (expandedIds: string[]) => void;
    onItemClick?: (item: TreeViewItem, event: TreeViewEvent) => void;
    onLoadChildren?: (item: TreeViewItem) => unknown; shouldExpandOnClick?: boolean = selectionMode === 'none';
    renderItem?: (item: TreeViewItem, state: TreeViewItemState) => ReactNode;
    renderActions?: (item: TreeViewItem) => ReactNode; showGuides?: boolean = false;
    showCheckboxes?: boolean = selectionMode === 'multiple'; size?: 'small' | 'medium' = 'medium';
    expandIcon?: IconValue = 'chevron-right'; checkIcon?: IconValue = 'check'; labels?: Partial<TreeViewLabels>;
    ariaLabel?: string; look?: Look;
}
```
Slots: `actions`, `badge`, `checkbox`, `content`, `end`, `icon`, `label`, `retry`, `row`, `status`, `surface`, `toggle`.

#### NSSortableList
Drag the handle, use the move buttons, or use the keyboard: Space lifts, the arrow keys move, Space drops, Escape cancels.
```typescript
SortableListLabels {
    handle: (label: string) => string; movePrevious: (label: string) => string;
    moveNext: (label: string) => string; itemRole: string; instructions: string;
    lifted: (position: SortableListPosition) => string; moved: (position: SortableListPosition) => string;
    dropped: (position: SortableListPosition) => string; cancelled: (position: SortableListPosition) => string;
}
SortableItemState {
    index: number; isFirst: boolean; isLast: boolean; isDragging: boolean; isDisabled: boolean;
    move: (toIndex: number) => void;
}
SortableListProps {
    items?: T[]; defaultItems?: T[]; getItemId: (item: T) => SortableListId;
    getItemLabel?: (item: T, index: number) => string = getFallbackLabel;
    renderItem: (item: T, state: SortableItemState) => ReactNode;
    onReorder?: (items: T[], move: SortableListMove) => void; orientation?: 'vertical' | 'horizontal' = 'vertical';
    variant?: 'raised' | 'divided' | 'plain' = 'raised'; size?: 'small' | 'medium' = 'medium';
    gap?: SpacingValue = variant === 'divided' ? '0px' : '8px'; showDragHandle?: boolean = true;
    dragHandleIcon?: IconValue = 'grip-vertical'; showMoveButtons?: boolean = true; movePreviousIcon?: IconValue;
    moveNextIcon?: IconValue; isItemDisabled?: (item: T, index: number) => boolean; isDisabled?: boolean = false;
    labels?: Partial<SortableListLabels>; ariaLabel?: string; look?: Look;
}
```
```jsx
<NSSortableList
  items={tasks}
  getItemId={(task) => task.id}
  getItemLabel={(task) => task.name}
  renderItem={(task) => task.name}
  onReorder={setTasks}
/>
```
Slots: `action`, `actions`, `content`, `handle`, `item`, `items`, `surface`, `track`, `well`.

#### NSSplitter
Sizes are percentages. The parent needs a height. A double click on the handle resets the sizes.
```typescript
SplitterLabels {
    handle: (index: number) => string; stepBack: (index: number) => string; stepForward: (index: number) => string;
    size: (size: number) => string;
}
SplitterProps {
    orientation?: 'horizontal' | 'vertical' = 'horizontal'; variant?: 'plain' | 'framed' | 'separated' = 'plain';
    sizes?: number[]; defaultSizes?: number[]; onSizesChange?: (sizes: number[]) => void;
    onSizesCommit?: (sizes: number[]) => void; handle?: ReactNode;
    renderHandle?: (state: SplitterHandleState) => ReactNode; showHandleGrip?: boolean = true;
    handleGripIcon?: IconValue; showStepButtons?: boolean = true; stepBackIcon?: IconValue;
    stepForwardIcon?: IconValue; keyboardStep?: number = 5; hitAreaSize?: number = 24; gap?: SpacingValue;
    isDisabled?: boolean = false; labels?: Partial<SplitterLabels>; look?: Look;
}
SplitterPanelProps {
    defaultSize?: number; minSize?: number; maxSize?: number; isCollapsible?: boolean; collapsedSize?: number;
    onCollapsedChange?: (isCollapsed: boolean) => void; showSurface?: boolean = true;
    children?: ReactNode | ((state: SplitterPanelState) => ReactNode);
}
```
```jsx
<NSSplitter defaultSizes={[30, 70]}>
  <NSSplitter.Panel minSize={20} isCollapsible>...</NSSplitter.Panel>
  <NSSplitter.Panel>...</NSSplitter.Panel>
</NSSplitter>
```
Slots: `grip`, `handle`, `panel`, `separator`, `gutter`, `step`, `steps`.

#### NSFloatingPanel
A window that the person moves and resizes. It is not modal, so the page stays usable.
```typescript
FloatingPanelLabels {
    move: string; resize: string; minimize: string; restore: string; close: string; moveHelp: string;
    resizeHelp: string; moveMenu: string; placements: Record<FloatingPanelPlacement, string>; sizeMenu: string;
    larger: string; smaller: string; defaultSize: string; moved: (position: FloatingPanelPosition) => string;
    resized: (size: FloatingPanelSize) => string;
}
FloatingPanelProps {
    isOpen: boolean; onClose?: () => void; title?: ReactNode; icon?: IconValue; actions?: ReactNode;
    position?: FloatingPanelPosition; defaultPosition?: FloatingPanelPlacement | FloatingPanelPosition;
    onPositionChange?: (position: FloatingPanelPosition) => void; size?: FloatingPanelSize;
    defaultSize?: FloatingPanelSize; onSizeChange?: (size: FloatingPanelSize) => void;
    minSize?: Partial<FloatingPanelSize>; maxSize?: Partial<FloatingPanelSize>; isDraggable?: boolean;
    shouldUseMomentum?: boolean; snapTo?: 'none' | 'edges' | 'corners'; isResizable?: boolean;
    isMinimized?: boolean; defaultMinimized?: boolean; onMinimizedChange?: (isMinimized: boolean) => void;
    showMinimizeButton?: boolean; showCloseButton?: boolean; closeOnEscape?: boolean; shouldFocusOnOpen?: boolean;
    boundary?: FloatingPanelBoundary = 'window'; boundaryPadding?: number; contentPadding?: SpacingValue;
    keyboardStep?: number; moveIcon?: IconValue; resizeIcon?: IconValue; minimizeIcon?: IconValue;
    restoreIcon?: IconValue; closeIcon?: IconValue; labels?: Partial<FloatingPanelLabels>; ariaLabel?: string;
    look?: Look;
}
```
Slots: `body`, `button`, `controls`, `corner`, `edge`, `grip`, `header`, `surface`, `title`.

#### NSTimeline
Use `items` or `<NSTimeline.Item>` children. `alternate` becomes `left` in a narrow container.

| `variant` | Result |
|---|---|
| `line` | The default list with a line |
| `river` | A ribbon that turns from side to side and fills up to the current item |
| `metro` | A metro map. `tracks` are the lines, and `track` puts an item on one or more of them |
| `orbit` | The items sit on a circle. Drag it, or use the arrow keys |
| `tunnel` | Cards one behind the other in depth |
| `ruler` | A date scale. Each item needs `dateTime` |

- `attachments` puts files, links, people or your own elements on an item.
- `details` on an item or on an attachment opens an NSHoverCard.
- `activeIndex` and `onActiveIndexChange` select the item in `orbit`, `tunnel` and `ruler`.
- `orientation`, `align`, `size` and `timestampPosition` work with `line` only.
- In the other variants each child must be a `NSTimeline.Item`.
```typescript
TimelineAttachment {
    id?: string | number; label: ReactNode; description?: ReactNode; icon?: IconValue; media?: ReactNode;
    color?: ComponentColor; details?: ReactNode; href?: string; target?: string;
    onClick?: (event: MouseEvent<HTMLElement, MouseEvent>) => void;
}
TimelineTrack {
    id: string; label: ReactNode; color?: ComponentColor;
}
TimelineItemData {
    id?: string | number; content?: ReactNode; title?: ReactNode; color?: ComponentColor; description?: ReactNode;
    timestamp?: ReactNode; dateTime?: string; status?: 'completed' | 'current' | 'pending' | 'failed';
    statusLabel?: string; icon?: IconValue; marker?: ReactNode; details?: ReactNode;
    attachments?: (TimelineAttachment | ReactElement)[]; track?: string | string[];
}
TimelineProps {
    items?: TimelineItemData[]; variant?: 'line' | 'river' | 'metro' | 'orbit' | 'tunnel' | 'ruler' = 'line';
    orientation?: 'vertical' | 'horizontal' = 'vertical'; align?: 'left' | 'right' | 'alternate' = 'left';
    size?: 'small' | 'medium' = 'medium'; timestampPosition?: 'inline' | 'end' | 'start' = 'inline';
    completedColor?: ComponentColor = 'brand'; tracks?: TimelineTrack[]; activeIndex?: number;
    defaultActiveIndex?: number; onActiveIndexChange?: (index: number) => void;
    formatDate?: (date: Date) => string; maxVisibleAttachments?: number;
    moreAttachmentsText?: (hiddenCount: number) => string = getMoreAttachmentsText;
    lessAttachmentsText?: string = 'Show less'; detailsLabel?: string = 'Details'; maxVisibleItems?: number;
    showMoreText?: string | ((hiddenCount: number) => string) = 'Show more'; showLessText?: string = 'Show less';
    loading?: boolean = false; loadingLabel?: string = 'Loading'; loadingItemCount?: number; ariaLabel?: string;
    look?: Look;
}
```
```jsx
<NSTimeline
  variant="river"
  items={[
    { title: 'Plan', status: 'completed', attachments: [{ label: 'Brief', icon: 'file', href: '/brief' }] },
    { title: 'Build', status: 'current', details: <BuildReport /> },
  ]}
/>
```
Slots: `attachment`, `attachmentIcon`, `attachments`, `card`, `connector`, `content`, `details`, `dial`, `dot`, `extra`, `footer`, `header`, `item`, `legend`, `list`, `marker`, `moreAttachments`, `node`, `panel`, `path`, `rail`, `scale`, `station`, `text`, `time`.

#### NSStepper
With `onStepClick`, finished steps become buttons.
```typescript
StepperStep {
    id?: string | number; label: ReactNode; description?: ReactNode;
    status?: 'completed' | 'current' | 'pending' | 'failed'; statusLabel?: string; icon?: IconValue;
    marker?: ReactNode; isDisabled?: boolean;
}
StepperProps {
    steps: StepperStep[]; activeStep?: number = 0; onStepClick?: (index: number) => void;
    orientation?: 'vertical' | 'horizontal' = 'horizontal'; size?: 'small' | 'medium' = 'medium';
    completedColor?: ComponentColor = 'brand'; isCompactWhenNarrow?: boolean = true;
    getCompactLabel?: (stepNumber: number, stepCount: number) => string = getDefaultCompactLabel;
    ariaLabel?: string = 'Progress'; look?: Look;
}
```
Slots: `bar`, `compact`, `compactText`, `count`, `segment`, `stepButton`, `stepNumber`, `marker`, `track`.

#### NSSegmentedControl
```typescript
SegmentedControlOption {
    value: string; label?: ReactNode; icon?: IconValue; ariaLabel?: string; isDisabled?: boolean;
}
SegmentedControlProps {
    options: SegmentedControlOption[]; value?: string; defaultValue?: string; onChange?: (value: string) => void;
    name?: string; size?: 'small' | 'medium' | 'large' = 'medium'; fullWidth?: boolean = false;
    isDisabled?: boolean = false; ariaLabel?: string; look?: Look;
}
```
Slots: `segment`, `segmentContent`, `segmentIndicator`, `segmentInput`, `segmentLabel`.

#### NSChoiceCardGroup
With `multiple` the value is `string[]`. `status` on an option shows a result (correct, incorrect).
```typescript
ChoiceCardOption {
    value: string; title: ReactNode; description?: ReactNode; icon?: IconValue; media?: ReactNode;
    badge?: ReactNode; content?: ReactNode; isDisabled?: boolean; status?: 'success' | 'error' | 'warning';
    statusLabel?: ReactNode; statusIcon?: IconValue;
}
SingleChoiceCardGroupProps {
    multiple?: false; value?: string; defaultValue?: string; onChange?: (value: string) => void;
    options: ChoiceCardOption[]; name?: string; label?: string; ariaLabel?: string; columns?: number;
    layout?: 'horizontal' | 'vertical'; marker?: 'number' | 'control' | 'letter' | 'none';
    renderOption?: (option: ChoiceCardOption, state: ChoiceCardState) => ReactNode; isRequired?: boolean;
    isDisabled?: boolean; isReadOnly?: boolean; helpMessage?: string; errorMessage?: string;
    iconPosition?: 'left' | 'right' | 'top'; iconAlign?: 'start' | 'center' | 'end'; look?: Look;
}
MultipleChoiceCardGroupProps {
    multiple: true; value?: string[]; defaultValue?: string[]; onChange?: (value: string[]) => void;
    options: ChoiceCardOption[]; name?: string; label?: string; ariaLabel?: string; columns?: number;
    layout?: 'horizontal' | 'vertical'; marker?: 'number' | 'control' | 'letter' | 'none';
    renderOption?: (option: ChoiceCardOption, state: ChoiceCardState) => ReactNode; isRequired?: boolean;
    isDisabled?: boolean; isReadOnly?: boolean; helpMessage?: string; errorMessage?: string;
    iconPosition?: 'left' | 'right' | 'top'; iconAlign?: 'start' | 'center' | 'end'; look?: Look;
}
```
Slots: `card`, `content`, `dot`, `extra`, `grid`, `header`, `input`, `key`, `label`, `mark`, `status`.

#### NSSearchField
The four fields below also take the NSTextField props. `onChange` gives the value, not the event.
```typescript
SearchFieldProps {
    name?: string = 'search'; value?: string; defaultValue?: string = ''; onChange?: (value: string) => void;
    onSearch?: (value: string) => void; debounceDuration?: number = 300; icon?: IconValue = 'search';
    clearIcon?: IconValue = 'close'; clearLabel?: string = 'Clear search'; loading?: boolean = false;
    loadingLabel?: string = 'Searching'; shortcut?: string[]; ariaLabel?: string = 'Search';
    size?: 'small' | 'medium' | 'large' | 'extra-large'; autoComplete?: string = 'off'; max?: number;
    maxLength?: number; min?: number; pattern?: string; placeholder?: string = 'Search'; step?: number;
    autoFocus?: boolean; color?: 'brand' | 'success' | 'warning' | 'error';
    onFocus?: (event: FocusEvent<HTMLInputElement, Element>) => void;
    onBlur?: (event: FocusEvent<HTMLInputElement, Element>) => void;
    onKeyDown?: (event: KeyboardEvent<HTMLInputElement>) => void;
    onClick?: (event: MouseEvent<HTMLInputElement, MouseEvent>) => void; label?: string; isRequired?: boolean;
    isDisabled?: boolean = false; isReadOnly?: boolean = false; errorMessage?: string; helpMessage?: string;
    shouldEnforceMaxLength?: boolean; look?: Look;
}
```
Slots: `icon`, `shortcut`.

#### NSPasswordField
```typescript
PasswordStrength {
    score: number; label: string; color?: ComponentColor;
}
PasswordRequirement {
    label: string; test: (value: string) => boolean;
}
PasswordFieldProps {
    value?: string; defaultValue?: string = ''; onChange?: (value: string) => void;
    showIcon?: IconValue = 'eye-on'; hideIcon?: IconValue = 'eye-off'; toggleLabel?: string = 'Show password';
    getStrength?: (value: string) => PasswordStrength; maxStrength?: number = 4;
    strengthLabel?: string = 'Password strength'; requirements?: PasswordRequirement[];
    requirementMetLabel?: string = 'Met:'; requirementNotMetLabel?: string = 'Not met:';
    size?: 'small' | 'medium' | 'large' | 'extra-large'; autoComplete?: string = 'current-password'; max?: number;
    maxLength?: number; min?: number; name: string; pattern?: string; placeholder?: string; step?: number;
    autoFocus?: boolean; color?: 'brand' | 'success' | 'warning' | 'error';
    onFocus?: (event: FocusEvent<HTMLInputElement, Element>) => void;
    onBlur?: (event: FocusEvent<HTMLInputElement, Element>) => void;
    onKeyDown?: (event: KeyboardEvent<HTMLInputElement>) => void;
    onClick?: (event: MouseEvent<HTMLInputElement, MouseEvent>) => void; label?: string; isRequired?: boolean;
    isDisabled?: boolean = false; isReadOnly?: boolean; errorMessage?: string; helpMessage?: string;
    shouldEnforceMaxLength?: boolean; look?: Look;
}
```
Slots: `meter`, `requirement`, `requirementMark`, `requirements`, `segment`, `strength`, `strengthLabel`.

#### NSNumberField
It limits the value to `min` and `max` on blur and on Enter. It reads a decimal point and a decimal comma: `1,5` is 1.5 and `1,500` is 1500. A form gets the number, not the text of `formatValue`.
```typescript
NumberFieldProps {
    value?: number; defaultValue?: number = null; onChange?: (value: number) => void; min?: number; max?: number;
    step?: number = 1; formatValue?: (value: number) => string; showStepButtons?: boolean = true;
    decreaseIcon?: IconValue = 'remove'; increaseIcon?: IconValue = 'plus'; decreaseLabel?: string = 'Decrease';
    increaseLabel?: string = 'Increase'; adornments?: Pick<InputAdornments, 'start'>;
    size?: 'small' | 'medium' | 'large' | 'extra-large'; autoComplete?: string = 'off'; name: string;
    placeholder?: string; autoFocus?: boolean; color?: 'brand' | 'success' | 'warning' | 'error';
    onFocus?: (event: FocusEvent<HTMLInputElement, Element>) => void;
    onBlur?: (event: FocusEvent<HTMLInputElement, Element>) => void;
    onKeyDown?: (event: KeyboardEvent<HTMLInputElement>) => void;
    onClick?: (event: MouseEvent<HTMLInputElement, MouseEvent>) => void; label?: string; isRequired?: boolean;
    isDisabled?: boolean = false; isReadOnly?: boolean = false; errorMessage?: string; helpMessage?: string;
}
```

#### NSTagInput
`validateTag` returns an error text. The tags are NSChip. A form gets one `name` entry for each tag.
```typescript
TagInputLabels {
    list: string; added: (tags: string[]) => string; removed: (tag: string) => string;
    remove: (tag: string) => string; duplicate: (tag: string) => string; limit: (maxTags: number) => string;
}
TagInputProps {
    value?: string[]; defaultValue?: string[]; onChange?: (tags: string[]) => void; maxTags?: number;
    validateTag?: (tag: string, tags: string[]) => string;
    tagColor?: ComponentColor | ((tag: string) => ComponentColor) = 'neutral';
    renderTag?: (tag: string, state: TagState) => ReactNode; icon?: IconValue; removeIcon?: IconValue = 'close';
    labels?: Partial<TagInputLabels>; size?: 'small' | 'medium' | 'large' | 'extra-large' = 'medium';
    autoComplete?: string = 'off'; name: string; placeholder?: string; autoFocus?: boolean = false;
    color?: 'brand' | 'success' | 'warning' | 'error' = 'brand';
    inputMode?: 'email' | 'search' | 'none' | 'text' | 'tel' | 'url' | 'numeric' | 'decimal';
    onFocus?: (event: FocusEvent<HTMLInputElement, Element>) => void;
    onBlur?: (event: FocusEvent<HTMLInputElement, Element>) => void;
    onKeyDown?: (event: KeyboardEvent<HTMLInputElement>) => void;
    onClick?: (event: MouseEvent<HTMLInputElement, MouseEvent>) => void; label?: string;
    isRequired?: boolean = false; isDisabled?: boolean = false; isReadOnly?: boolean = false;
    errorMessage?: string; helpMessage?: string; look?: Look;
}
```
Slots: `box`, `field`, `list`, `tag`.

#### NSBreadcrumb
The last item is the current page. Use `renderLink` for a router link.
```typescript
NavLinkProps {
    href?: string; onClick?: (event: MouseEvent<HTMLElement, MouseEvent>) => void; aria-current?: 'page';
    children: ReactNode;
}
BreadcrumbItem {
    label: ReactNode; href?: string; onClick?: (event: MouseEvent<HTMLElement, MouseEvent>) => void;
    icon?: IconValue;
}
BreadcrumbProps {
    items: BreadcrumbItem[]; maxItems?: number; renderLink?: RenderLink = renderAnchor;
    separator?: IconValue = 'chevron-right'; expandIcon?: IconValue = 'kebab-horizontal';
    getExpandLabel?: (hiddenCount: number) => string = getDefaultExpandLabel; ariaLabel?: string = 'Breadcrumb';
    look?: Look;
}
```
Slots: `expand`, `item`, `list`, `separator`, `text`.

#### NSPageHeader
```typescript
PageHeaderProps {
    title: ReactNode; description?: ReactNode; leading?: ReactNode; meta?: ReactNode; breadcrumb?: ReactNode;
    status?: ReactNode; actions?: ReactNode; tabs?: ReactNode; size?: 'medium' | 'large' = 'medium';
    showDivider?: boolean = false; headingLevel?: 1 | 2 | 3 | 4 | 5 | 6 = 1; look?: Look;
}
```
Slots: `actions`, `description`, `heading`, `intro`, `main`, `meta`, `tabs`, `text`, `title`.

#### NSSidebarNav
An item with `items` opens and closes. With `href` too, the row is a link and the chevron opens the items.
```typescript
SidebarNavItem {
    id: string; label: string; icon?: IconValue; href?: string;
    onClick?: (event: MouseEvent<HTMLElement, MouseEvent>) => void; badge?: string | number;
    badgeColor?: ComponentColor; suffix?: ReactNode; isDisabled?: boolean; items?: SidebarNavItem[];
}
SidebarNavGroup {
    id: string; label?: string; action?: ReactNode; items: SidebarNavItem[];
}
SidebarNavProps {
    groups: SidebarNavGroup[]; activeItemId?: string; isCollapsed?: boolean = false;
    variant?: 'plain' | 'raised' = 'plain'; header?: ReactNode; footer?: ReactNode;
    expandIcon?: IconValue = 'chevron-right'; renderLink?: RenderLink = renderAnchor; ariaLabel?: string = 'Main';
    look?: Look;
}
```
Slots: `badge`, `chevron`, `dot`, `footer`, `groupHeader`, `initial`, `item`, `label`, `list`, `row`, `toggle`.

#### NSFilterBar
The active filters are NSChip. On a small screen `children` move into a bottom sheet and keep their state when it closes.
```typescript
ActiveFilter {
    id: string; label: string; value?: ReactNode; icon?: IconValue;
}
FilterBarLabels {
    clearAll: string; showResults: string; activeFilters: string; count: (count: number) => string;
    remove: (filter: ActiveFilter) => string;
}
FilterBarProps {
    search?: ReactNode; children?: ReactNode; actions?: ReactNode; activeFilters?: ActiveFilter[];
    onRemoveFilter?: (id: string) => void; onClearAll?: () => void;
    renderActiveFilter?: (filter: ActiveFilter, onRemove?: () => void) => ReactNode; label?: string = 'Filters';
    icon?: IconValue = 'filter'; removeIcon?: IconValue = 'close'; labels?: Partial<FilterBarLabels>; look?: Look;
}
```
Slots: `actions`, `active`, `chip`, `chipName`, `chips`, `clear`, `controls`, `filters`, `search`, `sheet`, `sheetActions`.

#### NSCoachmark
It skips a step that has no target on the page.
```typescript
CoachmarkStep {
    target: string | RefObject<HTMLElement>; content: ReactNode; title?: ReactNode; icon?: IconValue;
    color?: ComponentColor; media?: ReactNode; placement?: Placement; nextButtonText?: string;
    highlightPadding?: number; highlightRadius?: number;
}
CoachmarkLabels {
    skip: string; back: string; next: string; done: string; close: string;
    getProgress: (current: number, total: number) => string;
}
CoachmarkProps {
    steps: CoachmarkStep[]; isOpen: boolean; onClose: (reason: CoachmarkCloseReason) => void; activeStep?: number;
    defaultActiveStep?: number; onStepChange?: (activeStep: number) => void; progress?: 'text' | 'dots' | 'none';
    showOverlay?: boolean; showArrow?: boolean; showSkipButton?: boolean; showCloseButton?: boolean;
    closeIcon?: IconValue; width?: string; highlightPadding?: number; highlightRadius?: number;
    labels?: Partial<CoachmarkLabels>; renderFooter?: (props: CoachmarkFooterProps) => ReactNode;
    iconPosition?: 'top' | 'right' | 'left'; iconAlign?: 'start' | 'end' | 'center'; look?: Look;
}
```
Slots: `arrow`, `close`, `content`, `footer`, `main`, `media`, `text`, `title`, `highlight`, `layer`, `progress`, `progressDot`.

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