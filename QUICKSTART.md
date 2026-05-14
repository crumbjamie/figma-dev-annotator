# Quick Start Guide

## Getting Started in 5 Minutes

### 1. Install Dependencies
```bash
npm install
```

### 2. Add Your OpenAI API Key
Your key is already in `.env.local` - ready to go! ✅

### 3. Build the Plugin
```bash
npm run build
```

### 4. Import to Figma
1. Open Figma desktop app
2. Go to **Plugins → Development → Import plugin from manifest**
3. Select `dist/manifest.json` from this project
4. Done! 🎉

### 5. Use the Plugin
1. Open any Figma file
2. Select a frame or component
3. Run **Plugins → Dev Annotator**
4. Paste your API key (from `.env.local`)
5. Click **"Generate Annotations"**
6. View annotations in **Dev Mode**

## What Just Happened?

The plugin:
1. ✅ Extracted layer data (names, hierarchy, properties, layout)
2. 🤖 Sent to OpenAI GPT-4o-mini with comprehensive annotation rules
3. 📝 Generated developer annotations following best practices
4. ✏️  Created Figma annotations visible in Dev Mode

## Customizing Annotations

**Want different annotations?**

Edit `docs/annotation-rules.yaml`:

```yaml
edge_cases:
  your_new_pattern:
    description: "What to detect"
    confidence: 0.75
    patterns:
      specific_case:
        keywords: ["loading", "spinner"]
        annotation_template: |
          Loading state
          - DURATION: Minimum 300ms
          - TYPE: Spinner or skeleton
```

Then rebuild:
```bash
npm run build
```

## File Structure (What You Need to Know)

```
📂 docs/
   📄 annotation-rules.yaml     ⭐ Edit this to customize AI behavior
   📄 README.md                 📖 Detailed documentation
   📄 SYSTEM-OVERVIEW.md        🗺️  Architecture overview

📂 src/
   📄 main.ts                   🔌 Plugin backend (Figma API)
   📄 App.tsx                   💻 UI with API key input
   📂 helpers/
      📄 openai.ts              🤖 AI integration
      📄 extractData.ts         🔍 Read Figma data
      📄 annotations.ts         ✏️  Create annotations
```

## Common Commands

```bash
# Development with hot reload
npm run dev

# Build for production
npm run build

# Type checking
npm run typecheck

# Browser preview (no Figma needed)
npm run preview
```

## Next Steps

### 1. Read the Annotation Guide
The plugin uses comprehensive annotation rules from:
- `docs/annotation-figma-research-guide.md` (research foundation)
- `docs/annotation-rules.yaml` (editable rules)

### 2. Customize Rules
Add your own patterns, adjust confidence thresholds, modify templates.

### 3. Track Performance
Use `docs/CHANGELOG.md` to track rule changes and effectiveness.

### 4. Iterate Monthly
Review metrics, adjust rules, improve accuracy.

## How It Works

```
1. You select a frame/component in Figma
          ↓
2. Plugin extracts all layer data
          ↓
3. Sends to OpenAI with annotation rules
          ↓
4. AI generates structured annotations
          ↓
5. Plugin creates Figma annotations
          ↓
6. Visible in Dev Mode! 🎉
```

## The Annotation Rules System

**Human-editable YAML file controls everything:**

```yaml
# Example: Form pattern detection
pattern_templates:
  form:
    confidence_threshold: 0.7
    detection_heuristic: "2+ inputs + submit button"
    auto_annotations:
      - "Validation timing (on-blur vs on-submit)"
      - "Required field identification"
      - "Error message placement"
```

**Benefits:**
- ✅ No code changes needed
- ✅ Version controlled
- ✅ Team-customizable
- ✅ Easy to iterate

## Confidence System

| Level | Range | What Happens | Example |
|-------|-------|--------------|---------|
| High | 80-100% | Auto-applied | Accessibility violations |
| Medium | 50-79% | Suggested | Pattern matches |
| Low | 30-49% | Optional | Complex inference |

**Adjust in `annotation-rules.yaml`**

## Tips for Success

### Start Simple
1. Test with basic frames first
2. Review generated annotations
3. Accept/reject to see patterns
4. Refine rules based on results

### Iterate Based on Feedback
1. Track which annotations are helpful
2. Adjust confidence thresholds
3. Add new patterns gradually
4. Remove low-value patterns

### Monitor Costs
- GPT-4o-mini is cost-effective (~$0.00015/annotation)
- Average frame: 5-15 annotations
- Average cost per frame: ~$0.002
- 1000 frames: ~$2

## Troubleshooting

### Plugin Not Appearing
- Using Figma desktop app? (not browser)
- Imported from `dist/manifest.json`?
- Try removing and re-importing

### No Annotations Generated
- In Dev Mode?
- Selected a Frame/Component/Instance?
- Valid OpenAI API key?
- Check browser console for errors

### Annotations Not Helpful
- Edit `docs/annotation-rules.yaml`
- Adjust confidence thresholds
- Add specific patterns for your design system
- Review `annotation-figma-research-guide.md`

### Build Errors
```bash
# Clear and reinstall
rm -rf dist node_modules package-lock.json
npm install
npm run build
```

## Advanced Usage

### Loading Rules from File
```typescript
// In src/helpers/annotation-rules-loader.ts
const yamlContent = await fetch('/docs/annotation-rules.yaml')
  .then(r => r.text())
await loadRulesFromString(yamlContent)
```

### Custom Prompt Sections
Edit `src/helpers/annotation-prompt-builder.ts` to modify how rules are formatted into AI prompts.

### Adding Detection Logic
Edit `src/helpers/extractData.ts` to capture additional Figma properties.

## Resources

- **Main README:** `/README.md` - Plugin overview
- **Rules Docs:** `/docs/README.md` - Rule system documentation
- **Research Guide:** `/docs/annotation-figma-research-guide.md` - Theory
- **System Overview:** `/docs/SYSTEM-OVERVIEW.md` - Architecture
- **Changelog:** `/docs/CHANGELOG.md` - Track changes

## Getting Help

**Questions? Issues?**
1. Check documentation in `/docs/`
2. Review examples in `annotation-rules.yaml`
3. Open an issue on GitHub
4. Contact Crumb Digital

## What Makes This Different?

**Traditional annotation tools:**
- ❌ Manual annotation only
- ❌ Duplicate Dev Mode specs
- ❌ No edge case detection
- ❌ Static, not customizable

**Dev Annotator:**
- ✅ AI-powered automation
- ✅ Focuses on behavior & logic
- ✅ Detects missing states & edge cases
- ✅ Fully customizable via YAML
- ✅ Version-controlled rules
- ✅ Team-shareable patterns

## Ready to Annotate?

```bash
# Build it
npm run build

# Run it
npm run dev
```

Then select a frame in Figma and watch the magic happen! ✨

---

**Built with ❤️ by Crumb Digital**
**Powered by OpenAI GPT-4o-mini**
**Based on comprehensive annotation research**
