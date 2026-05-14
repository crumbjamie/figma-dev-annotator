# Plugma comprehensive guide

*Compiled from official documentation at https://www.plugma.dev/docs*
*Date: 2025-10-27*

---

## Overview

Plugma is a powerful toolkit designed to streamline Figma plugin development workflows. It makes it easier to create, build, and test Figma plugins with modern web frameworks.

### Key features

- **Modern framework support**: Works with React, Svelte, Vue, and vanilla JS/TS
- **Vite-powered bundling**: Fast development builds with HMR (Hot Module Replacement)
- **Browser preview**: Develop and test plugin UI in the browser using WebSockets
- **Developer tools**: Built-in toolbar, source maps, and debugging utilities
- **CLI commands**: Streamlined commands for dev, build, release, and testing
- **Environment variables**: Full support for .env files with mode-specific configs
- **Integrations**: One-command setup for Tailwind, Vitest, Playwright, ESLint, Prettier, and ShadCN

---

## Installation and setup

### Creating a new plugin

To scaffold a new plugin from a template:

```bash
# Using npm
npm create plugma@latest

# Using yarn
yarn create plugma

# Using pnpm
pnpm create plugma@latest

# Using bun
bun create plugma@latest
```

The command will walk you through:
1. Choosing plugin type (plugin or widget)
2. Selecting framework (React, Svelte, Vue, vanilla)
3. TypeScript or JavaScript
4. Adding integrations
5. Installing dependencies

### Quick start with defaults

```bash
# Create a React plugin with defaults
npm create plugma@latest -- plugin react --yes

# Create a Vue widget with specific integrations
npm create plugma@latest -- widget vue --add tailwind vitest prettier

# Create without installing dependencies
npm create plugma@latest -- widget svelte --yes --no-install
```

### Installing dependencies

After scaffolding:

```bash
cd my-plugin
npm install
```

### Starting development

```bash
npm run dev
```

This command:
- Starts a development server with HMR
- Creates a `dist` directory with `manifest.json`
- Enables WebSockets for browser preview
- Watches for file changes

---

## Project structure requirements

### Manifest file location

Plugma looks for the manifest in the following order (project root):

1. `manifest.ts` - TypeScript manifest (supports type safety)
2. `manifest.js` - JavaScript manifest
3. `manifest.json` - JSON manifest
4. `package.json` - Uses the `plugma.manifest` field

**If no manifest is found, Plugma will throw an error.**

### Manifest configuration

#### Using package.json

```json
{
  "plugma": {
    "manifest": {
      "id": "com.myplugin",
      "name": "My Plugin",
      "api": "1.0.0",
      "main": "src/code.js",
      "ui": "src/ui.js",
      "editorType": ["figma", "figjam"],
      "networkAccess": {
        "allowedDomains": ["none"]
      }
    }
  }
}
```

#### Using manifest.json

```json
{
  "id": "com.myplugin",
  "name": "My Plugin",
  "api": "1.0.0",
  "main": "src/code.js",
  "ui": "src/ui.js",
  "editorType": ["figma", "figjam"],
  "networkAccess": {
    "allowedDomains": ["none"]
  }
}
```

### Main and UI fields

- **main**: Points to the source file for the plugin's main thread code
- **ui**: Points to where the UI is mounted (entry point)

**Important**: These should point to **source files**, not dist files.

### File organisation tips

Consider renaming your UI entry file from `main.ts` to `ui.ts` to avoid confusion with the `main` field in the manifest.

---

## CLI commands and options

### Create command

Walks you through creating a Figma plugin or widget.

```bash
npm create plugma@latest [type?] [framework?] [options]
```

#### Options

- `--template <name>`: Use a specific template
- `--dir <path>`: Project directory name
- `--add <integrations...>`: Add specific integrations
- `--install <pkg-manager?>`: Install dependencies
- `--verbose`: Show detailed logging
- `--no-ts`: Use JavaScript instead of TypeScript
- `--no-add`: Skip add integrations
- `--no-install`: Skip dependency installation
- `-y, --yes`: Skip all prompts by accepting defaults
- `-d, --debug`: Enable debug mode

