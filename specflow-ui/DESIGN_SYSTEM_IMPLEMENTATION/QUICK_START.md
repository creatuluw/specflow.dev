# Design System Quick Start Guide

**Last Updated:** January 9, 2026  
**For:** Developers working on SpecFlow UI

---

## 🚀 Quick Verification (2 minutes)

Check if design system is working:

```bash
# Start dev server
npm run dev

# Open browser to http://localhost:5173
# Look for:
# - Inter font loaded (check DevTools → Network → Fonts)
# - Blue primary buttons (#2563eb)
# - Purple accents (#8b5cf6)
# - Smooth hover transitions (150ms)
```

---

## 🎨 Essential Patterns

### Buttons

**Primary Action (Blue)**
```html
<button class="bg-primary-600 hover:bg-primary-700 active:bg-primary-800 text-white px-4 py-2 rounded-lg transition-all duration-150 ease-in-out font-medium">
  Save Changes
</button>
```

**Secondary Action (Purple)**
```html
<button class="bg-secondary-600 hover:bg-secondary-700 active:bg-secondary-800 text-white px-4 py-2 rounded-lg transition-all duration-150 ease-in-out font-medium">
  Cancel
</button>

**Destructive Action (Red)**
```html
<button class="bg-error-600 hover:bg-error-700 active:bg-error-800 text-white px-4 py-2 rounded-lg transition-all duration-150 ease-in-out font-medium">
  Delete
</button>
```

**Success Action (Green)**
```html
<button class="bg-success-600 hover:bg-success-700 active:bg-success-800 text-white px-4 py-2 rounded-lg transition-all duration-150 ease-in-out font-medium">
  Approve
</button>
```

---

## 🎯 Color Tokens

### When to Use What

| Situation | Use This |
|-----------|----------|
| Main actions, primary navigation | `primary-600` (blue) |
| Secondary accents, emphasis | `secondary-600` (purple) |
| Success states, confirmations | `success-600` (green) |
| Warnings, in-progress states | `warning-600` (orange) |
| Errors, destructive actions | `error-600` (red) |
| Neutral text, descriptions | `gray-600` or `gray-500` |

### Color Variants

```html
<!-- Light backgrounds -->
<div class="bg-primary-50">Light blue</div>

<!-- Medium accents -->
<div class="bg-primary-600">Primary blue</div>

<!-- Dark borders/text -->
<div class="text-primary-800">Dark blue text</div>
```

---

## 🃏 Cards & Containers

### Standard Card
```html
<div class="bg-white rounded-lg shadow-sm border border-gray-200 p-4 transition-all duration-150 ease-in-out hover:shadow-md hover:border-primary-200">
  <h3 class="font-semibold text-gray-900 mb-2">Card Title</h3>
  <p class="text-sm text-gray-600">Card description goes here</p>
</div>
```

### Interactive Card (Clickable)
```html
<a href="/path" class="block bg-white rounded-lg shadow-sm border border-gray-200 p-4 transition-all duration-150 ease-in-out hover:shadow-md hover:border-primary-200 cursor-pointer">
  <h3 class="font-semibold text-gray-900 group-hover:text-primary-600 mb-2">Card Title</h3>
  <p class="text-sm text-gray-600">Click to navigate</p>
</a>
```

---

## 🏷️ Badges & Labels

### Status Badges
```html
<!-- Success -->
<span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-success-100 text-success-800">
  Completed
</span>

<!-- Warning -->
<span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-warning-100 text-warning-800">
  In Progress
</span>

<!-- Error -->
<span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-error-100 text-error-800">
  Failed
</span>

<!-- Info/Primary -->
<span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary-100 text-primary-800">
  New Feature
</span>
```

### Priority Indicators
```html
<!-- Low -->
<span class="text-success-600 font-medium">🟢 Low</span>

<!-- Medium -->
<span class="text-warning-600 font-medium">🟡 Medium</span>

<!-- High -->
<span class="text-warning-600 font-medium">🟠 High</span>

<!-- Critical -->
<span class="text-error-600 font-medium">🔴 Critical</span>
```

---

## 📏 Spacing Scale

```html
<!-- Tight -->
<div class="gap-2 space-y-2">8px spacing</div>

<!-- Standard -->
<div class="gap-4 space-y-4">16px spacing</div>

<!-- Loose -->
<div class="gap-6 space-y-6">24px spacing</div>

<!-- Wide -->
<div class="gap-8 space-y-8">32px spacing</div>
```

---

## 🔄 Transitions & Animations

### Standard Hover
```html
<button class="transition-all duration-150 ease-in-out hover:bg-primary-700">
  Hover Me
</button>
```

### Scale Animation
```html
<div class="transition-transform duration-300 hover:scale-105">
  Scale on Hover
</div>
```

### Color Fade
```html
<div class="transition-colors duration-150 ease-in-out hover:text-primary-600">
  Color Change
</div>
```

---

## 🎯 Stage-Specific Patterns

### Kanban Stage Headers
```html
<div class="px-4 py-3 border-b border-gray-200 bg-stages-todo">
  <div class="flex items-center gap-2">
    <span class="text-sm font-semibold text-white">To Do</span>
    <span class="bg-white/20 text-white text-xs font-semibold px-2 py-0.5 rounded-full">5</span>
  </div>
