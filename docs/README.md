# Annotation Rules Documentation

This directory contains the AI annotation rules, models, and guidelines used by the Dev Annotator plugin.

## Files

### `annotation-rules.yaml`
**The primary configuration file for AI annotation behavior.**

This structured YAML file defines:
- Annotation principles and priorities
- Edge case detection patterns
- Pattern templates for common UI components
- Accessibility checks
- Confidence scoring system
- Context detection rules
- Performance targets

**How to use:**
1. Edit this file to customize annotation behavior
2. Add new patterns under `edge_cases` or `pattern_templates`
3. Adjust confidence thresholds to tune suggestion sensitivity
4. Update success metrics based on team feedback

**Version control:** Commit changes to track annotation rule evolution over time.

### `annotation-figma-research-guide.md`
**The comprehensive research document that informed the rules.**

This detailed guide covers:
- Figma Developer Annotations API technical foundation
- Edge case taxonomy and detection strategies
- Best practices for effective annotations
- Implementation architecture recommendations
- Performance targets and optimization strategies

**How to use:**
- Reference when designing new detection algorithms
- Share with team members learning about the system
- Use as basis for expanding `annotation-rules.yaml`

## Architecture: How Rules Flow to AI

```
annotation-rules.yaml
         ↓
    (Parsed by)
         ↓
src/helpers/annotation-prompt-builder.ts (to be created)
         ↓
    (Generates)
         ↓
  AI System Prompt
         ↓
    (Sent to)
         ↓
   OpenAI API
         ↓
    (Returns)
         ↓
  Annotations
```

## Making Changes to Annotation Behavior

### Adding a New Edge Case Pattern

1. **Edit `annotation-rules.yaml`** under `edge_cases`:

```yaml
edge_cases:
  your_new_category:
    description: "Description of what you're detecting"
    confidence: 0.75  # Adjust based on accuracy
    patterns:
      specific_pattern:
        keywords: ["keyword1", "keyword2"]
        detection: "How to detect this pattern"
        annotation_template: |
          Pattern name
          - BEHAVIOR: What happens
          - TRIGGER: When it happens
          - RECOMMENDATION: What to implement
```

2. **Update the AI prompt builder** (when created) to include your new pattern

3. **Test** with sample designs to verify accuracy

4. **Adjust confidence** based on false positive/negative rate

### Adding a New Pattern Template

1. **Edit `annotation-rules.yaml`** under `pattern_templates`:

```yaml
pattern_templates:
  your_new_pattern:
    confidence_threshold: 0.70
    required_elements:
      - "Element 1"
      - "Element 2"
    optional_elements:
      - "Optional element"
    detection_heuristic: "Description of how to detect"
    auto_annotations:
      - "Annotation 1 to generate"
      - "Annotation 2 to generate"
```

2. **Add detection logic** in `src/helpers/extractData.ts` if needed

3. **Test pattern matching** accuracy

### Adjusting Confidence Thresholds

**Current tiers:**
- High (0.80-1.00): Auto-apply
- Medium (0.50-0.79): Suggest with approval
- Low (0.30-0.49): Optional only
- Very low (<0.30): Hidden

**To adjust:**
1. Track acceptance rates for each annotation type
2. Update thresholds in `confidence_system.tiers`
3. Monitor impact on user satisfaction

### Enabling/Disabling Patterns

**To temporarily disable a pattern:**
```yaml
my_pattern:
  enabled: false  # Add this line
  confidence: 0.75
  # ... rest of pattern
```

**To reduce pattern frequency:**
```yaml
my_pattern:
  confidence: 0.45  # Lower below medium threshold (0.50)
  # ... rest of pattern
```

## Best Practices for Rule Updates

### 1. Version Control Everything
```bash
git add docs/annotation-rules.yaml
git commit -m "feat: add loading state detection pattern"
```

### 2. Document Why You Made Changes
Add comments in YAML:
```yaml
# Updated 2025-11-01: Increased confidence based on 85% acceptance rate
my_pattern:
  confidence: 0.80  # Previously 0.70
```

### 3. Test Before Deploying
- Test new patterns on 10+ diverse designs
- Calculate actual confidence scores
- Verify annotation quality with team

### 4. Track Metrics
Keep a changelog of:
- Pattern acceptance rates
- False positive/negative counts
- User feedback
- Confidence adjustments

### 5. Iterate Monthly
- Review usage analytics
- Adjust based on real data
- Remove low-performing patterns
- Add high-value patterns

## Integration with AI System

### Current Integration
The `annotation-rules.yaml` file needs to be parsed and converted into a system prompt for the OpenAI API.

**Next step:** Create `src/helpers/annotation-prompt-builder.ts` to:
1. Parse YAML file
2. Build structured system prompt
3. Include relevant rules based on detected patterns
4. Pass to OpenAI API

### Recommended Prompt Structure

```typescript
const systemPrompt = `
You are an expert design system developer creating annotations for Figma.

PRINCIPLES:
${parsedRules.principles}

PRIORITY HIERARCHY:
${parsedRules.priority_levels}

EDGE CASE PATTERNS TO DETECT:
${parsedRules.edge_cases}

PATTERN TEMPLATES:
${parsedRules.pattern_templates}

OUTPUT FORMAT:
${parsedRules.annotation_structure.format}

CONFIDENCE SCORING:
${parsedRules.confidence_system}
`
```

## Future Enhancements

### 1. Machine Learning Integration
Train models on accepted/rejected annotations to improve confidence scoring.

### 2. Team-Specific Customization
Allow teams to fork and customize rules for their design system.

### 3. A/B Testing Framework
Test different rule variations and measure effectiveness.

### 4. Analytics Dashboard
Visualize pattern performance and suggestion acceptance rates.

### 5. Auto-Learning
Automatically adjust confidence based on user feedback.

## Contributing

When adding new patterns:
1. Start with conservative confidence scores (0.60-0.70)
2. Test on 20+ diverse designs
3. Document detection heuristics clearly
4. Include annotation templates
5. Add examples of good/bad matches

## Questions?

For questions about:
- **Rule format:** See examples in `annotation-rules.yaml`
- **Detection strategies:** Read `annotation-figma-research-guide.md`
- **Implementation:** Check `src/helpers/` directory
- **Performance:** Reference performance targets in rules file

---

**Last updated:** 2025-10-27
**Version:** 1.0.0
**Maintainer:** Crumb Digital