#### Examples

```bash
# Create a React plugin with defaults
npm create plugma@latest -- plugin react --yes

# Add specific integrations during creation
npm create plugma@latest -- widget vue --add tailwind vitest prettier

# Create project with defaults but don't install dependencies
npm create plugma@latest -- widget svelte --yes --no-install
```

### Dev command

Start a development server to develop your plugin.

```bash
npm run dev [options]
```

This command:
- Builds the `ui.html` and points it to the dev server
- Enables HMR for instant updates
- Creates a `dist` directory for importing into Figma

#### Options

- `-p, --port`: Specify a port number for the plugin preview
- `-o, --output`: Specify an output dir (default: `dist`)
- `-m, --mode`: Specify a mode (development, testing, etc.)
- `--no-websockets`: Disable WebSockets
- `--dock-plugin`: Minimise and dock the plugin in the Figma UI

#### Examples

```bash
# Start development server on port 3000
npm run dev -- -p 3000

# Run in testing mode
npm run dev -- --mode testing
```

### Build command

Create a production build before publishing.

```bash
npm run build [options]
```

This command compiles and bundles your plugin for distribution.

#### Options

- `-w, --watch`: Watch for changes and rebuild automatically
- `-o, --output`: Specify an output dir (default: `dist`)
- `-m, --mode`: Specify a mode

#### Examples

```bash
# Build the plugin
npm run build

# Build and watch for changes
npm run build -- -w
```

**Important**: Always create a build before publishing. The dev command points to a dev server, which won't work for users.

### Release command

Build the plugin and release to GitHub.

```bash
npm run release [version] [options]
```

This command:
- Builds the plugin
- Creates a GitHub release
- Automatically updates `plugma.pluginVersion` in `package.json`

#### Version

- `alpha`, `beta`, `stable`, or an integer (optional)
- If no version specified, increments automatically

#### Options

- `--title`: Custom title for the release
- `--notes`: Add release notes
- `--prefix`: Specify a prefix to prepend to version number (e.g., "figma-plugin")
- `-o, --output`: Specify an output dir (default: `dist`)

#### Examples

```bash
# Increment the next stable version
npm run release

# Release a beta version with custom title and notes
npm run release -- beta -t "New feature" -n "This release includes new features X and Y"

# Release with a custom prefix (creates tag: figma-plugin@1)
npm run release -- --prefix "figma-plugin" --title "Plugin Release"

# Release alpha version with custom prefix (creates tag: plugin@2-alpha.0)
npm run release -- alpha --prefix "plugin" --title "Alpha Release"
```

### Add command

Adds support for various integrations to your project.

```bash
npm create plugma@latest add [integration] [options]
```

#### Supported integrations

- `playwright` - End-to-end testing framework
- `vitest` - Unit testing framework
- `tailwind` - Utility-first CSS framework
- `shadcn` - Re-usable components with Radix UI and Tailwind
- `eslint` - Static code analysis tool
- `prettier` - Opinionated code formatter

#### Options

- `--install <pkg-manager?>`: Install dependencies
- `--no-install`: Skip dependency installation
- `--verbose`: Show detailed logs
- `--debug`: Enable debug mode

#### Examples

```bash
# Add Tailwind with detected package manager
npm create plugma@latest add tailwind --install

# Add ESLint with specific package manager
npm create plugma@latest add eslint --install pnpm

# Add Playwright without installing dependencies
npm create plugma@latest add playwright --no-install
```

Running `npm create plugma add` without an integration will show a list of available options.

### Installing Plugma globally

If you prefer to use the CLI globally:

```bash
npm install plugma -g
```

Then you can use `plugma dev`, `plugma build`, etc. directly.

---

## Configuration files

### vite.config.js

Plugma uses Vite for bundling. You can customise the bundling process with a `vite.config.js` file.

#### Basic configuration

```javascript
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode, context }) => {
  return {
    plugins: context == "ui" ? [react()] : []
  };
});
```

**Key points**:
- `context` can be `"ui"` or `"main"` - allows different configs for UI and main thread
- `mode` can be `"development"`, `"production"`, `"testing"`, etc.