</div>
```

**Available stage colors:**
- `bg-stages-draft` (gray)
- `bg-stages-todo` (blue)
- `bg-stages-inprogress` (orange)
- `bg-stages-testing` (purple)
- `bg-stages-review` (orange)
- `bg-stages-done` (green)
- `bg-stages-closed` (gray)

---

## 🚫 Common Pitfalls

### ❌ Don't Do This

```html
<!-- Hardcoded colors -->
<button style="background-color: blue;">Bad</button>
<button class="bg-blue-500">Bad</button>

<!-- Missing transitions -->
<button class="bg-primary-600 hover:bg-primary-700">Jerky</button>

<!-- Wrong color usage -->
<button class="bg-error-600">Non-destructive action</button>

<!-- Inconsistent spacing -->
<div class="mt-2 mb-4 pl-3 pr-5">Messy</div>
```

### ✅ Do This Instead

```html
<!-- Design tokens -->
<button class="bg-primary-600 hover:bg-primary-700">Good</button>

<!-- Smooth transitions -->
<button class="bg-primary-600 hover:bg-primary-700 transition-all duration-150 ease-in-out">Smooth</button>

<!-- Appropriate colors -->
<button class="bg-error-600">Delete</button>

<!-- Consistent spacing -->
<div class="p-4">Clean</div>
```

---

## 🛠️ Common Component Patterns

### Input Field
```html
<div class="space-y-2">
  <label class="block text-sm font-medium text-gray-700">Label</label>
  <input 
    type="text" 
    class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
    placeholder="Enter text..."
  />
</div>
```

### Select Dropdown
```html
<div class="space-y-2">
  <label class="block text-sm font-medium text-gray-700">Choose Option</label>
  <select 
    class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
  >
    <option value="">Select...</option>
    <option value="1">Option 1</option>
    <option value="2">Option 2</option>
  </select>
</div>
```

### Checkbox
```html
<label class="flex items-center gap-2 cursor-pointer">
  <input 
    type="checkbox" 
    class="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-2 focus:ring-primary-500"
  />
  <span class="text-sm text-gray-700">Check me</span>
</label>
```

---

## 🎨 Typography

```html
<!-- Headings -->
<h1 class="text-3xl font-bold text-gray-900">Page Title</h1>
<h2 class="text-2xl font-bold text-gray-900">Section Title</h2>
<h3 class="text-xl font-semibold text-gray-900">Subsection</h3>

<!-- Body text -->
<p class="text-base text-gray-600">Standard paragraph text</p>
<p class="text-sm text-gray-500">Small description text</p>

<!-- Labels -->
<span class="text-xs font-medium text-gray-500 uppercase tracking-wide">Category Label</span>
```

---

## 🔍 Debugging Tips

### Check if colors are working
```javascript
// In browser console
const btn = document.querySelector('button');
console.log(getComputedStyle(btn).backgroundColor);
// Should show: rgb(37, 99, 235) for primary-600
```

### Check font loading
```javascript
// In browser console
document.fonts.ready.then(() => {
  console.log('Fonts loaded:', document.fonts.size);
});
// Check if Inter is loaded in DevTools → Elements → Computed → font-family
```

### Verify Tailwind is configured
```bash
# Check tailwind.config.js exists
cat tailwind.config.js

# Look for design system colors in theme.colors
# primary, secondary, success, warning, error, stages
```

---

## 📚 Quick Reference Card

| Need | Use This Class |
|------|---------------|
| Primary button | `bg-primary-600 hover:bg-primary-700` |
| Secondary button | `bg-secondary-600 hover:bg-secondary-700` |
| Success button | `bg-success-600 hover:bg-success-700` |
| Error button | `bg-error-600 hover:bg-error-700` |
| Card container | `bg-white rounded-lg shadow-sm border border-gray-200 p-4` |
| Card hover | `hover:shadow-md hover:border-primary-200` |
| Transition | `transition-all duration-150 ease-in-out` |
| Standard spacing | `p-4`, `gap-4`, `space-y-4` |
| Text color (body) | `text-gray-600` |
| Text color (heading) | `text-gray-900` |
| Border color | `border-gray-200` |

---

## 🆘 When Things Go Wrong

### "Colors aren't showing"
1. Check browser console for CSS errors
2. Verify `tailwind.config.js` has color tokens
3. Clear browser cache and reload
4. Restart dev server

### "Font isn't loading"
1. Check network tab for failed font requests
2. Verify internet connection (Google Fonts)
3. Check `<head>` in `app.html`
4. Try clearing browser cache

### "Transitions feel jerky"
1. Ensure `transition-all` is applied
2. Check for `will-change` conflicts
3. Verify `duration` and `ease` classes
4. Test in different browsers

---

## 📖 Next Steps

- **Full Documentation:** See `SUMMARY.md` for detailed implementation
- **Design System Docs:** Check `E:/specflow.dev/docs/design-system/`
- **Component Examples:** Look at existing components in `src/lib/components/`
- **Tailwind Config:** Reference `tailwind.config.js` for all available tokens

---

## 💡 Pro Tips

1. **Always use transitions:** Even if it's just `duration-150`
2. **Be consistent:** Stick to the spacing scale
3. **Test hover states:** Always test with mouse and keyboard
4. **Check contrast:** Use WebAIM Contrast Checker if unsure
5. **Use semantic colors:** Don't use `error-600` for non-errors
6. **Think mobile first:** Test responsive behavior early

---

**Need Help?**
- Check existing components for examples
- Read full design system documentation
- Ask in team channels

**Remember:** Design system is for consistency. When in doubt, look at existing implementations!