# 5. Content & Tone

Guidelines for writing clear, consistent, and inclusive interface copy for the Warphead application.

---

## Voice & Tone Principles

### Voice (Consistent)

Warphead's voice is:

- **Professional** - Competent and reliable
- **Friendly** - Approachable and helpful
- **Direct** - Clear and concise
- **Confident** - Assured but not arrogant

### Tone (Contextual)

Tone adapts to the situation:

| Context | Tone | Example |
|---------|------|---------|
| **Success** | Encouraging, positive | "Your data has been uploaded successfully!" |
| **Error** | Helpful, solution-oriented | "We couldn't process that file. Try converting it to CSV first." |
| **Empty State** | Motivating, actionable | "No data yet. Upload a file to get started." |
| **Onboarding** | Welcoming, educational | "Welcome! Let's set up your first data model." |

---

## Writing for Interface Elements

### Buttons

**Be action-oriented and specific:**

✅ **Good:**
- "Upload File"
- "Save Changes"
- "Export to CSV"
- "Create Data Model"

❌ **Avoid:**
- "Click Here"
- "Submit"
- "OK"
- "Do It"

**Keep it short (2-4 words max):**
- Use verbs: "Add", "Delete", "Edit"
- Be specific: "Add Table" not just "Add"

### Form Labels

**Be clear and descriptive:**

```html
✅ Good
<Label for="email">Email Address</Label>
<Label for="table-name">Table Name</Label>

❌ Avoid
<Label for="email">Email</Label> <!-- Too terse -->
<Label for="table-name">Enter the name for your new table</Label> <!-- Too long -->
```

**Use sentence case:**
- "Table name" ✅
- "Table Name" ❌

### Placeholders

**Provide examples, not instructions:**

```html
✅ Good
<input placeholder="you@example.com" />
<input placeholder="sales_data_2024" />

❌ Avoid
<input placeholder="Enter your email" />
<input placeholder="Type here" />
```

### Helper Text

**Provide context and examples:**

```html
<Label for="sql">SQL Query</Label>
<textarea id="sql" ...></textarea>
<p class="text-xs text-slate-500 mt-1">
  Write a SELECT statement to query your data. Example: SELECT * FROM users LIMIT 10
</p>
```

### Tooltips

**Be brief and informative:**

✅ "Quick upload file"  
✅ "View system messages"  
✅ "Go to home page"

❌ "Click this button to upload a file to the system"  
❌ "Messages"

---

## Error Messaging

### Structure

Good error messages answer three questions:

1. **What happened?** - State the problem clearly
2. **Why did it happen?** - Explain the cause (if helpful)
3. **How to fix it?** - Provide actionable next steps

### Examples

**File Upload Error:**

```
✅ Good
"Upload failed: File too large"
"Files must be under 100MB. Try splitting your data into smaller files."

❌ Avoid
"Error 413: Request Entity Too Large"
"An error occurred. Please try again."
```

**Form Validation:**

```
✅ Good
"Email address is required"
"Password must be at least 8 characters"

❌ Avoid
"Invalid input"
"Field cannot be empty"
```

**System Error:**

```
✅ Good
"Connection lost"
"Check your internet connection and try again. If the problem persists, contact support."

❌ Avoid
"Error 500: Internal Server Error"
"Something went wrong"
```

---

## Success Messages

**Be specific and positive:**

```
✅ Good
"File uploaded successfully!"
"Changes saved"
"Table created: sales_data"

❌ Avoid
"Success!"
"Done"
"OK"
```

---

## Empty States

**Be helpful and actionable:**

### No Data Yet

```html
<h3>No data yet</h3>
<p>Get started by uploading your first file</p>
<Button>Upload File</Button>
```

### No Search Results

```html
<h3>No results for "{searchQuery}"</h3>
<p>Try adjusting your search terms or filters</p>
```

### No Items Found

```html
<h3>No tables found</h3>
<p>Create your first table to start analyzing data</p>
<Button>Create Table</Button>
```

---

## Confirmation Dialogs

**Be clear about consequences:**

### Destructive Actions

```html
<h2>Delete table?</h2>
<p>This will permanently delete "sales_data" and all its data. This action cannot be undone.</p>

<Button variant="danger">Delete Table</Button>
<Button variant="ghost">Cancel</Button>
```

### Non-Destructive Actions

```html
<h2>Unsaved changes</h2>
<p>You have unsaved changes. Do you want to save before leaving?</p>

<Button variant="primary">Save Changes</Button>
<Button variant="secondary">Discard</Button>
<Button variant="ghost">Cancel</Button>
```

---

## Inclusive Language Guidelines

### Be Gender-Neutral

✅ Use: they/them, user, person, people  
❌ Avoid: he/she, guys, manpower

### Be Ability-Inclusive

✅ Use: person with disability, accessible  
❌ Avoid: handicapped, wheelchair-bound, normal

### Be Culturally Sensitive

✅ Use: professional, business casual  
❌ Avoid: culturally-specific idioms that don't translate

### Examples

```
✅ Good
"Welcome! Let's get you started."
"Share this link with your team."

❌ Avoid
"Welcome, guys! Let's get you started."
"Share this link with your co-workers."
```

---

## Localization Guidelines

### Design for Translation

**Keep text concise:**
- German text is ~30% longer than English
- Chinese is often ~50% shorter
- Leave room for expansion in UI

**Avoid concatenation:**

```
❌ Avoid
message = "You have " + count + " items"

✅ Good
message = `You have {count} items`
// Allows translators to reorder words
```

**Use full sentences:**

```
❌ Avoid
"Items" + " (" + count + ")"

✅ Good
"{count} items"
```

### Cultural Considerations

- **Dates:** Use ISO format (YYYY-MM-DD) or locale-specific
- **Numbers:** Respect locale (1,000.00 vs 1.000,00)
- **Currency:** Always include symbol and code (USD $100)
- **Time:** Use 24-hour or respect locale

---

## Writing Style Guide

### Capitalization

**Sentence case for UI:**
- Buttons: "Upload file"
- Labels: "Email address"
- Headings: "Welcome to Warphead"

**Title case for page titles:**
- "Data Analysis Dashboard"
- "User Profile Settings"

### Punctuation

**Use periods for:**
- Full sentences in descriptions
- Help text

**Skip periods for:**
- Button labels
- Single-word labels
- Tooltips

### Numbers

- Use numerals: "3 files" not "three files"
- Use commas: "1,234" not "1234"
- Spell out: "zero" not "0" in prose

### Abbreviations

**Use common abbreviations:**
- CSV, JSON, SQL, API
- No need to spell out on first use

**Avoid obscure abbreviations:**
- Spell out technical terms initially
- Use tooltips for clarification

---

## Content Checklist

Before publishing copy:

- [ ] Action-oriented and specific
- [ ] Clear and concise (no jargon)
- [ ] Consistent with voice and tone
- [ ] Inclusive and accessible language
- [ ] Proper capitalization and punctuation
- [ ] Tested with screen readers
- [ ] Appropriate for context
- [ ] No spelling or grammar errors

---

## Examples in Production

**See:**
- `src/routes/+page.svelte` - Welcome messages
- `src/lib/components/Header.svelte` - Tooltips
- System messages drawer - Error/success messaging

---

**Next:** [Accessibility](../06-accessibility.md) - WCAG compliance and testing

