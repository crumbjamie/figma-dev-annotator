# Dev Annotator System Overview

## Architecture: From Rules to AI Annotations

```
┌─────────────────────────────────────────────────────────────────┐
│                     ANNOTATION SYSTEM                            │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  1. CONFIGURATION (Human-Editable)                              │
│     ┌────────────────────────────────────┐                     │
│     │  docs/annotation-rules.yaml        │                     │
│     │  • Edge case patterns              │                     │
│     │  • Pattern templates               │                     │
│     │  • Confidence thresholds           │                     │
│     │  • Accessibility rules             │                     │
│     └────────────────┬───────────────────┘                     │
│                      │                                          │
│                      ▼                                          │
│  2. PARSING & PROMPT BUILDING                                   │
│     ┌────────────────────────────────────┐                     │
│     │  annotation-prompt-builder.ts      │                     │
│     │  • Parse YAML rules                │                     │
│     │  • Build structured prompt         │                     │
│     │  • Cache system prompt             │                     │
│     └────────────────┬───────────────────┘                     │
│                      │                                          │
│                      ▼                                          │
│  3. DATA EXTRACTION                                             │
│     ┌────────────────────────────────────┐                     │
│     │  extractData.ts                    │                     │
│     │  • Layer hierarchy                 │                     │
│     │  • Visual properties               │                     │
│     │  • Layout configuration            │                     │
│     │  • Component metadata              │                     │
│     └────────────────┬───────────────────┘                     │
│                      │                                          │
│                      ▼                                          │
│  4. AI ANALYSIS                                                 │
│     ┌────────────────────────────────────┐                     │
│     │  OpenAI GPT-4o-mini                │                     │
│     │  • System prompt (from rules)      │                     │
│     │  • Layer data (from Figma)         │                     │
│     │  • Returns structured JSON         │                     │
│     └────────────────┬───────────────────┘                     │
│                      │                                          │
│                      ▼                                          │
│  5. ANNOTATION CREATION                                         │
│     ┌────────────────────────────────────┐                     │
│     │  annotations.ts                    │                     │
│     │  • Create Figma Annotations        │                     │
│     │  • Pin properties                  │                     │
│     │  • Apply categories               │                     │
│     └────────────────┬───────────────────┘                     │
│                      │                                          │
│                      ▼                                          │
│  6. RESULT                                                      │
│     ┌────────────────────────────────────┐                     │
│     │  Figma Dev Mode                    │                     │
│     │  • Visible annotations             │                     │
│     │  • Pinned properties               │                     │
│     │  • Categorized by type             │                     │
│     └────────────────────────────────────┘                     │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

## File Structure

```
figma-dev-annotator/
├── docs/
│   ├── annotation-rules.yaml           ⭐ MAIN CONFIG FILE
│   ├── annotation-figma-research-guide.md  📚 Research foundation
│   ├── README.md                       📖 Documentation index
│   ├── CHANGELOG.md                    📝 Track rule changes
│   └── SYSTEM-OVERVIEW.md             📋 This file
│
├── src/
│   ├── helpers/
│   │   ├── annotation-prompt-builder.ts   🔨 Parse rules → AI prompt
│   │   ├── annotation-rules-loader.ts     📥 Initialize rules
│   │   ├── extractData.ts                 🔍 Extract from Figma
│   │   ├── openai.ts                      🤖 AI API integration
│   │   └── annotations.ts                 ✏️  Create annotations
│   │
│   ├── components/                     🎨 UI components
│   ├── types.ts                        📦 TypeScript types
│   ├── main.ts                         ⚙️  Plugin backend
│   ├── App.tsx                         💻 Main UI
│   └── ui.tsx                          🖼️  UI entry point
│
├── manifest.json                       🔧 Plugin configuration
├── package.json                        📦 Dependencies
├── tsconfig.json                       ⚙️  TypeScript config
└── README.md                           📖 User documentation
```

## Key Files Explained

### 1. `docs/annotation-rules.yaml` ⭐
**THE SINGLE SOURCE OF TRUTH**

This YAML file defines ALL annotation behavior:
- What patterns to detect
- How to detect them
- What annotations to generate
- Confidence thresholds
- Priority levels
- Performance targets

**Edit this file to customize the AI's behavior.**

### 2. `annotation-prompt-builder.ts` 🔨
**Translates rules to AI instructions**

- Parses YAML structure
- Builds comprehensive system prompt
- Caches for performance
- Formats for GPT-4o-mini

**Rarely needs editing unless changing prompt structure.**

### 3. `extractData.ts` 🔍
**Reads Figma design data**

- Traverses layer hierarchy
- Extracts visual properties
- Captures layout configuration
- Identifies components and variants

**Edit to extract additional Figma properties.**

### 4. `openai.ts` 🤖
**Manages AI API calls**

- Uses prompt from prompt-builder
- Sends layer data to OpenAI
- Parses JSON response
- Returns structured annotations

**Edit for different AI models or API changes.**

### 5. `annotations.ts` ✏️
**Creates Figma annotations**

- Finds target layers by path
- Creates annotation objects
- Pins properties
- Applies categories

**Edit for different annotation formats or pinning logic.**

## How to Customize Annotations

### Option 1: Edit Rules File (Recommended)
**Best for:** Adding patterns, adjusting confidence, changing templates

```yaml
# In docs/annotation-rules.yaml
edge_cases:
  my_new_pattern:
    description: "What this pattern detects"
    confidence: 0.75
    patterns:
      specific_case:
        keywords: ["error", "failed"]
        detection: "Red text with warning icon"
        annotation_template: |
          Error state detected
          - TRIGGER: [when error occurs]
          - MESSAGE: [error text]
          - RECOVERY: [how to fix]
