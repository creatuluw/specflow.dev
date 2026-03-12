# SpecFlow Desktop

AI-powered specification management desktop application built with SvelteKit and Electrobun.

## Tech Stack

- **Frontend**: SvelteKit 5 + TypeScript + Tailwind CSS
- **Desktop**: Electrobun (lightweight Electron alternative)
- **Build**: Vite

## Development

### Prerequisites

- Node.js 18+
- npm 9+

### Install Dependencies

```bash
npm install
```

### Run in Development Mode

**Desktop App (with Electrobun):**
```bash
npm start
# or
npm run dev
```

**Web Only (for testing in browser):**
```bash
npm run web
```

The app will open in a desktop window at 1200x800 resolution.

## Building for Production

### Build for Current Platform
```bash
npm run build
```

### Platform-Specific Builds
```bash
# Windows
npm run build:win

# macOS
npm run build:mac

# Linux
npm run build:linux
```

Built applications will be in the `dist/` directory.

## Project Structure

```
specflow-desktop/
├── src/
│   ├── lib/              # Shared components and utilities
│   │   ├── components/    # UI components
│   │   ├── types/         # TypeScript types
│   │   └── utils/         # Helper functions
│   ├── routes/            # SvelteKit routes
│   ├── app.css            # Global styles
│   ├── app.html           # HTML template
│   ├── main.ts            # Electrobun main process
│   └── preload.ts         # Electrobun preload script
├── static/                # Static assets
├── electrobun.config.json # Electrobun configuration
└── package.json
```

## Features

- 📝 **Specification Management**: Create, edit, and manage project specifications
- 🤖 **AI-Powered**: Intelligent assistance for specification creation
- 💾 **Local Storage**: All data stored locally on your machine
- 🎨 **Modern UI**: Clean, intuitive interface with Tailwind CSS
- ⚡ **Fast**: Built with Vite for lightning-fast development

## Architecture

### Main Process (src/main.ts)
- Creates and manages the application window
- Handles file system operations
- Manages IPC (Inter-Process Communication)

### Renderer Process (SvelteKit)
- UI rendered in the browser window
- Communicates with main process via IPC
- Uses Svelte 5 runes for reactivity

### Preload Script (src/preload.ts)
- Secure bridge between main and renderer processes
- Exposes safe APIs to the renderer via contextBridge
- Type-safe communication channels

## Configuration

### Electrobun Config (electrobun.config.json)
- Window dimensions: 1200x800 (min: 800x600)
- Platform support: Windows, macOS, Linux
- Frame: Native window frame
- Icon: static/icons/app-icon

### Window Configuration
Edit `src/main.ts` to customize:
- Window size and position
- Background color
- DevTools (enabled in development)
- Menu customization

## IPC API

The preload script exposes these APIs to the renderer:

### File Operations
```typescript
// Read a file
const content = await window.electronAPI.readFile('/path/to/file.md');

// Write a file
await window.electronAPI.writeFile('/path/to/file.md', content);
```

### Dialogs
```typescript
// Open file dialog
const result = await window.electronAPI.showOpenDialog({
  filters: [{ name: 'Markdown', extensions: ['md'] }]
});

// Save file dialog
const result = await window.electronAPI.showSaveDialog({
  defaultPath: 'spec.md'
});
```

### App Info
```typescript
const appPath = await window.electronAPI.getAppPath();
const version = await window.electronAPI.getVersion();
const platform = window.electronAPI.platform; // 'win32', 'darwin', 'linux'
```

## Development Tips

### Hot Reload
Changes to SvelteKit files will hot reload in the desktop window during development.

### DevTools
DevTools automatically opens in development mode for debugging.

### Platform-Specific Issues
- **Windows**: Use backslashes for paths or use `path.join()`
- **macOS**: Gatekeeper may block unsigned apps during development
- **Linux**: May need to install additional dependencies for certain distributions

## Troubleshooting

### App Won't Start
1. Check Node.js version (18+ required)
2. Run `npm install` to ensure all dependencies are installed
3. Check console for errors

### Blank Window
1. Wait for SvelteKit to build (check terminal)
2. DevTools should show any JavaScript errors
3. Verify `http://localhost:5173` loads in a regular browser

### Build Fails
1. Run `npm run check` to verify TypeScript
2. Check `electrobun.config.json` for configuration issues
3. Ensure all static assets exist

## License

MIT

## Contributing

See the main repository for contribution guidelines.