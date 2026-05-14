/**
 * Display information about the current selection
 */

import type { LayerData } from '../types'

interface SelectionInfoProps {
  selection: LayerData | null
}

export default function SelectionInfo({ selection }: SelectionInfoProps) {
  if (!selection) {
    return (
      <div className="section">
        <div className="empty-state">
          No frame or component selected.
          <br />
          Select a frame, component, or instance in Figma to generate annotations.
        </div>
      </div>
    )
  }

  const layerCount = countLayers(selection)

  return (
    <div className="section">
      <label className="label">Selected Element</label>
      <div
        style={{
          padding: '12px',
          background: 'var(--figma-color-bg-secondary, #f5f5f5)',
          borderRadius: '4px',
        }}
      >
        <div style={{ fontWeight: 600, marginBottom: '4px' }}>
          {selection.name}
        </div>
        <div style={{ fontSize: '11px', color: 'var(--figma-color-text-secondary, #666)' }}>
          {selection.type.toLowerCase().replace('_', ' ')} · {layerCount} layer{layerCount !== 1 ? 's' : ''}
        </div>
        {selection.dimensions && (
          <div style={{ fontSize: '10px', color: 'var(--figma-color-text-tertiary, #999)', marginTop: '4px' }}>
            {Math.round(selection.dimensions.width)} × {Math.round(selection.dimensions.height)}px
          </div>
        )}
      </div>
    </div>
  )
}

/**
 * Recursively count layers in the tree
 */
function countLayers(data: LayerData): number {
  let count = 1
  if (data.children) {
    for (const child of data.children) {
      count += countLayers(child)
    }
  }
  return count
}
