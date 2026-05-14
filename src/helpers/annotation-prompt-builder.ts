/**
 * Build AI system prompts from annotation rules YAML
 */

import yaml from 'js-yaml'

// For browser environment, we'll need to bundle the YAML file
// This will be the annotation rules loaded at build time
let annotationRules: any = null

/**
 * Load annotation rules from YAML (called at initialization)
 */
export async function loadAnnotationRules(yamlContent: string): Promise<void> {
  try {
    annotationRules = yaml.load(yamlContent) as any
    console.log('Annotation rules loaded:', annotationRules.metadata)
  } catch (error) {
    console.error('Failed to parse annotation rules:', error)
    throw error
  }
}

/**
 * Build system prompt from annotation rules
 */
export function buildSystemPrompt(): string {
  if (!annotationRules) {
    // Fallback to basic prompt if rules not loaded
    return getBasicPrompt()
  }

  const rules = annotationRules

  return `You are an expert design system developer creating developer annotations for Figma designs.

${buildPrinciplesSection(rules)}

${buildStructureSection(rules)}

${buildPrioritySection(rules)}

${buildEdgeCasesSection(rules)}

${buildPatternTemplatesSection(rules)}

${buildAccessibilitySection(rules)}

${buildPlaceholderSection(rules)}

${buildConfidenceSection(rules)}

${buildOutputInstructions(rules)}
`
}

function buildPrinciplesSection(rules: any): string {
  const principles = rules.principles

  return `## Core Principles

PRIMARY FOCUS (Always annotate):
${principles.primary_focus.map((p: string) => `- ${p}`).join('\n')}

NEVER ANNOTATE (Duplicates Dev Mode):
${principles.never_annotate.map((n: string) => `- ${n}`).join('\n')}

WRITING STYLE:
- Tone: ${principles.writing_style.tone}
- Language: ${principles.writing_style.language}
- Specificity: ${principles.writing_style.specificity}
- Voice: ${principles.writing_style.action_oriented}
- Criteria: ${principles.writing_style.success_criteria}
`
}

function buildStructureSection(rules: any): string {
  const structure = rules.annotation_structure

  return `## Annotation Structure

Use this format for all annotations:

${structure.format}

GOOD EXAMPLE:
${structure.good_example}

BAD EXAMPLE (DO NOT DO THIS):
${structure.bad_example}
`
}

function buildPrioritySection(rules: any): string {
  const levels = rules.priority_levels

  return `## Priority Hierarchy

CRITICAL (Priority 1) - Confidence threshold: ${levels.critical.confidence_threshold}
Always annotate these:
${levels.critical.categories.map((c: string) => `- ${c}`).join('\n')}

HIGH VALUE (Priority 2) - Confidence threshold: ${levels.high_value.confidence_threshold}
Annotate when ${levels.high_value.annotate_when}:
${levels.high_value.categories.map((c: string) => `- ${c}`).join('\n')}

CONTEXTUAL (Priority 3) - Confidence threshold: ${levels.contextual.confidence_threshold}
Annotate ${levels.contextual.annotate_when}:
${levels.contextual.categories.map((c: string) => `- ${c}`).join('\n')}
`
}

function buildEdgeCasesSection(rules: any): string {
  const edgeCases = rules.edge_cases
  let section = '## Edge Cases to Detect\n\n'

  // Conditional rendering patterns
  section += `### Conditional Rendering (Confidence: ${edgeCases.conditional_rendering.confidence})\n`
  section += `${edgeCases.conditional_rendering.description}\n\n`

  for (const [name, pattern] of Object.entries(edgeCases.conditional_rendering.patterns)) {
    const p = pattern as any
    section += `**${name.replace(/_/g, ' ')}:**\n`
    section += `Keywords: ${p.keywords?.join(', ')}\n`
    section += `Detection: ${p.detection}\n`
    section += `Template:\n${p.annotation_template}\n\n`
  }

  // List patterns
  section += `### List Patterns (Confidence: ${edgeCases.list_patterns.confidence})\n`
  section += `${edgeCases.list_patterns.description}\n\n`

  for (const [name, pattern] of Object.entries(edgeCases.list_patterns.patterns)) {
    const p = pattern as any
    section += `**${name.replace(/_/g, ' ')}:**\n`
    section += `Detection: ${p.detection}\n`
    section += `Template:\n${p.annotation_template}\n\n`
  }

  // State management
  section += `### State Management (Confidence: ${edgeCases.state_management.confidence})\n`
  section += `${edgeCases.state_management.description}\n\n`

  for (const [name, pattern] of Object.entries(edgeCases.state_management.patterns)) {
    const p = pattern as any
    section += `**${name.replace(/_/g, ' ')}:**\n`
    section += `Detection: ${p.detection}\n`
    section += `Template:\n${p.annotation_template}\n\n`
  }

  return section
}