#### Environment-specific configuration

```javascript
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode, context }) => {
  return {
    minify: mode == 'testing' ? true : false,
    plugins: context == "ui" ? [react()] : []
  };
});
```

#### Framework-specific examples

**Svelte**:
```javascript
import { defineConfig } from "vite";
import { svelte } from "@sveltejs/vite-plugin-svelte";

export default defineConfig((context) => {
  return {
    plugins: context == "ui" ? [svelte()] : []
  };
});
```

### index.html (optional)

By default, Plugma provides an HTML template. You can override it by creating an `index.html` in your project root:

```html
<html>
  <head>
    <title><!--[ PLUGIN_NAME ]--></title>
  </head>
  <body>
    <div id="app"></div>
    <!--[ PLUGIN_UI ]-->
  </body>
</html>
```

**Critical**: Include the `<!--[ PLUGIN_UI ]-->` placeholder - this is where Plugma injects your UI code.

### tsconfig.json

If using TypeScript, install Figma type definitions:

```bash
npm install @figma/plugin-typings
```

Add to `tsconfig.json`:

```json
{
  "compilerOptions": {
    "typeRoots": [
      "./node_modules/@types",
      "node_modules/@figma"
    ]
  }
}
```

---

## Environment variables

### Configuring .env files

Plugma loads environment variables from the following files (in order):

1. `.env` - Loaded in all cases
2. `.env.local` - Loaded in all cases, ignored by git
3. `.env.[mode]` - Only loaded in specified mode
4. `.env.[mode].local` - Only loaded in specified mode, ignored by git

Example:
- Running `npm run dev` (development mode) loads `.env`, `.env.local`, `.env.development`, `.env.development.local`
- Running `npm run build` (production mode) loads `.env`, `.env.local`, `.env.production`, `.env.production.local`

### Setting custom modes

Specify a custom mode with the `--mode` option:

```bash
npm run dev -- --mode testing
```

This loads `.env.testing` and `.env.testing.local`.

### Using environment variables

**Setting variables** (`.env.testing.local`):
```bash
VITE_SOME_KEY=123456789
VITE_API_URL=https://api.example.com
```

**Accessing in code**:
```javascript
console.log(import.meta.env.VITE_SOME_KEY);
```

### Important security notes

- **Must prefix with `VITE_`**: Variables must begin with `VITE_` to be exposed to client code
- **Bundled with plugin**: Environment variables are bundled into the plugin and can be discovered by inspecting the source code
- **Restart required**: `.env` files are loaded when Plugma starts - restart after making changes

**Warning**: Even variables used only in the main thread are bundled and can be discovered in the Figma plugin environment.

---

## Development workflow

### Step 1: Create and install

```bash
npm create plugma@latest
cd my-plugin
npm install
```

### Step 2: Start development server

```bash
npm run dev
```

### Step 3: Import plugin into Figma

1. Open a file in Figma (desktop app required)
2. Open Actions menu (Cmd + / or Ctrl + /)
3. Search for "Import plugin from manifest..."
4. Select `dist/manifest.json`

### Step 4: Develop with instant updates

- Make changes to your code
- Changes update instantly in Figma (HMR enabled)
- Use browser preview for easier debugging

### Step 5: Test in browser preview (optional)

- Plugin must be open in Figma
- Dev server must be running
- Access preview URL from terminal or developer toolbar
- Provides full browser DevTools experience

### Step 6: Build before publishing

```bash
npm run build
```

### Step 7: Test production build

1. Re-import the plugin using `dist/manifest.json`
2. Verify functionality
3. Test that it doesn't point to dev server

### Step 8: Release (optional)

```bash
npm run release
```

Or manually publish through Figma's plugin publishing process.

---

## Browser preview

### What is browser preview?

Browser preview allows your plugin UI to run in a browser during development, using WebSockets for two-way communication between Figma and the plugin UI.

### Benefits

- **Better debugging**: Full browser DevTools (inspect element, console, network tab)
- **Faster iteration**: Easier to test responsive layouts and styles
- **Familiar environment**: Develop like a web app
- **Live reload**: Changes update instantly

