# Plugma Documentation - Complete Guide

*Scraped on: 2025-10-27T12:26:07.216Z*

*Total pages: 9*

---

## Table of contents

1. [Getting started](#page-1)
2. [Plugin manifest](#page-2)
3. [Using the CLI](#page-3)
4. [Developer tools](#page-4)
5. [Browser preview](#page-5)
6. [Environment variables](#page-6)
7. [Migrating an existing plugin](#page-7)
8. [Bundling with Vite](#page-8)
9. [Integrations](#page-9)

---

## Page 1: Getting started

**URL:** https://www.plugma.dev/docs/getting-started

### Content

Getting Started
Plugin Manifest
Using The CLI
Developer Tools
Browser Preview
Environment Variables
Migrating An Existing Plugin
Bundling With Vite
Integrations

On this page

Getting Started
Scaffold A Plugin
Importing The Plugin
Before Publishing
Migrating An Existing Plugin
Getting Started

Plugma is a powerful toolkit designed to streamline your development workflow. It makes it easier to create, build, and test your plugins.

Scaffold A Plugin

To create a plugin from a template, run the following command in your terminal and follow the prompts.

npm
yarn
pnpm
bun
npm create plugma@latest
Installing Plugma

Change to the plugin directory and install the dependencies.

npm
yarn
pnpm
bun
cd my-plugin
npm install

Run the following to watch for changes while developing.

npm
yarn
pnpm
bun
npm run dev
Importing The Plugin

After you've run the dev, build or preview command, a dist directory will be created where you can import the plugin from the manifest.json file.

Open a file in Figma.
Search for "Import plugin from manifest..." using the Actions menu (Cmd + /).
Choose the manifest.json file from the dist folder.

Open the Figma desktop app, go to the Actions menu, search for your plugin, and select it. Your code changes will update instantly in the UI.

Before Publishing

Before publishing your plugin, make sure to create a build. If not, it will still point to the dev server and won't work properly for users.

npm
yarn
pnpm
bun
npm run build
Migrating An Existing Plugin

If you already have a Figma plugin, you can follow our migration guide to convert it to use Plugma.

Plugin manifest

### Related pages

- /docs/getting-started
- /docs/plugin-manifest
- /docs/using-the-cli
- /docs/developer-tools
- /docs/browser-preview
- /docs/environment-variables
- /docs/migrating-an-existing-plugin
- /docs/bundling-with-vite
- /docs/integrations
- /docs/migrating-an-existing-plugin
- /docs/plugin-manifest

---

## Page 2: Plugin manifest

**URL:** https://www.plugma.dev/docs/plugin-manifest

### Content

Getting Started
Plugin Manifest
Using The CLI
Developer Tools
Browser Preview
Environment Variables
Migrating An Existing Plugin
Bundling With Vite
Integrations

On this page

Plugin Manifest
Manifest Location
Main And UI Fields
Plugin Manifest

The manifest defines your Figma plugin’s core settings, including plugin details and network configurations. Here's how to set up the manifest to work with Plugma.

You can see the full list of available fields in Figma's plugin manifest documentation.

Manifest Location

Plugma looks for your plugin manifest in several locations, checking them in a specific order. The first valid manifest found will be used.

Manifest File Priority

Plugma checks for manifest files in the project root directory in the following order:

manifest.ts - TypeScript manifest file (supports type safety)
manifest.js - JavaScript manifest file
manifest.json - JSON manifest file
package.json - Uses the plugma.manifest field

If no manifest is found in any of these locations in the project root, Plugma will throw an error.

Example using package.json
{
	//...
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
Example using manifest.json

### Related pages

- /docs/getting-started
- /docs/plugin-manifest
- /docs/using-the-cli
- /docs/developer-tools
- /docs/browser-preview
- /docs/environment-variables
- /docs/migrating-an-existing-plugin
- /docs/bundling-with-vite
- /docs/integrations

---

## Page 3: Using the CLI

**URL:** https://www.plugma.dev/docs/using-the-cli

### Content

Getting Started
Plugin Manifest
Using The CLI
Developer Tools
Browser Preview
Environment Variables
Migrating An Existing Plugin
Bundling With Vite
Integrations

On this page

Using The CLI
Commands
Installing Globally
Using The CLI

Plugma comes with a Command Line Interface that supports the following commands.

Commands
Create

Walks you through creating a Figma plugin or widget.

Usage
npm
yarn
pnpm
bun
npm create plugma@latest [type?] [framework?] [options]
Options
--template <name>: Use a specific template
--dir <path>: Project directory name
--add <integrations...>: Add specific integrations
--install <pkg-manager?>: Install dependencies
--verbose: Show detailed logging
--no-ts: Use JavaScript instead of TypeScript
--no-add: Skip add integrations
--no-install: Skip dependency installation
-y, --yes: Skip all prompts by accepting defaults
-d, --debug: Enable debug mode
Example
npm
yarn
pnpm
bun
# Create a react plugin with the defaults
npm create plugma@latest -- plugin react --yes

# Add specific integrations during creation
npm create plugma@latest -- widget vue --add tailwind vitest prettier

# Created project with defaults but don't install depedendencies
npm create plugma@latest -- widget svelte --yes --no-install
Dev

Start a server to develop your plugin. This command builds the ui.html and points it to the dev server making it easier to develop and debug your plugin.

Usage
npm
yarn
pnpm
bun
npm run dev [options]
Options
-p, --port: Specify a port number for the plugin preview.
-o, --output: Specify an output dir, default is dist.
-m, --mode: Specify a mode.
--no-websockets: Disable WebSockets.
--dock-plugin: Minimise and dock the plugin in the Figma UI.
Example
npm
yarn
pnpm
bun
# Start development server on port 3000
npm run dev -- -p 3000
Build

Create a build before publishing. This command compiles and bundles your plugin, preparing it for distribution.

Usage
npm
yarn
pnpm
bun
npm run build [options]
Options
-w, --watch: Watch for changes and rebuild automatically.
-o, --output: Specify an output dir, default is dist.
-m, --mode: Specify a mode.
Example
npm
yarn
pnpm
bun
# Build the plugin
npm run build

# Build and watch for changes
npm run build -- -w
Release

Build the plugin and release to GitHub. This command automates creating a new GitHub release with your latest changes. If no version is specified, it will automatically update the plugma.pluginVersion field in package.json.

npm
yarn
pnpm
bun
npm run release [version] [options]
Version
alpha, beta, stable or an integer (optional)
Options
--title: Custom title for the release.
--notes: Add release notes.
--prefix: Specify a prefix to prepend to the version number (e.g., "figma-plugin").
-o, --output: Specify an output dir, default is dist.
Example
npm
yarn
pnpm
bun
# Increment the next stable version
npm run release

# Release a beta version with custom title and notes
npm run release -- beta -t "New feature" -n "This release includes new features X and Y"

# Release with a custom prefix (creates tag: figma-plugin@1)
npm run release -- --prefix "figma-plugin" --title "Plugin Release"

# Release alpha version with custom prefix (creates tag: plugin@2-alpha.0)
npm run release -- alpha --prefix "plugin" --title "Alpha Release"
Add

Adds support for various integrations to your project, including testing frameworks, UI libraries, and other development tools.

Usage
npm
yarn
pnpm
bun
npm create plugma@latest add
Integration
playwright
vitest
tailwind
shadcn
eslint
prettier
Options
--install <pkg-manager?>: Install dependencies
--no-install: Skip dependency installation
--verbose: Show detailed logs
--debug: Enable debug mode
Examples
npm
yarn
pnpm
bun
# Add tailwind with detected package manager
npm create plugma@latest add tailwind --install

# Add eslint with specific package manager
npm create plugma@latest add eslint --install pnpm

# Add playwright without installing dependencies
npm create plugma@latest add playwright --no-install
Installing Globally

If you'd prefer to use the CLI globally you can install it using the following.

npm
yarn
pnpm
bun
npm install plugma -g
Plugin manifest
Developer tools

### Related pages

- /docs/getting-started
- /docs/plugin-manifest
- /docs/using-the-cli
- /docs/developer-tools
- /docs/browser-preview
- /docs/environment-variables
- /docs/migrating-an-existing-plugin
- /docs/bundling-with-vite
- /docs/integrations
- /docs/plugin-manifest
- /docs/developer-tools

---

## Page 4: Developer tools

**URL:** https://www.plugma.dev/docs/developer-tools

### Content

Getting Started
Plugin Manifest
Using The CLI
Developer Tools
Browser Preview
Environment Variables
Migrating An Existing Plugin
Bundling With Vite
Integrations

On this page

Developer Tools
Developer Toolbar
Source Maps
Developer Tools

Plugma comes with several tools to make developing plugins easier, with more coming soon.

Developer Toolbar

The developer tool bar allows you to open the browser preview, minimise the plugin window and clear clientStorage and pluginData. You can open the developer toolbar by clicking into the plugin window and pressing Opt + Cmd + J.

Websockets URL button: With websockets enabled you can click on the websockets connection icon to open the browser preview.
Minimise plugin window: When you don't want the plugin window to get in the way of your canvas you can minimise the plugin window by clicking the "Minimise window" option from the more menu.
Delete clientStorage: Plugma makes it convenient to delete clientStorage while deverloping by clicking the "Delete client storage" option from the more menu.
Delete root pluginData: Often data is stored as pluginData on the document in cases where its specific to the file. to delete this data click "Delete root PluginData" from the more menu.
Source Maps

By default source maps are enabled in dev mode.

Source maps help you debug your Figma plugin by mapping the code running in the plugin (which is often minified or bundled) back to your original source code. This makes it easier to trace errors and understand what your code is doing during development.

Viewing Source Maps
Open your plugin in Figma.
Use Developer Tools (Cmd + Option + I on Mac, Ctrl + Shift + I on Windows).
When an error occurs or you add a console.log, the file paths and line numbers should match your source code.
Using Workspaces To Edit Files

If you want to edit your source files directly from Chrome DevTools and have breakpoints persist across reloads.

Open DevTools → Sources → Filesystem tab.
Click "Add folder" and select your plugin’s root directory.
Grant permission to read/write the files.
Chrome will now link the source maps to your actual files on disk, allowing you to edit them live during development.

If you're developing in the browser, Chrome will suggest adding your workspace automatically.

Using the CLI
Browser preview

### Related pages

- /docs/getting-started
- /docs/plugin-manifest
- /docs/using-the-cli
- /docs/developer-tools
- /docs/browser-preview
- /docs/environment-variables
- /docs/migrating-an-existing-plugin
- /docs/bundling-with-vite
- /docs/integrations
- /docs/using-the-cli
- /docs/browser-preview

---

## Page 5: Browser preview

**URL:** https://www.plugma.dev/docs/browser-preview

### Content

Getting Started
Plugin Manifest
Using The CLI
Developer Tools
Browser Preview
Environment Variables
Migrating An Existing Plugin
Bundling With Vite
Integrations

On this page

Browser Preview
Browser Preview

Plugma enables your plugin UI to run in the browser during development by using WebSockets for two-way communication between Figma and the plugin UI. Developing Figma plugins traditionally requires testing within the Figma desktop app, which has several limitations. Browser preview changes this by allowing you to develop and test your plugin in any browser while maintaining full communication with Figma.

To preview your plugin UI make sure your plugin is open in Figma and the development server running with the following command. You can access the URL preview from the terminal or via the built in developer toolbar.

npm
yarn
pnpm
bun
npm run dev
If the plugin runs before the browser preview is open, any messages sent from the main thread at that time might be missed. To prevent this, wait for a "ready" message from the UI before sending messages.
Developer tools
Environment variables

### Related pages

- /docs/getting-started
- /docs/plugin-manifest
- /docs/using-the-cli
- /docs/developer-tools
- /docs/browser-preview
- /docs/environment-variables
- /docs/migrating-an-existing-plugin
- /docs/bundling-with-vite
- /docs/integrations
- /docs/developer-tools
- /docs/environment-variables

---

## Page 6: Environment variables

**URL:** https://www.plugma.dev/docs/environment-variables

### Content

Getting Started
Plugin Manifest
Using The CLI
Developer Tools
Browser Preview
Environment Variables
Migrating An Existing Plugin
Bundling With Vite
Integrations

On this page

Environment Variables
Configuring `.Env` Files
Setting Modes
Referencing Env Variables
Further Documentation
Environment Variables

Plugma supports environment variables by loading .env files located in the root of your project.

Configuring .env Files

Plugma will load the following .env files from your project root.

.env                # loaded in all cases
.env.local          # loaded in all cases, ignored by git
.env.[mode]         # only loaded in specified mode
.env.[mode].local   # only loaded in specified mode, ignored by git

For instance, if you are using a development mode, .env.development and .env.development.local (if available) will be loaded.

Setting Modes

To specify the environment mode, pass the --mode option to the command. By default, plugma dev runs in development mode, and plugma build runs in production mode.

Specifying a custom mode allows for tailored environment setups, such as testing configurations, without committing sensitive data to GitHub. For example, running plugma dev --mode testing will load variables from .env.testing and, if present, .env.testing.local.

# .env.testing.local
VITE_SOME_KEY=123456789
Referencing Env Variables

To reference environment variables in your code, use import.meta.env.VITE_SOME_KEY. Variables must begin with VITE_, this is to prevent accidentally leaking env variables to the browser client.

Example
console.log(import.meta.env.VITE_SOME_KEY);
Environment variables must be prefixed with VITE_ to be exposed to the client code. Be mindful that these values are bundled with the plugin and can be discovered by inspecting the bundled source code where the plugin runs inside Figma, even if used only in the main thread.
.env files are loaded when Plugma starts. Restart the command after making changes.
Further Documentation

For more information see Vite: Env Variables and Modes.

Browser preview
Migrating an existing plugin

### Related pages

- /docs/getting-started
- /docs/plugin-manifest
- /docs/using-the-cli
- /docs/developer-tools
- /docs/browser-preview
- /docs/environment-variables
- /docs/migrating-an-existing-plugin
- /docs/bundling-with-vite
- /docs/integrations
- /docs/browser-preview
- /docs/migrating-an-existing-plugin

---

## Page 7: Migrating an existing plugin

**URL:** https://www.plugma.dev/docs/migrating-an-existing-plugin

### Content

Getting Started
Plugin Manifest
Using The CLI
Developer Tools
Browser Preview
Environment Variables
Migrating An Existing Plugin
Bundling With Vite
Integrations

On this page

Migrating An Existing Plugin
Steps To Migrate
Additional Considerations
Migrating An Existing Plugin

This guide outlines the steps to update your Figma plugin to work seamlessly with Plugma. While Plugma is compatible with React, Svelte, Vue, and vanilla JS/TS, compatibility with other frameworks may vary.

Steps To Migrate
1: Install Plugma

Add Plugma as a dependency in your project.

npm
yarn
pnpm
bun
npm install plugma@latest
2: Update package.json Scripts

Add Plugma commands in the scripts section to handle development, building, previewing, releasing and testing.

"scripts": {
    "dev": "plugma dev",
    "build": "plugma build",
    "release": "plugma release"
}
3: Update File Paths In manifest.json

Make sure the main and ui fields point to the source files and not the dist files. The ui field should point to where the UI is mounted. You can organize these files however you prefer. To avoid confusion with the main field, consider renaming your UI entry file (typically main.ts or main.js) to something like ui.ts.

{
	// ...
	"main": "src/main.ts",
	"ui": "src/ui.ts"
}
4: Wrap Your main Code In A Default Function

Plugma requires that your main code is wrapped in and exported as a default function, so that it can enable certain features during development.

export default function () {
	// Your Figma plugin main code here
}
5: Update Or Remove The index.html Template File

If you have an index.html file either remove it or update it to include the <!--[ PLUGIN_UI ]--> placeholder where the Plugma generated UI code will be injected.

<html>
	<head>
		<title><!--[ PLUGIN_NAME ]--></title>
	</head>
	<body>
		<div id="app"></div>
		<!--[ PLUGIN_UI ]-->
	</body>
</html>
6: Add TypeScript Definitions For Figma

If your project uses TypeScript, install the necessary type definitions for Figma

npm
yarn
pnpm
bun
npm install @figma/plugin-typings

And add the following to your tsconfig.json file.

{
	"compilerOptions": {
        // ...
		"typeRoots": [
            "./node_modules/@types"
            "node_modules/@figma",
        ]
	}
}
7: Make Sure Your Ui Framework Mounts To Correct Div

Each framework will have it's own file for mounting the UI to the DOM. Make sure the id of the element that this is mounted to is called app.

import { mount } from 'svelte'
import './styles.css'
import App from './App.svelte'

const app = mount(App, {
	target: document.getElementById('app')!,
})

export default app
8: Add A vite.config.js To Your Plugin

Plugma uses vite. If you need to make any changes to your bundling process you can define them here.

/// <reference path="./src/ui/vite-env.d.ts" />

import { defineConfig } from "vite";
import { svelte } from "@sveltejs/vite-plugin-svelte";

export default defineConfig((context) => {
	return {
		plugins: context == "ui" ? [svelte()] : [];
	}
});
9: Build And Import The Plugin In Figma

Run the build command to create a dist folder with it's own manifest.json file, and import it using the Figma desktop app.

npm
yarn
pnpm
bun
npm run build

Use Figma's Actions menu (Cmd + /) to search for "Import plugin from manifest..." and select the new manifest.

Additional Considerations

Since Figma plugins must be bundled into a single main file and a ui file, ensure all assets are either inlined or hosted externally and are included in the networkAccess field of your manifest.

Environment variables
Bundling with Vite

### Related pages

- /docs/getting-started
- /docs/plugin-manifest
- /docs/using-the-cli
- /docs/developer-tools
- /docs/browser-preview
- /docs/environment-variables
- /docs/migrating-an-existing-plugin
- /docs/bundling-with-vite
- /docs/integrations
- /docs/environment-variables
- /docs/bundling-with-vite

---

## Page 8: Bundling with Vite

**URL:** https://www.plugma.dev/docs/bundling-with-vite

### Content

Getting Started
Plugin Manifest
Using The CLI
Developer Tools
Browser Preview
Environment Variables
Migrating An Existing Plugin
Bundling With Vite
Integrations

On this page

Bundling With Vite
Basic Configuration
Environment-Specific
Customising The UI Template
Bundling With Vite

Plugma uses Vite to bundle both your plugin's main code and UI code. Bundling is the process of combining multiple files and dependencies into optimised, production-ready files. This guide explains how to configure the bundling process to suit your plugin's needs.

Basic Configuration

You can configure plugma to use different bundling options for your plugin's main code and UI code. The simplest way is to use the context option in your vite.config.js file.

import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode, context }) => (
    return {
        plugins: context == "ui" ? [react()] : []
    };
}));
Environment-Specific

You can set different bundling options based on the environment (development, production, testing) using the mode parameter:

import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode, context }) => (
    // ...
    return {
        minify: mode == 'testing' ? true : false
    }
}));
Customising The UI Template

By default, Plugma provides an HTML template for your UI. You can override this by creating an index.html file in your project root:

<html>
	<head>
		<title><!--[ PLUGIN_NAME ]--></title>
	</head>
	<body>
		<div id="app"></div>
		<!--[ PLUGIN_UI ]-->
	</body>
</html>

Important: Make sure to include the <!--[ PLUGIN_UI ]--> placeholder, this is where Plugma will inject your UI code.

Migrating an existing plugin
Integrations

### Related pages

- /docs/getting-started
- /docs/plugin-manifest
- /docs/using-the-cli
- /docs/developer-tools
- /docs/browser-preview
- /docs/environment-variables
- /docs/migrating-an-existing-plugin
- /docs/bundling-with-vite
- /docs/integrations
- /docs/migrating-an-existing-plugin
- /docs/integrations

---

## Page 9: Integrations

**URL:** https://www.plugma.dev/docs/integrations

### Content

Getting Started
Plugin Manifest
Using The CLI
Developer Tools
Browser Preview
Environment Variables
Migrating An Existing Plugin
Bundling With Vite
Integrations

On this page

Integrations
Usage
Supported Integrations
Integrations

Plugma makes it easy to add integrations with other libraries and frameworks. With a single command, Plugma will set up the entire integration for you - adding configuration files, providing example code and installing dependencies, to get you started.

Usage
npm
yarn
pnpm
bun
npm create plugma add

Running the command without specifying an integration will show you a list of available options to choose from.

Supported Integrations
prettier - Opinionated code formatter that supports multiple languages and ensures consistent code style
tailwindcss - Utility-first CSS framework for rapidly building custom designs
shadcn - Re-usable components built with Radix UI and Tailwind CSS
vitest - Unit testing framework with a focus on speed and simplicity
playwright - End-to-end testing framework for modern web apps
eslint - Static code analysis tool for identifying problematic patterns
Bundling with Vite

### Related pages

- /docs/getting-started
- /docs/plugin-manifest
- /docs/using-the-cli
- /docs/developer-tools
- /docs/browser-preview
- /docs/environment-variables
- /docs/migrating-an-existing-plugin
- /docs/bundling-with-vite
- /docs/integrations
- /docs/bundling-with-vite

---

