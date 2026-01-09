# 6. Accessibility

Ensuring Warphead is usable by everyone, regardless of ability or assistive technology used.

---

## WCAG Conformance

**Target Level:** WCAG 2.1 Level AA

### Conformance Levels

- **Level A** - Basic accessibility (minimum)
- **Level AA** - Addresses major barriers (our target)
- **Level AAA** - Highest level (aspirational)

---

## Color Contrast Standards

### Text Contrast Requirements

| Text Type | Minimum Ratio | Warphead Standard |
|-----------|--------------|-------------------|
| **Normal text** (< 18px) | 4.5:1 | ✅ Met |
| **Large text** (≥ 18px or bold ≥ 14px) | 3:1 | ✅ Met |
| **UI components** | 3:1 | ✅ Met |

### Testing Contrast

**Manual Testing:**
1. Open browser DevTools
2. Inspect element
3. Check Accessibility pane
4. View contrast ratio

**Tools:**
- [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/)
- [Contrast Ratio Calculator](https://contrast-ratio.com/)
- Browser DevTools

### Color Combinations

**Approved Combinations:**

| Foreground | Background | Ratio | Pass |
|------------|------------|-------|------|
| White | `green-600` | 8.2:1 | ✅ AAA |
| White | `purple-600` | 10.1:1 | ✅ AAA |
| `slate-800` | White | 12.6:1 | ✅ AAA |
| `green-700` | `green-50` | 5.9:1 | ✅ AA |

**Non-Compliant (Avoid):**

| Foreground | Background | Ratio | Issue |
|------------|------------|-------|-------|
| `green-200` | `green-300` | 1.4:1 | ❌ Fails AA |
| `slate-400` | White | 2.9:1 | ❌ Fails AA |

---

## Keyboard Navigation

### Tab Order

All interactive elements must be accessible via keyboard in logical order:

1. Header navigation
2. Main content
3. Sidebar (if open)
4. Footer

### Focus Indicators

**All interactive elements must have visible focus:**

```css
/* Tailwind utilities */
focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2
```

**Minimum Requirements:**
- 2px ring around element
- 2px offset from element
- High contrast color
- Visible on all backgrounds

### Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `Tab` | Move focus forward |
| `Shift + Tab` | Move focus backward |
| `Enter` | Activate button/link |
| `Space` | Activate button, toggle checkbox |
| `Escape` | Close modal/dropdown |
| `Arrow keys` | Navigate within component |

### Skip Links

Provide skip navigation for keyboard users:

```html
<a href="#main-content" class="skip-link">
  Skip to main content
</a>

<main id="main-content">
  <!-- Page content -->
</main>

<style>
.skip-link {
  position: absolute;
  top: -40px;
  left: 0;
  padding: 8px;
  background: white;
  z-index: 100;
}

.skip-link:focus {
  top: 0;
}
</style>
```

---

## Screen Reader Support

### ARIA Labels

**Use ARIA labels for icon-only buttons:**

```html
<button aria-label="Close modal">
  <X class="w-5 h-5" />
</button>

<button aria-label="Open menu">
  <Menu class="w-5 h-5" />
</button>
```

### ARIA Roles

**Use semantic HTML first, ARIA when needed:**

```html
<!-- Good: Semantic HTML -->
<button>Click Me</button>
<nav>...</nav>
<main>...</main>

<!-- Use ARIA when semantic HTML isn't available -->
<div role="button" tabindex="0" onclick={...}>Custom Button</div>
```

### ARIA Live Regions

**Announce dynamic content:**

```html
<!-- Success message -->
<div role="status" aria-live="polite">
  File uploaded successfully!
</div>

<!-- Error message -->
<div role="alert" aria-live="assertive">
  Upload failed. Please try again.
</div>

<!-- Loading state -->
<div role="status" aria-live="polite" aria-busy="true">
  Loading...
</div>
```

### ARIA States

```html
<!-- Expanded/collapsed -->
<button aria-expanded={isOpen}>
  Menu
</button>

<!-- Disabled -->
<button aria-disabled="true" disabled>
  Submit
</button>

<!-- Selected -->
<div role="tab" aria-selected="true">
  Tab 1
</div>
```

### Alternative Text

**Images:**

```html
<!-- Informative image -->
<img src="chart.png" alt="Bar chart showing sales increase of 25% in Q4" />

<!-- Decorative image -->
<img src="decoration.png" alt="" />

<!-- Icons with adjacent text -->
<button>
  <Plus class="w-4 h-4" aria-hidden="true" />
  Add Item
</button>
```

---

## Form Accessibility

### Labels

**Always associate labels with inputs:**

```html
<!-- Good -->
<label for="email">Email</label>
<input id="email" type="email" />

<!-- Also good -->
<label>
  Email
  <input type="email" />
</label>

<!-- Bad - no association -->
<label>Email</label>
<input type="email" />
```

### Error Identification

```html
<div>
  <Label for="email">Email</Label>
  <input
    id="email"
    type="email"
    aria-invalid={!!errors.email}
    aria-describedby={errors.email ? "email-error" : undefined}
  />
  {#if errors.email}
    <p id="email-error" class="text-red-600 text-sm mt-1">
      {errors.email}
    </p>
  {/if}
</div>
```

### Required Fields

```html
<Label for="name">
  Name
  <span aria-label="required">*</span>
</Label>
<input id="name" type="text" required aria-required="true" />
```

---

## Testing Checklist

### Automated Testing

Use these tools for initial scans:

- **Lighthouse** (Chrome DevTools)
- **axe DevTools** (Browser extension)
- **WAVE** (WebAIM tool)

### Manual Testing

#### Keyboard Navigation

- [ ] Tab through entire page
- [ ] All interactive elements reachable
- [ ] Focus order is logical
- [ ] Focus indicators visible
- [ ] No keyboard traps
- [ ] Can navigate back with Shift+Tab
- [ ] Can activate with Enter/Space
- [ ] Can close modals with Escape

#### Screen Reader Testing

**Windows:**
- NVDA (free)
- JAWS (commercial)

**macOS:**
- VoiceOver (built-in)

**Testing checklist:**

- [ ] All text is read correctly
- [ ] Images have alt text
- [ ] Form labels are announced
- [ ] Errors are announced
- [ ] Dynamic content is announced
- [ ] Button purposes are clear
- [ ] Heading structure is logical

#### Visual Testing

- [ ] Zoom to 200% (text remains readable)
- [ ] High contrast mode works
- [ ] Color is not sole indicator
- [ ] Text meets contrast ratios
- [ ] Focus indicators visible
- [ ] No content loss at mobile size

---

## Common Accessibility Issues

### Issue: Missing Alt Text

**Problem:**
```html
<img src="chart.png" />
```

**Solution:**
```html
<img src="chart.png" alt="Sales chart showing 25% growth" />
```

### Issue: Low Contrast

**Problem:**
```html
<button class="bg-green-200 text-green-300">Click</button>
```

**Solution:**
```html
<button class="bg-green-600 text-white">Click</button>
```

### Issue: No Focus Indicator

**Problem:**
```css
button:focus {
  outline: none; /* Never do this without replacement */
}
```

**Solution:**
```css
button:focus {
  outline: none;
  ring: 2px;
  ring-color: green-500;
  ring-offset: 2px;
}
```

### Issue: Non-Descriptive Links

**Problem:**
```html
<a href="/docs">Click here</a>
```

**Solution:**
```html
<a href="/docs">Read the documentation</a>
```

---

## Accessibility Statement

Warphead is committed to ensuring digital accessibility for people with disabilities. We continually improve the user experience for everyone and apply relevant accessibility standards.

**Conformance:**
- WCAG 2.1 Level AA (target)
- Section 508 (compliance in progress)

**Feedback:**
If you encounter accessibility barriers, please contact our team.

---

## Resources

### Guidelines

- [WCAG 2.1](https://www.w3.org/WAI/WCAG21/quickref/)
- [MDN Accessibility](https://developer.mozilla.org/en-US/docs/Web/Accessibility)
- [A11y Project](https://www.a11yproject.com/)

### Tools

- [axe DevTools](https://www.deque.com/axe/devtools/)
- [WAVE](https://wave.webaim.org/)
- [Lighthouse](https://developers.google.com/web/tools/lighthouse)
- [Color Contrast Analyzer](https://www.tpgi.com/color-contrast-checker/)

### Screen Readers

- [NVDA](https://www.nvaccess.org/) (Windows, free)
- [JAWS](https://www.freedomscientific.com/products/software/jaws/) (Windows)
- [VoiceOver](https://www.apple.com/accessibility/voiceover/) (macOS/iOS)

---

**Next:** [Technical Implementation](../07-technical.md) - Code structure and APIs