### How to use

1. Start dev server:
   ```bash
   npm run dev
   ```

2. Open plugin in Figma

3. Access preview:
   - Click WebSocket icon in developer toolbar (Opt + Cmd + J), or
   - Copy URL from terminal output

### Important notes

- **Message timing**: If the plugin runs before browser preview is open, messages sent from the main thread might be missed
- **Solution**: Wait for a "ready" message from the UI before sending messages from the main thread

### Disabling WebSockets

If you don't need browser preview:

```bash
npm run dev -- --no-websockets
```

---

## Developer tools

### Developer toolbar

Access the toolbar by pressing **Opt + Cmd + J** (Mac) or **Alt + Ctrl + J** (Windows) inside the plugin window.

#### Features

1. **WebSockets URL button**: Click to open browser preview
2. **Minimise plugin window**: Minimise the plugin to avoid blocking the canvas
3. **Delete clientStorage**: Clear clientStorage during development
4. **Delete root pluginData**: Clear pluginData stored on the document

### Source maps

Source maps are enabled by default in dev mode.

#### What are source maps?

Source maps help debug by mapping bundled/minified code back to your original source code. This makes error traces and debugging much easier.

#### Viewing source maps

1. Open plugin in Figma
2. Open Developer Tools (Cmd + Option + I on Mac, Ctrl + Shift + I on Windows)
3. Errors and console.logs show file paths and line numbers matching your source code

#### Using Chrome Workspaces

Edit source files directly from DevTools with persistent breakpoints:

1. Open DevTools → Sources → Filesystem tab
2. Click "Add folder" and select your plugin's root directory
3. Grant permission to read/write files
4. Chrome links source maps to actual files on disk

**Note**: When developing in browser preview, Chrome suggests adding workspace automatically.

---

## Migrating an existing plugin

### Prerequisites

Plugma is compatible with:
- React
- Svelte
- Vue
- Vanilla JS/TS

Compatibility with other frameworks may vary.

### Migration steps

#### Step 1: Install Plugma

```bash
npm install plugma@latest
```

#### Step 2: Update package.json scripts

```json
{
  "scripts": {
    "dev": "plugma dev",
    "build": "plugma build",
    "release": "plugma release"
  }
}
```

#### Step 3: Update file paths in manifest

Make sure `main` and `ui` fields point to **source files**, not dist files.

```json
{
  "main": "src/main.ts",
  "ui": "src/ui.ts"
}
```

**Tip**: Rename your UI entry file to `ui.ts` to avoid confusion with the `main` field.

#### Step 4: Wrap main code in default function

Plugma requires main code to be wrapped in and exported as a default function:

```javascript
export default function () {
  // Your Figma plugin main code here
  figma.showUI(__html__);

  figma.ui.onmessage = (msg) => {
    // Handle messages
  };
}
```

#### Step 5: Update or remove index.html

Either:
- **Remove** the `index.html` file (Plugma provides a default), or
- **Update** it to include the `<!--[ PLUGIN_UI ]-->` placeholder:

```html
<html>
  <head>
    <title><!--[ PLUGIN_NAME ]--></title>
  </head>
  <body>
    <div id="app"></div>
    <!--[ PLUGIN_UI ]-->
  </body>
</html>
```

#### Step 6: Add TypeScript definitions

If using TypeScript:

```bash
npm install @figma/plugin-typings
```

Update `tsconfig.json`:

```json
{
  "compilerOptions": {
    "typeRoots": [
      "./node_modules/@types",
      "node_modules/@figma"
    ]
  }
}
```

#### Step 7: Ensure UI framework mounts to correct div

Each framework mounts differently. Ensure the target element has `id="app"`.

**React**:
```javascript
import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './styles.css';

const root = createRoot(document.getElementById('app')!);
root.render(<App />);
```

**Svelte**:
```javascript
import { mount } from 'svelte';
import './styles.css';
import App from './App.svelte';

const app = mount(App, {
  target: document.getElementById('app')!,
});

export default app;
```

