# 2. Foundations

## Colors

### Brand Colors

SpecFlow uses a modern blue and purple color palette that balances professionalism with approachability.

#### Primary Blue Palette

The blue palette represents trust, stability, and primary actions.

| Token | Hex Code | RGB | Usage |
|-------|----------|-----|-------|
| `blue-50` | `#eff6ff` | `rgb(239, 246, 255)` | Subtle backgrounds, hover states |
| `blue-100` | `#dbeafe` | `rgb(219, 234, 254)` | Secondary buttons, light backgrounds |
| `blue-200` | `#bfdbfe` | `rgb(191, 219, 254)` | Borders, hover states |
| `blue-400` | `#60a5fa` | `rgb(96, 165, 250)` | Standard blue accent |
| `blue-500` | `#3b82f6` | `rgb(59, 130, 246)` | Standard blue |
| `blue-600` | `#2563eb` | `rgb(37, 99, 235)` | **Primary** - Main actions, buttons |
| `blue-700` | `#1d4ed8` | `rgb(29, 78, 216)` | Hover/active states, pressed buttons |
| `blue-800` | `#1e40af` | `rgb(30, 64, 175)` | Dark text on light blue backgrounds |

#### Accent Purple Palette

The purple palette provides accents, emphasis, and secondary UI elements.

| Token | Hex Code | RGB | Usage |
|-------|----------|-----|-------|
| `purple-50` | `#f5f3ff` | `rgb(245, 243, 255)` | Form backgrounds, input fields, header |
| `purple-100` | `#ede9fe` | `rgb(237, 233, 254)` | Light accents, hover backgrounds |
| `purple-200` | `#ddd6fe` | `rgb(221, 214, 254)` | Borders, dividers, form outlines |
| `purple-400` | `#a78bfa` | `rgb(167, 139, 250)` | Standard accent color |
| `purple-500` | `#8b5cf6` | `rgb(139, 92, 246)` | Standard accent |
| `purple-600` | `#7c3aed` | `rgb(124, 58, 237)` | **Accent** - Important CTAs, badges |
| `purple-700` | `#6d28d9` | `rgb(109, 40, 217)` | Hover states, active elements |
| `purple-800` | `#5b21b6` | `rgb(91, 33, 182)` | Dark text on light purple backgrounds |

#### Stage Colors

Unique colors for each stage of the development workflow:

| Stage | Color | Hex Code | Usage |
|-------|-------|----------|-------|
| **DRAFT** | Gray | `#6b7280` | Initial task creation |
| **TODO** | Blue | `#3b82f6` | Ready for development |
| **IN PROGRESS** | Orange | `#f59e0b` | Active development |
| **TESTING** | Purple | `##8b5cf6` | Automated testing |
| **REVIEW** | Orange | `#f97316` | Human review |
| **DONE** | Green | `#10b981` | Ready for merge |
| **CLOSED** | Gray | `#6b7280` | Completed and deployed |

#### Functional Colors

| Purpose | Light Mode | Dark Mode | Usage |
|---------|-----------|-----------|-------|
| **Success** | `success-600` | `success-400` | Confirmations, success states |
| **Warning** | `warning-600` | `warning-400` | Warnings, important notices |
| **Error** | `error-600` | `error-400` | Errors, destructive actions |
| **Info** | `blue-500` | `blue-400` | Information, neutral feedback |

#### Neutral Colors (Gray)

| Token | Light Mode | Dark Mode | Usage |
|-------|-----------|-----------|-------|
| `gray-50` | Very light | N/A | Backgrounds, subtle dividers |
| `gray-100` | Light | N/A | Card backgrounds, hover states |
| `gray-200` | Medium light | N/A | Borders, dividers |
| `gray-400` | Medium | N/A | Placeholder text, disabled states |
| `gray-500` | Medium dark | N/A | Secondary text, labels |
| `gray-600` | Dark | N/A | Body text, headings |
| `gray-800` | Very dark | Light | Primary text in light mode |
| `gray-900` | Black-ish | White-ish | Backgrounds, primary text |

