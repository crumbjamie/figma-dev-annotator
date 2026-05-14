/**
 * Create Figma Annotations from annotation data
 */

import type { AnnotationData } from '../types'

/**
 * Create annotation categories if they don't exist
 * Note: Skipping category creation for now to simplify initial implementation
 */
export async function ensureAnnotationCategories(): Promise<Map<string, string>> {
  const categoryMap = new Map<string, string>()

  // TODO: Implement category creation once we have the proper AnnotationCategoryColor format
  // For now, just return an empty map and annotations will be created without categories

  return categoryMap
}

/**
 * Find a node by its path (e.g., "Frame/Button/Text")
 */
function findNodeByPath(root: SceneNode, path: string): SceneNode | null {
  const parts = path.split('/').filter(Boolean)
  let current: SceneNode | null = root

  for (const part of parts) {
    if (!current || !('children' in current)) return null

    const child: SceneNode | undefined = current.children.find((c: SceneNode) => c.name === part)
    if (!child) return null

    current = child
  }

  return current
}

/**
 * Create annotations on a node
 */
export async function createAnnotations(
  rootNode: SceneNode,
  annotations: AnnotationData[]
): Promise<number> {
  const categoryMap = await ensureAnnotationCategories()
  let createdCount = 0

  for (const ann of annotations) {
    try {
      // Find the target node
      const targetNode = ann.layerPath === rootNode.name || ann.layerPath === ''
        ? rootNode
        : findNodeByPath(rootNode, ann.layerPath)

      if (!targetNode) {
        console.warn(`Could not find node at path: ${ann.layerPath}`)
        continue
      }

      // Check if node supports annotations
      if (!('annotations' in targetNode)) {
        console.warn(`Node ${targetNode.name} does not support annotations`)
        continue
      }

      // Prepare annotation properties
      const properties: AnnotationProperty[] = []

      if (ann.pinnedProperties) {
        for (const prop of ann.pinnedProperties) {
          // Map property names to Figma annotation properties
          if (prop === 'fill' || prop === 'fills') {
            properties.push({ type: 'fills' })
          } else if (prop === 'stroke' || prop === 'strokes') {
            properties.push({ type: 'strokes' })
          } else if (prop === 'width') {
            properties.push({ type: 'width' })
          } else if (prop === 'height') {
            properties.push({ type: 'height' })
          } else if (prop === 'cornerRadius') {
            properties.push({ type: 'cornerRadius' })
          }
        }
      }

      // Create the annotation
      const categoryId = ann.category ? categoryMap.get(ann.category) : undefined

      targetNode.annotations = [{
        label: ann.markdown || ann.label,
        properties,
        categoryId,
      }]

      createdCount++
    } catch (error) {
      console.error(`Failed to create annotation for ${ann.layerPath}:`, error)
    }
  }

  return createdCount
}
