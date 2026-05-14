/**
 * Load annotation rules at initialization
 * Loads YAML content bundled at build time
 */

import { loadAnnotationRules } from './annotation-prompt-builder'
import { ANNOTATION_RULES_YAML } from './annotation-rules-content'

/**
 * Initialize annotation rules
 * Call this when the plugin loads
 */
export async function initializeAnnotationRules(): Promise<void> {
  try {
    await loadAnnotationRules(ANNOTATION_RULES_YAML)
    console.log('✓ Annotation rules loaded successfully')
  } catch (error) {
    console.error('Failed to load annotation rules, using fallback:', error)
  }
}

/**
 * Manually load rules from YAML string
 * Useful for testing or when rules are provided dynamically
 */
export async function loadRulesFromString(yamlContent: string): Promise<void> {
  await loadAnnotationRules(yamlContent)
}