### Color Usage Guidelines

#### When to Use Each Color

**Blue (Primary)**
- ✅ Main action buttons
- ✅ Active/selected states
- ✅ Primary navigation highlights
- ✅ Information display
- ✅ Links and interactive elements
- ✅ TODO stage indicators

**Purple (Accent)**
- ✅ Secondary important actions
- ✅ Form inputs and focus states
- ✅ Premium/special features
- ✅ Badges and notifications
- ✅ TESTING stage indicators
- ✅ Call-to-action elements

**Green (Success)**
- ✅ DONE stage indicators
- ✅ Confirmations and success states
- ✅ Positive feedback

**Orange (Warning/In Progress)**
- ✅ IN PROGRESS stage indicators
- ✅ Warnings and important notices
- ✅ REVIEW stage indicators

**Red (Error)**
- ✅ Delete/remove actions
- ✅ Error messages
- ✅ Destructive confirmations
- ✅ Critical alerts

**Gray (Neutral)**
- ✅ Body text
- ✅ Borders and dividers
- ✅ Backgrounds
- ✅ Disabled states
- ✅ DRAFT and CLOSED stage indicators

#### Color Combinations

**Best Practices:**
- White text on `blue-600`, `purple-600`, `error-600`
- Dark text (`gray-800`) on `blue-100`, `purple-50`
- Always check contrast ratios (see Accessibility section)

### Accessibility Guidelines

All color combinations meet **WCAG 2.1 AA standards**:

#### Contrast Ratios

| Context | Minimum Ratio | Example |
|---------|--------------|---------|
| **Normal text** | 4.5:1 | `gray-800` on `white` |
| **Large text (18px+)** | 3:1 | `blue-700` on `blue-50` |
| **UI components** | 3:1 | `gray-400` borders |

#### Testing

```html
<!-- Good: High contrast -->
<button class="bg-primary-600 text-white">
  Click Me (Contrast: 8.2:1 ✓)
</button>

<!-- Bad: Low contrast -->
<button class="bg-blue-200 text-blue-300">
  Click Me (Contrast: 1.4:1 ✗)
</button>
```