```

### Option 2: Modify Prompt Builder (Advanced)
**Best for:** Changing how rules are formatted into prompts

Edit `src/helpers/annotation-prompt-builder.ts` to change:
- Prompt structure
- Section ordering
- Emphasis on certain rules
- Output format instructions

### Option 3: Adjust Data Extraction (Technical)
**Best for:** Extracting additional Figma properties

Edit `src/helpers/extractData.ts` to capture:
- Additional node properties
- Plugin data
- Custom metadata
- Relationship patterns

## Workflow: Making Changes

### 1. Edit Rules
```bash
# Open the rules file
code docs/annotation-rules.yaml

# Edit patterns, confidence, templates
# Save changes
```

### 2. Test Locally
```bash
# Rebuild with new rules
npm run build

# Test in Figma
npm run dev
```

### 3. Measure Performance
- Track acceptance rate
- Monitor false positives
- Collect user feedback
- Check processing time

### 4. Iterate & Commit
```bash
# Update changelog
code docs/CHANGELOG.md

# Commit changes
git add docs/annotation-rules.yaml docs/CHANGELOG.md
git commit -m "feat: add loading state detection pattern"
```

### 5. Review Monthly
- Analyze metrics
- Adjust confidence thresholds
- Remove low-performing patterns
- Add high-value patterns

## Confidence System

### How It Works

```typescript
confidence = (structuralMatch × 0.4) +
             (namingMatch × 0.3) +
             (contextualFit × 0.2) +
             (historicalAcceptance × 0.1)
```

### Tiers

| Tier | Range | Action | Examples |
|------|-------|--------|----------|
| **High** | 0.80-1.00 | Auto-apply with edit option | Accessibility violations, placeholder detection |
| **Medium** | 0.50-0.79 | Suggest requiring approval | Pattern matches, conditional logic |
| **Low** | 0.30-0.49 | Show as optional only | Complex inference, context-dependent |
| **Very Low** | 0.00-0.29 | Hide but log | Uncertain guesses |

### Adjusting Thresholds

```yaml
# In annotation-rules.yaml
pattern_templates:
  my_pattern:
    confidence_threshold: 0.70  # Lower = more suggestions
    # ...
```

**Guidelines:**
- Start conservative (0.60-0.70)
- Monitor acceptance rates
- Increase if >80% accepted
- Decrease if <40% accepted

## Performance Targets

| Phase | Target | Type | Operations |
|-------|--------|------|------------|
| Fast heuristics | <100ms | Sync | Naming, hierarchy, contrast |
| Medium analysis | <500ms | Sync | Pattern matching, state detection |
| Heavy analysis | <5s | Async | Clustering, deep inference |
| Filtering | <50ms | Sync | Confidence scoring, deduplication |

## Success Metrics

### Quality
- ✅ Accessibility accuracy: >95%
- 🎯 Pattern detection: 75-85%
- 🤔 Edge case inference: 50-70%
- 😊 User satisfaction: >80%
- 👍 Acceptance rate: >60% (high confidence)

### Performance
- 💾 Memory usage: <50MB
- 📦 Package size: <10MB
- ⚡ API calls/sec: <100

## Common Tasks

### Add New Pattern
1. Define in `annotation-rules.yaml` under appropriate category
2. Include detection heuristic
3. Provide annotation template
4. Set confidence threshold
5. Test on 10+ designs
6. Commit with changelog update

### Adjust Confidence
1. Review acceptance rates
2. Update threshold in YAML
3. Document rationale in changelog
4. Monitor for 1 week
5. Iterate if needed

### Add Accessibility Check
1. Add to `accessibility` section in YAML
2. Set confidence to 0.95+ (high confidence)
3. Include WCAG reference
4. Provide fix instructions
5. Test thoroughly

### Add Pattern Template
1. Define under `pattern_templates`
2. List required/optional elements
3. Write detection heuristic
4. List auto-annotations
5. Set confidence threshold
6. Add examples

## Best Practices

### DO ✅
- Start with conservative confidence
- Test on diverse designs
- Document rationale
- Track metrics
- Iterate monthly
- Use version control
- Include examples

### DON'T ❌
- Set confidence too high initially
- Skip testing phase
- Ignore user feedback
- Forget to update changelog
- Hardcode values in code
- Make breaking changes without notice

## Future Enhancements

### Near-term (Next 2-3 months)
- [ ] A/B test different prompts
- [ ] Add user feedback loop
- [ ] Track acceptance metrics
- [ ] Auto-adjust confidence
- [ ] Team-specific rule forks

### Mid-term (3-6 months)
- [ ] Machine learning for confidence
- [ ] Pattern discovery from usage
- [ ] Multi-file analysis
- [ ] Design system detection
- [ ] Context-aware filtering

### Long-term (6-12 months)
- [ ] Real-time collaboration
- [ ] Annotation suggestions in designs
- [ ] Cross-team rule sharing
- [ ] Analytics dashboard
- [ ] Auto-learning system

## Support & Questions

**Need help?**
- Check `docs/README.md` for detailed documentation
- Review `annotation-figma-research-guide.md` for theory
- Examine `annotation-rules.yaml` for examples
- Open an issue on GitHub

**Want to contribute?**
- Fork the repository
- Add patterns to YAML
- Submit pull request with:
  - Pattern definition
  - Test results
  - Changelog entry
  - Examples

---

**Last Updated:** 2025-10-27
**Version:** 1.0.0
**Next Review:** 2025-11-27
