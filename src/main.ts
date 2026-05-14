/**
 * Plugin backend - handles Figma API interactions
 */

import type { PluginMessage, UIMessage, LayerData, AnnotationData } from './types'
import { extractLayerData, isValidSelection, getSelectionSummary } from './helpers/extractData'
import { createAnnotations } from './helpers/annotations'

export default function() {
  // Show the plugin UI
  figma.showUI(__html__, {
    width: 400,
    height: 600,
    themeColors: true,
    title: 'Dev Annotator'
  })

  // Send initial selection state
  handleSelectionChange()

  // Listen for selection changes
  figma.on('selectionchange', handleSelectionChange)

  // Listen for messages from the UI
  figma.ui.onmessage = async (msg: PluginMessage) => {
    console.log('Plugin received message:', msg.type)

    try {
      switch (msg.type) {
        case 'load-selection':
          handleSelectionChange()
          break

        case 'generate-annotations':
          await handleGenerateAnnotations(msg.data)
          break

        case 'create-annotations':
          await handleCreateAnnotations(msg.annotations)
          break

        case 'cancel':
          figma.closePlugin()
          break
      }
    } catch (error) {
      postError(error instanceof Error ? error.message : 'An unexpected error occurred')
    }
  }

  console.log('Dev Annotator plugin loaded')
}

/**
 * Handle selection changes
 */
function handleSelectionChange(): void {
  const selection = figma.currentPage.selection

  if (selection.length === 0) {
    postMessage({
      type: 'selection-changed',
      data: null,
    })
    return
  }

  const node = selection[0]
  if (!node) {
    postMessage({
      type: 'selection-changed',
      data: null,
    })
    return
  }

  // Check if selection is valid for annotation
  if (!isValidSelection(node)) {
    postMessage({
      type: 'selection-changed',
      data: null,
    })
    postMessage({
      type: 'status',
      message: `Selected ${node.type.toLowerCase()} is not a valid annotation target. Please select a Frame, Component, or Instance.`,
    })
    return
  }

  // Extract data from selection
  console.log('Extracting data from:', getSelectionSummary(node))
  const data = extractLayerData(node)

  postMessage({
    type: 'selection-changed',
    data,
  })

  postMessage({
    type: 'status',
    message: `Selected: ${getSelectionSummary(node)}`,
  })
}

/**
 * Handle annotation generation request
 */
async function handleGenerateAnnotations(_data: LayerData): Promise<void> {
  try {
    postMessage({
      type: 'progress',
      message: 'Analyzing design and generating annotations...',
    })

    // Get the selected node
    const selection = figma.currentPage.selection
    const node = selection[0]

    if (!node || !isValidSelection(node)) {
      throw new Error('No valid selection found')
    }

    // The UI will handle OpenAI API call and send back annotations
    // This is because we need the API key from the UI environment
    // For now, create a placeholder response

    postMessage({
      type: 'status',
      message: 'Annotations will be created after OpenAI processes the design...',
    })

  } catch (error) {
    postError(error instanceof Error ? error.message : 'Failed to generate annotations')
  }
}

/**
 * Create annotations on the selected node
 * This will be called from the UI after OpenAI returns results
 */
async function handleCreateAnnotations(annotations: AnnotationData[]): Promise<void> {
  try {
    const selection = figma.currentPage.selection
    const node = selection[0]

    if (!node || !isValidSelection(node)) {
      throw new Error('No valid selection found')
    }

    postMessage({
      type: 'progress',
      message: `Creating ${annotations.length} annotations...`,
    })

    const count = await createAnnotations(node, annotations)

    postMessage({
      type: 'annotations-created',
      count,
    })

    postMessage({
      type: 'status',
      message: `Successfully created ${count} annotation${count !== 1 ? 's' : ''}!`,
    })

    figma.notify(`✓ Created ${count} annotation${count !== 1 ? 's' : ''}`, {
      timeout: 3000,
    })
  } catch (error) {
    postError(error instanceof Error ? error.message : 'Failed to create annotations')
  }
}

/**
 * Post a message to the UI
 */
function postMessage(message: UIMessage): void {
  figma.ui.postMessage(message)
}

/**
 * Post an error to the UI
 */
function postError(message: string): void {
  postMessage({ type: 'error', message })
  figma.notify(`Error: ${message}`, { error: true })
}
