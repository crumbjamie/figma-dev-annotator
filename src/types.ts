/**
 * Shared TypeScript types for the Dev Annotator plugin
 */

// Layer data extracted from Figma
export interface LayerData {
  id: string
  name: string
  type: string
  children?: LayerData[]
  dimensions?: {
    width: number
    height: number
  }
  layout?: {
    layoutMode?: 'NONE' | 'HORIZONTAL' | 'VERTICAL'
    primaryAxisAlignItems?: string
    counterAxisAlignItems?: string
    primaryAxisSizingMode?: string
    counterAxisSizingMode?: string
    padding?: {
      top: number
      right: number
      bottom: number
      left: number
    }
    gap?: number
  }
  styles?: {
    fills?: Array<{ type: string; color?: RGB; opacity?: number }>
    strokes?: Array<{ type: string; color?: RGB; opacity?: number }>
    effects?: Array<{ type: string; radius?: number; color?: RGBA }>
    cornerRadius?: number | number[]
  }
  textContent?: string
  componentInfo?: {
    name: string
    type: 'COMPONENT' | 'INSTANCE' | 'COMPONENT_SET'
    variantProperties?: Record<string, string>
    componentProperties?: Record<string, unknown>
  }
}

// Annotation structure returned by OpenAI
export interface AnnotationData {
  layerPath: string // e.g., "Frame/Button/Text"
  label: string // Simple text annotation
  markdown?: string // Rich text with markdown
  pinnedProperties?: string[] // Properties to pin (e.g., ["fill", "width"])
  category?: 'spacing' | 'colors' | 'typography' | 'layout' | 'components'
}

// Message types between plugin and UI
export type PluginMessage =
  | { type: 'load-selection' }
  | { type: 'generate-annotations'; data: LayerData }
  | { type: 'create-annotations'; annotations: AnnotationData[] }
  | { type: 'cancel' }

export type UIMessage =
  | { type: 'selection-changed'; data: LayerData | null }
  | { type: 'annotations-created'; count: number }
  | { type: 'error'; message: string }
  | { type: 'progress'; message: string }
  | { type: 'status'; message: string }

// OpenAI response structure
export interface OpenAIResponse {
  annotations: AnnotationData[]
}