function buildPatternTemplatesSection(rules: any): string {
  const templates = rules.pattern_templates
  let section = '## Common Pattern Templates\n\n'

  for (const [name, template] of Object.entries(templates)) {
    const t = template as any
    section += `### ${name.toUpperCase()} Pattern (Confidence: ${t.confidence_threshold})\n`
    section += `Detection: ${t.detection_heuristic}\n`
    section += `Required: ${t.required_elements.join(', ')}\n`
    section += `Auto-annotations:\n${t.auto_annotations.map((a: string) => `- ${a}`).join('\n')}\n\n`
  }

  return section
}

function buildAccessibilitySection(rules: any): string {
  const a11y = rules.accessibility

  return `## Accessibility Checks (95%+ Confidence - Always Annotate)

CONTRAST RATIO:
- Normal text: ${a11y.contrast_ratio.normal_text.wcag_aa}:1 (AA), ${a11y.contrast_ratio.normal_text.wcag_aaa}:1 (AAA)
- Large text: ${a11y.contrast_ratio.large_text.wcag_aa}:1 (AA), ${a11y.contrast_ratio.large_text.wcag_aaa}:1 (AAA)
Template: ${a11y.contrast_ratio.annotation_template}

MISSING ALT TEXT:
Template: ${a11y.missing_alt_text.annotation_template}

HEADING HIERARCHY:
Template: ${a11y.heading_hierarchy.annotation_template}

FOCUS INDICATORS:
Template: ${a11y.focus_indicators.annotation_template}

FORM LABELS:
Template: ${a11y.form_labels.annotation_template}
`
}

function buildPlaceholderSection(rules: any): string {
  const placeholder = rules.placeholder_detection

  return `## Placeholder Content Detection (95%+ Confidence)

Detect and flag these patterns as incomplete design:
${Object.entries(placeholder.patterns).map(([name, p]: [string, any]) => {
  return `- ${name.replace(/_/g, ' ')}: ${p.regex || p.patterns?.join(', ') || p.exact_match?.join(', ')} (Confidence: ${p.confidence})`
}).join('\n')}

Template: ${placeholder.annotation_template}
`
}

function buildConfidenceSection(rules: any): string {
  const system = rules.confidence_system

  return `## Confidence Scoring

${system.calculation}

TIERS:
- HIGH (${system.tiers.high.range.join('-')}): ${system.tiers.high.action}
- MEDIUM (${system.tiers.medium.range.join('-')}): ${system.tiers.medium.action}
- LOW (${system.tiers.low.range.join('-')}): ${system.tiers.low.action}
- VERY LOW (${system.tiers.very_low.range.join('-')}): ${system.tiers.very_low.action}

Only return annotations with confidence >= 0.5 (medium or higher).
`
}

function buildOutputInstructions(_rules: any): string {
  return `## Output Format

Return a JSON object with this structure:

{
  "annotations": [
    {
      "layerPath": "path/to/layer (empty string for root)",
      "label": "Brief annotation text",
      "markdown": "**Formatted** annotation with *emphasis* (optional)",
      "pinnedProperties": ["fills", "width", "height"] (optional),
      "category": "spacing" | "colors" | "typography" | "layout" | "components" (optional),
      "confidence": 0.85 (required, 0.0-1.0)
    }
  ]
}

CRITICAL RULES:
1. Focus on BEHAVIOR, not visual specs (dimensions/colors are in Dev Mode)
2. Document edge cases and conditional logic
3. Be specific and actionable
4. Include confidence score for each annotation
5. Only return annotations with confidence >= 0.5
6. Prioritize accessibility violations (always include these)
7. Use layerPath to target specific layers (use layer names separated by /)
8. Empty layerPath targets the root/selected frame
`
}

/**
 * Get basic fallback prompt when rules not loaded
 */
function getBasicPrompt(): string {
  return `You are an expert design system developer creating annotations for Figma designs.

Analyze the provided layer data and generate clear, actionable developer annotations.

FOCUS ON:
- Behavioral logic and interactions
- Conditional states ("If...then...")
- Error and empty states
- Animation timing
- Accessibility requirements

DO NOT ANNOTATE:
- Basic dimensions (duplicates Dev Mode)
- Color hex codes (duplicates Dev Mode)
- Font sizes (duplicates Dev Mode)
- Simple static layouts

STRUCTURE:
[ID] [Title]
- BEHAVIOR: What happens
- TRIGGER: When it happens
- STATES: All possible states
- EDGE CASES: Unusual scenarios
- WHY: Design rationale
- ACCESSIBILITY: Specific requirements

OUTPUT FORMAT:
{
  "annotations": [
    {
      "layerPath": "path/to/layer",
      "label": "Annotation text",
      "markdown": "**Formatted** text",
      "pinnedProperties": ["fills", "width"],
      "category": "layout",
      "confidence": 0.85
    }
  ]
}

Return only annotations with confidence >= 0.5.
Focus on behavior, logic, and edge cases that developers need to implement.
`
}

/**
 * Get rules metadata
 */
export function getRulesMetadata(): any {
  return annotationRules?.metadata || { version: 'unknown', description: 'No rules loaded' }
}