**Tools:**
- [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/)
- Browser DevTools Accessibility Panel
- [Stark Figma Plugin](https://www.getstark.co/)

---

## Typography

### Type Scale

SpecFlow uses a fluid type scale that adapts to screen size.

| Token | Size | Line Height | Letter Spacing | Usage |
|-------|------|-------------|----------------|-------|
| `text-xs` | 0.75rem (12px) | 1.5 | 0 | Small labels, captions |
| `text-sm` | 0.875rem (14px) | 1.5715 | 0 | Body text, form labels |
| `text-base` | 1rem (16px) | 1.5 | -0.01em | Standard body text |
| `text-lg` | 1.125rem (18px) | 1.5 | -0.01em | Large body, subheadings |
| `text-xl` | 1.25rem (20px) | 1.5 | -0.01em | Card titles, section headers |
| `text-2xl` | 1.5rem (24px) | 1.415 | -0.01em | Page section titles |
| `text-3xl` | 2rem (32px) | 1.3125 | -0.01em | Main headings |
| `text-4xl` | 2.25rem (36px) | 1.25 | -0.01em | Hero headings |
| `text-5xl` | 3rem (48px) | 1.2 | -0.01em | Large display text |
| `text-6xl` | 4rem (64px) | 1.1562 | -0.01em | XL display text |

### Font Families

#### Primary: Inter

**Highly readable** sans-serif optimized for screens.

```css
font-family: 'Inter', system-ui, sans-serif;
```

**Available Weights:**
- 400 (Regular) - Body text
- 500 (Medium) - Emphasized text, labels
- 600 (Semi-bold) - Buttons, headings

**Usage:**
- Body text
- Form labels
- Descriptions
- UI Copy
- Paragraphs
- Headings
- Navigation

**Example:**
```html
<p class="font-sans text-base text-gray-600">
  Standard body text with excellent readability.
</p>

<h1 class="font-sans font-semibold text-3xl">
  Welcome to SpecFlow
</h1>
```

### Font Weights

| Token | Value | Name | Usage |
|-------|-------|------|-------|
| `font-normal` | 400 | Regular | Body text |
| `font-medium` | 500 | Medium | Labels, emphasized text |
| `font-semibold` | 600 | Semi-bold | Buttons, headings |
| `font-bold` | 700 | Bold | Strong emphasis |

### Letter Spacing (Tracking)

| Token | Value | Usage |
|-------|-------|-------|
| `tracking-tighter` | -0.02em | Dense headings |
| `tracking-tight` | -0.01em | Standard headings, body |
| `tracking-normal` | 0 | Default |
| `tracking-wide` | 0.01em | Subtle spacing |
| `tracking-wider` | 0.02em | Loose text |
| `tracking-widest` | 0.4em | Labels, uppercase |

### Platform Adjustments

**Windows:**
- Uses ClearType anti-aliasing
- Slightly bolder rendering
- Class: `antialiased` applied globally

**macOS:**
- Subpixel anti-aliasing
- Smooth font rendering
- Class: `antialiased` applied globally

**Linux:**
- Varies by distribution
- Generally good with modern browsers
- Test on target distros

---

## Iconography

We use **Lucide Svelte** for all icons - a beautiful, consistent icon library.

### Icon Grid System

**Base Size:** 24×24px  
**Stroke Width:** 2px (default)  
**Style:** Outline/stroked

### Sizes

| Size | Dimension | Usage |
|------|-----------|-------|
| **xs** | 12×12px | Badges, tiny indicators |
| **sm** | 16×16px | Inline with text, form inputs |
| **md** | 20×20px | Buttons, navigation |
| **lg** | 24×24px | Standard size, headers |
| **xl** | 32×32px | Feature cards, large buttons |
| **2xl** | 48×48px | Hero sections, empty states |

### Usage

```typescript
import { Database, Plus, Check, X, Kanban } from 'lucide-svelte';
```

```html
<!-- Standard size -->
<Database class="w-5 h-5 text-gray-600" />

<!-- In button -->
<button class="flex items-center gap-2">
  <Plus class="w-4 h-4" />
  Add Task
</button>

<!-- Large icon with color -->
<div class="flex items-center justify-center w-16 h-16 bg-success-50 rounded-lg">
  <Check class="w-8 h-8 text-success-600" />
</div>
```

### Stroke Weight

**Default:** 2px (Lucide default)

```html
<!-- Default stroke -->
<Icon class="w-5 h-5" />

<!-- Thinner stroke (use sparingly) -->
<Icon class="w-5 h-5" strokeWidth={1.5} />

<!-- Thicker stroke (for emphasis) -->
<Icon class="w-5 h-5" strokeWidth={2.5} />
```

### Naming Conventions

Lucide uses consistent naming:
- **Nouns:** `Database`, `User`, `File`
- **Actions:** `Plus`, `Minus`, `Edit`, `Trash`
- **Directional:** `ChevronLeft`, `ArrowRight`, `TrendingUp`

### Common Icons

| Icon | Component | Usage |
|------|-----------|-------|
| ➕ | `Plus` | Add, create new task |
| ✏️ | `Edit`, `Pencil` | Edit, modify |
| 🗑️ | `Trash`, `Trash2` | Delete, remove task |
| ✓ | `Check` | Confirm, success, done |
| ✕ | `X` | Close, cancel |
| ⚙️ | `Settings`, `Sliders` | Settings, config |
| 👤 | `User` | User profile |
| 🔍 | `Search` | Search functionality |
| 📁 | `Folder` | Folders, directories |
| 💾 | `Save`, `Download` | Save, export |
| 📋 | `Kanban` | Kanban board icon |
| 🔄 | `RefreshCw` | Refresh, update |
| ⚡ | `Zap` | Start, build |
| 🔗 | `Link` | Connection status |

**Browse all:** [Lucide Icons](https://lucide.dev/icons/)

---

## Spacing and Layout

### Spacing Scale

SpecFlow uses **Tailwind's default spacing scale** (based on 0.25rem = 4px):

| Token | Size | Pixels | Usage |
|-------|------|--------|-------|
| `0` | 0 | 0px | Reset spacing |
| `1` | 0.25rem | 4px | Tight spacing |
| `2` | 0.5rem | 8px | Very small gaps |
| `3` | 0.75rem | 12px | Small padding |
| `4` | 1rem | 16px | Standard spacing |
| `5` | 1.25rem | 20px | Medium spacing |
| `6` | 1.5rem | 24px | Large spacing |
| `8` | 2rem | 32px | Section spacing |
| `10` | 2.5rem | 40px | Large sections |
| `12` | 3rem | 48px | Major sections |
| `16` | 4rem | 64px | Hero spacing |
| `20` | 5rem | 80px | XL spacing |
| `24` | 6rem | 96px | XXL spacing |

### Grid System

**Base:** 7-column grid (one per Kanban stage)  
**Gutter:** 16px (gap-4) between stages  
**Max Width:** Full width for horizontal scrolling

```html
<!-- Responsive grid for stages -->
<div class="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-4">
  <StageColumn />
  <StageColumn />
  <!-- ... more stages -->
</div>
```

### Breakpoints

| Name | Min Width | Usage |
|------|-----------|-------|
| `sm` | 640px | Small tablets, large phones |
| `md` | 768px | Tablets, fewer stages visible |
| `lg` | 1024px | Laptops, small desktops |
| `xl` | 1280px | Desktops |
| `2xl` | 1536px | Large desktops |

### Container Padding

| Breakpoint | Padding (each side) |
|------------|---------------------|
| Mobile | 16px (`px-4`) |
| Tablet | 24px (`sm:px-6`) |
| Desktop | 32px (`lg:px-8`) |

### Component Spacing Guidelines

**Stage Columns:** `p-4` (16px padding)  
**Task Cards:** `p-4` (16px padding)  
**Buttons:** `px-3 py-1.5` (sm), `px-4 py-2` (md)  
**Form Fields:** `py-2 px-3`  
**Sections:** `mb-6` or `mb-8` between major sections  
**List Items:** `space-y-4` or `space-y-6`

---

## Elevation and Shadows

### Shadow Scale

| Token | CSS | Usage |
|-------|-----|-------|
| `shadow-sm` | `0 1px 2px rgba(0,0,0,0.05)` | Subtle elevation |
| `shadow` | `0 1px 3px rgba(0,0,0,0.1)` | Standard cards |
| `shadow-md` | `0 4px 6px rgba(0,0,0,0.1)` | Raised elements, hover |
| `shadow-lg` | `0 10px 15px rgba(0,0,0,0.1)` | Modals, dropdowns |
| `shadow-xl` | `0 20px 25px rgba(0,0,0,0.1)` | Popovers, tooltips |
| `shadow-2xl` | `0 25px 50px rgba(0,0,0,0.25)` | High elevation |

### Depth Tokens

**Level 0:** Base surface (no shadow)  
**Level 1:** Cards, panels (`shadow`)  
**Level 2:** Hover states (`shadow-md`)  
**Level 3:** Dropdowns, popovers (`shadow-lg`)  
**Level 4:** Modals, overlays (`shadow-xl`)

### Use Cases

```html
<!-- Task card at rest -->
<div class="bg-white rounded-lg shadow p-4">
  Task content
</div>

<!-- Task card on hover -->
<div class="bg-white rounded-lg shadow hover:shadow-md transition-shadow">
  Interactive task card
</div>

<!-- Drawer -->
<div class="fixed right-0 top-0 h-full bg-white shadow-xl">
  Drawer content
</div>

<!-- Modal -->
<div class="fixed inset-0 flex items-center justify-center bg-black/50">
  <div class="bg-white rounded-lg shadow-2xl p-8 max-w-md">
    Modal content
  </div>
</div>
```

---

## Motion and Transitions

### Timing

| Token | Duration | Easing | Usage |
|-------|----------|--------|-------|
| `duration-75` | 75ms | Default | Instant feedback |
| `duration-100` | 100ms | Default | Quick transitions |
| `duration-150` | 150ms | `ease-in-out` | **Standard** - Buttons, hover |
| `duration-200` | 200ms | `ease-in-out` | Color changes |
| `duration-300` | 300ms | `ease-out` | Smooth animations |
| `duration-500` | 500ms | `ease-in-out` | Page transitions |

### Easing Functions

```css
/* Quick start, slow end */
ease-out

/* Slow start, quick end */
ease-in

/* Smooth both ends (default) */
ease-in-out

/* Linear (avoid except for loading) */
linear
```

### Transition Patterns

**Hover States:**
```html
<button class="transition-colors duration-150 ease-in-out">
  Hover Me
</button>
```

**Transform Animations:**
```html
<div class="transition-transform duration-300 hover:scale-105">
  Scale on hover
</div>
```

**Multiple Properties:**
```html
<div class="transition-all duration-300">
  Smooth everything
</div>
```

### Choreography Rules

1. **Stagger** - Multiple elements animate in sequence (50-100ms delay)
2. **Duration** - Larger elements = longer duration
3. **Distance** - Movement over distance = longer duration
4. **Entrance** - `ease-out` (quick start)
5. **Exit** - `ease-in` (quick end)

### Animation Guidelines

**Do:**
- ✅ Use subtle, purposeful animations
- ✅ Keep durations under 500ms for UI
- ✅ Provide instant feedback on interactions
- ✅ Respect `prefers-reduced-motion`

**Don't:**
- ❌ Animate continuously (distracting)
- ❌ Use animations longer than 1 second for UI
- ❌ Animate too many elements at once
- ❌ Block interaction during animations

---

## Design Tokens

### Token Structure

All design tokens follow a consistent naming pattern:

```
{category}-{property}-{variant}-{state}
```

**Examples:**
- `color-primary-600` - Color category, primary property, 600 shade
- `text-xl` - Text category, XL size
- `space-4` - Spacing category, 16px value

### Tailwind Configuration

Defined in `tailwind.config.js`:

```javascript
colors: {
  primary: {
    DEFAULT: "#3b82f6",
    50: "#eff6ff",
    100: "#dbeafe",
    200: "#bfdbfe",
    300: "#93c5fd",
    400: "#60a5fa",
    500: "#3b82f6",
    600: "#2563eb",
    700: "#1d4ed8",
    800: "#1e40af",
    900: "#1e3a8a",
    950: "#172554",
  },
  secondary: {
    DEFAULT: "#8b5cf6",
    // ... more shades
  }
}
```

### Using Tokens

**In Components:**
```html
<div class="bg-primary-600 text-white px-4 py-2 text-lg font-semibold">
  Using design tokens via Tailwind
</div>
```

**In Custom CSS:**
```css
.custom-element {
  background-color: #2563eb;  /* primary-600 */
  font-family: 'Inter', system-ui, sans-serif;
  font-size: 1.25rem;  /* text-xl */
}
```

### Token Management

**Source of Truth:** `tailwind.config.js`  
**Distribution:** Tailwind CSS utilities  
**Updates:** Requires rebuild (`npm run build`)

---

**Next:** [Components](./03-components/README.md) - Complete component library with usage examples