**Vue**:
```javascript
import { createApp } from 'vue';
import App from './App.vue';
import './styles.css';

createApp(App).mount('#app');
```

#### Step 8: Add vite.config.js

Create a `vite.config.js` in your project root:

```javascript
import { defineConfig } from "vite";
import { svelte } from "@sveltejs/vite-plugin-svelte";

export default defineConfig(({ context }) => {
  return {
    plugins: context == "ui" ? [svelte()] : []
  };
});
```

Adjust for your framework (React, Vue, etc.).

#### Step 9: Build and import in Figma

```bash
npm run build
```

1. Use Figma's Actions menu (Cmd + /)
2. Search for "Import plugin from manifest..."
3. Select `dist/manifest.json`

### Additional considerations

- **Asset bundling**: Since Figma plugins must bundle into single main and UI files, ensure all assets are:
  - Inlined during build, or
  - Hosted externally and included in `networkAccess` field

- **Network access**: If you load external resources, add domains to manifest:
  ```json
  {
    "networkAccess": {
      "allowedDomains": ["https://example.com", "https://api.example.com"]
    }
  }
  ```

---

## Bundling with Vite

### Why Vite?

Plugma uses Vite to bundle both main code and UI code because:
- **Fast**: Lightning-fast HMR during development
- **Modern**: Uses ES modules, optimised for modern browsers
- **Flexible**: Extensive plugin ecosystem
- **TypeScript support**: First-class TypeScript support

### Basic configuration

Use the `context` option to differentiate between UI and main code:

```javascript
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode, context }) => {
  return {
    plugins: context == "ui" ? [react()] : []
  };
});
```

- `context == "ui"`: Bundling the UI code
- `context == "main"`: Bundling the main thread code

### Environment-specific configuration

Customise bundling based on environment:

```javascript
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode, context }) => {
  return {
    minify: mode == 'production',
    sourcemap: mode == 'development',
    plugins: context == "ui" ? [react()] : []
  };
});
```

### Customising the UI template

Override Plugma's default HTML template by creating `index.html`:

```html
<html>
  <head>
    <title><!--[ PLUGIN_NAME ]--></title>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  </head>
  <body>
    <div id="app"></div>
    <!--[ PLUGIN_UI ]-->
  </body>
</html>
```

**Critical**: Always include `<!--[ PLUGIN_UI ]-->` placeholder.

---

## Integrations

### Overview

Plugma provides one-command setup for popular tools and libraries. Each integration:
- Adds configuration files
- Provides example code
- Installs dependencies

### Adding integrations

```bash
npm create plugma@latest add
```

Running without an integration name shows a list of available options.

### Supported integrations

#### Prettier

Opinionated code formatter for consistent code style.

```bash
npm create plugma@latest add prettier --install
```

#### Tailwind CSS

Utility-first CSS framework for rapid UI development.

```bash
npm create plugma@latest add tailwind --install
```

#### ShadCN

Re-usable components built with Radix UI and Tailwind CSS.

```bash
npm create plugma@latest add shadcn --install
```

**Note**: Requires Tailwind CSS to be installed first.

#### Vitest

Fast unit testing framework with Vite integration.

```bash
npm create plugma@latest add vitest --install
```

#### Playwright

End-to-end testing framework for modern web apps.

```bash
npm create plugma@latest add playwright --install
```

#### ESLint

Static code analysis tool for identifying problematic patterns.

```bash
npm create plugma@latest add eslint --install
```

### Integration options

- `--install <pkg-manager?>`: Install dependencies with specific package manager
- `--no-install`: Skip dependency installation
- `--verbose`: Show detailed logs
- `--debug`: Enable debug mode

### Adding multiple integrations

Add multiple integrations during plugin creation:

```bash
npm create plugma@latest -- plugin react --add tailwind vitest prettier eslint
```

---

## Best practices

### Development

1. **Use browser preview**: Easier debugging and faster iteration
2. **Enable source maps**: Essential for debugging minified code
3. **Use WebSockets**: Maintain communication between Figma and browser
4. **Use developer toolbar**: Quick access to clearing storage and data
5. **Test in Figma desktop app**: Always verify final behaviour in the actual environment

