# Dev Annotator

Automatically generate developer annotations for Figma frames and components using AI.

## Features

- **AI-powered annotations:** Uses OpenAI's GPT-4o-mini to intelligently analyze your designs and generate meaningful developer annotations
- **Comprehensive analysis:** Extracts and analyzes:
  - Layer names and hierarchy
  - Visual properties (colours, sizes, spacing)
  - Text content
  - Component variants and properties
  - Auto-layout configuration
- **Figma Annotations API:** Creates proper Figma annotations visible in Dev Mode
- **Customizable prompts:** Integrates annotation best practices into the AI system prompt
- **Crumb Digital branding:** Professional footer with light/dark mode support

## Setup

### Prerequisites

- Node.js >= 22
- Figma desktop app
- OpenAI API key ([Get one here](https://platform.openai.com/api-keys))

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/your-org/figma-dev-annotator.git
   cd figma-dev-annotator
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create environment file:**
   ```bash
   cp .env.example .env
   ```

4. **Add your OpenAI API key:**

   Edit `.env` and add your key:
   ```
   OPENAI_API_KEY=sk-proj-...
   ```

   Or enter it directly in the plugin UI when running.

## Development

### Run in development mode

```bash
npm run dev
```

This starts the plugin with hot reload. To use in Figma:

1. Open Figma desktop app
2. Go to Plugins → Development → Import plugin from manifest
3. Select `dist/manifest.json` from this project
4. The plugin will auto-reload when you make changes

### Build for production

```bash
npm run build
```

### Type checking

```bash
npm run typecheck
```

### Preview in browser

```bash
npm run preview
```

Opens a browser preview for UI development without Figma.

## Usage

1. **Open the plugin** in Figma (Plugins → Dev Annotator)

2. **Enter your OpenAI API key** in the plugin UI (stored locally, never sent to our servers)

3. **Select a frame, component, or instance** in Figma

4. **Click "Generate Annotations"**

5. **View the annotations** in Figma Dev Mode

The plugin will:
- Analyze the selected design and all its children
- Send the layer data to OpenAI with annotation best practices
- Create Figma annotations on relevant layers
- Show success message with annotation count

## Customizing Annotation Guidelines

Edit `ANNOTATION_GUIDE.md` to define your annotation best practices. These guidelines are integrated into the AI system prompt.

Then update `src/helpers/openai.ts` to include your guide in the `ANNOTATION_GUIDE` constant.

## Project Structure

```
src/
├── main.ts                      # Plugin backend (Figma API)
├── ui.tsx                       # React entry point
├── App.tsx                      # Main UI component
├── types.ts                     # TypeScript type definitions
├── styles.css                   # Figma default UI styling
├── helpers/
│   ├── extractData.ts          # Extract layer properties from Figma
│   ├── openai.ts               # OpenAI API integration
│   └── annotations.ts          # Create Figma Annotations
└── components/
    ├── SelectionInfo.tsx       # Display selected element
    ├── GenerateButton.tsx      # Trigger annotation generation
    └── StatusDisplay.tsx       # Show readiness checks
```

## Tech Stack

- **Plugma:** Fast Figma plugin development with hot reload
- **React 19:** UI framework
- **TypeScript:** Type-safe development
- **OpenAI API:** GPT-4o-mini for cost-effective AI annotations
- **Vite:** Fast build tooling

## Figma Annotations API

This plugin uses the official [Figma Annotations API](https://www.figma.com/plugin-docs/api/Annotation/) to create annotations that:

- Appear in Dev Mode
- Can be pinned to specific properties (fills, width, etc.)
- Support markdown formatting
- Can be organized with categories (coming soon)

## Cost Considerations

- **OpenAI API:** GPT-4o-mini is cost-effective (~$0.00015 per annotation)
- **No subscription required:** Pay only for what you use
- **Local API key storage:** Your key never leaves your device

## Troubleshooting

### Plugin not appearing in Figma
- Ensure you're using Figma desktop app (not browser)
- Check that `dist/manifest.json` was imported correctly
- Try removing and re-importing the plugin

### Annotations not appearing
- Ensure you're in Dev Mode
- Check that the selected element is a Frame, Component, or Instance
- Verify your OpenAI API key is valid

### TypeScript errors
```bash
npm run typecheck
```

### Build errors
- Clear the dist folder: `rm -rf dist/`
- Reinstall dependencies: `rm -rf node_modules package-lock.json && npm install`
- Try building again: `npm run build`

## Contributing

Contributions are welcome! Please:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run type checking and build
5. Submit a pull request

## License

MIT

## Credits

Built with ❤️ by [Crumb Digital](https://crumb.com.au/)

Powered by:
- [Plugma](https://plugma.dev/) by [@leadream](https://github.com/leadream)
- [OpenAI](https://openai.com/) GPT-4o-mini
- [Figma Plugin API](https://www.figma.com/plugin-docs/)

## Support

For issues, questions, or feature requests, please [open an issue](https://github.com/your-org/figma-dev-annotator/issues).

---

**Ready to annotate?** Select a frame and let AI do the work! 🚀
