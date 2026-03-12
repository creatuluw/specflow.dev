# SpecFlow Desktop - Installation Guide

## Prerequisites

Before installing, ensure you have the following installed:

- **Node.js** version 18 or higher (https://nodejs.org/)
- **npm** or **pnpm** package manager
- **Git** (optional, for version control)

## Quick Start

### 1. Navigate to Project Directory

```bash
cd specflow.dev/specflow-desktop
```

### 2. Install Dependencies

```bash
npm install
```

This will install all required packages including:
- Svelte 5
- SvelteKit
- Vite
- Tailwind CSS
- TypeScript
- YAML parser
- Marked (Markdown renderer)

### 3. Start Development Server

```bash
npm run dev
```

The application will start at: **http://localhost:5173**

> **Note:** Vite may use port 5173 or another available port. Check the console output for the actual URL.

## Troubleshooting

### If `npm install` fails:

1. **Clear npm cache:**
   ```bash
   npm cache clean --force
   ```

2. **Delete node_modules and lock file:**
   ```bash
   rmdir /s /q node_modules
   del package-lock.json
   npm install
   ```

3. **Try with pnpm:**
   ```bash
   npm install -g pnpm
   pnpm install
   ```

### If `npm run dev` fails:

1. **Ensure dependencies are installed:**
   ```bash
   npm install
   ```

2. **Check Node.js version:**
   ```bash
   node --version
   ```
   Should be v18 or higher.

3. **Try clearing SvelteKit cache:**
   ```bash
   rmdir /s /q .svelte-kit
   npm run dev
   ```

### If Vite is not recognized:

This means dependencies aren't installed properly. Run:
```bash
npm install
```

The `vite` command comes from the `vite` package in dependencies, not a global install.

## Available Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run check` | Run TypeScript type checking |
| `npm run check:watch` | Type checking in watch mode |
| `npm run lint` | Run ESLint (if configured) |
| `npm run format` | Format code with Prettier (if configured) |

## Project Structure

After installation, you'll have:

```
specflow-desktop/
├── node_modules/        # Installed dependencies
├── src/
│   ├── lib/            # Reusable code
│   ├── routes/         # SvelteKit pages
│   └── app.*           # App entry files
├── static/             # Static assets
├── package.json        # Dependencies and scripts
├── svelte.config.js    # SvelteKit configuration
├── vite.config.ts      # Vite configuration
├── tailwind.config.js  # Tailwind CSS configuration
└── tsconfig.json       # TypeScript configuration
```

## Next Steps

After successful installation:

1. Open browser to http://localhost:5173
2. You should see the **Overview Dashboard** with mock specification data
3. Click **Create New Specification** to start the workflow
4. Navigate through all 7 workflow steps:
   - Overview → Create → Interview → Options → Draft → Tasks → Submit

## Known Issues

### Electrobun Integration

The `@electrobun/api` package is not yet published to npm. For now:
- Run as a web application with `npm run dev`
- Desktop builds will be added once Electrobun is available
- All functionality works in browser mode

### Port Conflicts

If port 5173 is already in use, Vite will automatically use the next available port (5174, 5175, etc.). Check the terminal output for the actual URL.

## Support

If you encounter issues:

1. Check Node.js version: `node --version` (must be 18+)
2. Clear cache and reinstall: `npm cache clean --force && npm install`
3. Check for error messages in the terminal
4. Review the `PHASE2_SUMMARY.md` for implementation details

## Success Indicators

You'll know installation succeeded when:

✅ `node_modules` folder is created  
✅ `npm run dev` starts without errors  
✅ Console shows "Local: http://localhost:5173"  
✅ Browser opens and displays the SpecFlow dashboard  
✅ No red errors in browser console  
✅ Navigation between views works  
✅ Mock data displays in overview  
