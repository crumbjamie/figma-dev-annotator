/**
 * Extract comprehensive layer data from Figma nodes
 */

import type { LayerData } from '../types'

/**
 * Extract data from a selected node (frame/component)
 */
export function extractLayerData(node: SceneNode): LayerData {
  const baseData: LayerData = {
    id: node.id,
    name: node.name,
    type: node.type,
  }

  // Extract dimensions
  if ('width' in node && 'height' in node) {
    baseData.dimensions = {
      width: node.width,
      height: node.height,
    }
  }

  // Extract layout properties (auto-layout)
  if ('layoutMode' in node && node.layoutMode !== 'NONE') {
    const layoutMode = node.layoutMode as 'HORIZONTAL' | 'VERTICAL' | 'NONE'
    if (layoutMode !== 'NONE') {
      baseData.layout = {
        layoutMode,
        primaryAxisAlignItems: node.primaryAxisAlignItems,
        counterAxisAlignItems: node.counterAxisAlignItems,
        primaryAxisSizingMode: node.primaryAxisSizingMode,
        counterAxisSizingMode: node.counterAxisSizingMode,
        gap: node.itemSpacing,
      }

      // Extract padding
      if ('paddingTop' in node) {
        baseData.layout.padding = {
          top: node.paddingTop,
          right: node.paddingRight,
          bottom: node.paddingBottom,
          left: node.paddingLeft,
        }
      }
    }
  }

  // Extract visual styles
  if ('fills' in node || 'strokes' in node || 'effects' in node) {
    baseData.styles = {}

    if ('fills' in node && Array.isArray(node.fills)) {
      baseData.styles.fills = node.fills.map((fill) => {
        if (fill.type === 'SOLID') {
          return {
            type: fill.type,
            color: fill.color,
            opacity: fill.opacity,
          }
        }
        return { type: fill.type }
      })
    }

    if ('strokes' in node && Array.isArray(node.strokes)) {
      baseData.styles.strokes = node.strokes.map((stroke) => {
        if (stroke.type === 'SOLID') {
          return {
            type: stroke.type,
            color: stroke.color,
            opacity: stroke.opacity,
          }
        }
        return { type: stroke.type }
      })
    }

    if ('effects' in node && Array.isArray(node.effects)) {
      baseData.styles.effects = node.effects.map((effect) => ({
        type: effect.type,
        radius: 'radius' in effect ? effect.radius : undefined,
        color: 'color' in effect ? effect.color : undefined,
      }))
    }

    if ('cornerRadius' in node && typeof node.cornerRadius === 'number') {
      baseData.styles.cornerRadius = node.cornerRadius
    }
  }

  // Extract text content
  if (node.type === 'TEXT') {
    baseData.textContent = node.characters
  }

  // Extract component info
  if (node.type === 'COMPONENT' || node.type === 'COMPONENT_SET' || node.type === 'INSTANCE') {
    baseData.componentInfo = {
      name: node.name,
      type: node.type,
    }

    // Safely access variantProperties (can throw if component has errors)
    if (node.type === 'INSTANCE') {
      try {
        if (node.variantProperties) {
          baseData.componentInfo.variantProperties = node.variantProperties as Record<string, string>
        }
      } catch (error) {
        console.warn('Could not access variantProperties:', error)
      }
    }

    // Safely access componentProperties (can throw if component has errors)
    if ('componentProperties' in node) {
      try {
        if (node.componentProperties) {
          baseData.componentInfo.componentProperties = node.componentProperties
        }
      } catch (error) {
        console.warn('Could not access componentProperties:', error)
      }
    }
  }

  // Recursively extract children
  if ('children' in node && node.children.length > 0) {
    baseData.children = node.children.map((child) => extractLayerData(child))
  }

  return baseData
}

/**
 * Check if a node is valid for annotation (Frame, Component, or Instance)
 */
export function isValidSelection(node: SceneNode | null): node is FrameNode | ComponentNode | InstanceNode {
  if (!node) return false
  return node.type === 'FRAME' || node.type === 'COMPONENT' || node.type === 'INSTANCE' || node.type === 'COMPONENT_SET'
}

/**
 * Get a human-readable selection summary
 */
export function getSelectionSummary(node: SceneNode): string {
  const type = node.type.toLowerCase().replace('_', ' ')
  return `${node.name} (${type})`
}