### Configuration

1. **Use manifest.ts**: Get type safety for your manifest
2. **Separate UI and main configs**: Use `context` in `vite.config.js`
3. **Use environment variables**: Keep secrets out of code
4. **Mode-specific configs**: Use `.env.[mode]` for different environments

### Building and releasing

1. **Always build before publishing**: Dev mode points to a server that won't work for users
2. **Test production builds**: Import and test the built plugin before releasing
3. **Use semantic versioning**: Use alpha, beta, stable release channels
4. **Add release notes**: Document what changed in each release
5. **Check asset bundling**: Ensure all assets are inlined or externally hosted

### Code organisation

1. **Wrap main code in function**: Required by Plugma
2. **Use type definitions**: Install `@figma/plugin-typings` for TypeScript
3. **Mount to #app**: Ensure UI framework targets `id="app"`
4. **Handle message timing**: Wait for "ready" from UI before sending messages

### Performance

1. **Use mode-specific builds**: Minify in production, source maps in development
2. **Optimise assets**: Keep bundle sizes small
3. **Lazy load when possible**: Split code for faster initial load
4. **Test with real data**: Performance can vary with complex Figma files

---

## Troubleshooting

### Plugin doesn't update in Figma

1. Ensure dev server is running (`npm run dev`)
2. Check that plugin is imported from `dist/manifest.json`
3. Try closing and reopening the plugin
4. Check for errors in Figma DevTools (Cmd + Option + I)

### Browser preview not working

1. Ensure WebSockets are enabled (don't use `--no-websockets`)
2. Plugin must be open in Figma before accessing preview
3. Dev server must be running
4. Check firewall settings blocking WebSocket connections

### Environment variables not loading

1. Ensure variable names start with `VITE_`
2. Restart dev server after changing `.env` files
3. Check that you're using `import.meta.env.VITE_VARIABLE_NAME`
4. Verify correct `.env.[mode]` file is being loaded

### Build fails

1. Check for TypeScript errors
2. Ensure all dependencies are installed (`npm install`)
3. Verify `vite.config.js` is correctly configured
4. Check that `main` and `ui` paths in manifest point to existing files

### Main code not working

1. Ensure main code is wrapped in `export default function() {}`
2. Check that `main` field in manifest points to correct file
3. Look for errors in Figma's DevTools console
4. Verify Figma API usage is correct

### Assets not loading

1. Ensure assets are imported correctly in code
2. Check that external domains are in `networkAccess.allowedDomains`
3. Verify assets are being bundled (check dist folder)
4. Use relative imports for local assets

---

## Additional resources

- **Full manifest fields**: See [Figma's plugin manifest documentation](https://www.figma.com/plugin-docs/manifest/)
- **Vite documentation**: [Env Variables and Modes](https://vitejs.dev/guide/env-and-mode.html)
- **Figma Plugin API**: [Official API documentation](https://www.figma.com/plugin-docs/)

---

## Summary checklist

### For new plugins

- [ ] Run `npm create plugma@latest`
- [ ] Choose framework and options
- [ ] Install dependencies (`npm install`)
- [ ] Start dev server (`npm run dev`)
- [ ] Import from `dist/manifest.json` in Figma
- [ ] Develop with browser preview
- [ ] Build before publishing (`npm run build`)

### For migrating existing plugins

- [ ] Install Plugma (`npm install plugma@latest`)
- [ ] Update package.json scripts
- [ ] Update manifest file paths to source files
- [ ] Wrap main code in default export function
- [ ] Update or remove index.html with placeholder
- [ ] Add TypeScript definitions
- [ ] Ensure UI mounts to `#app`
- [ ] Add `vite.config.js`
- [ ] Build and test (`npm run build`)

### For production

- [ ] Build plugin (`npm run build`)
- [ ] Test built plugin in Figma
- [ ] Verify no dev server dependencies
- [ ] Check all assets load correctly
- [ ] Test with real Figma files
- [ ] Release or publish through Figma
