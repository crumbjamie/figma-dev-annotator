/**
 * Display readiness status
 */

interface StatusDisplayProps {
  hasSelection: boolean
  hasApiKey: boolean
}

export default function StatusDisplay({ hasSelection, hasApiKey }: StatusDisplayProps) {
  const checks = [
    { label: 'OpenAI API key configured', status: hasApiKey },
    { label: 'Valid element selected', status: hasSelection },
  ]

  const allReady = checks.every(c => c.status)

  if (allReady) {
    return null // Don't show status when everything is ready
  }

  return (
    <div className="section">
      <label className="label">Readiness Check</label>
      <div
        style={{
          padding: '8px 12px',
          background: 'var(--figma-color-bg-secondary, #f5f5f5)',
          borderRadius: '4px',
          fontSize: '11px',
        }}
      >
        {checks.map((check, i) => (
          <div
            key={i}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              padding: '4px 0',
            }}
          >
            <span style={{ fontSize: '14px' }}>
              {check.status ? '✓' : '○'}
            </span>
            <span
              style={{
                color: check.status
                  ? 'var(--figma-color-text, #333)'
                  : 'var(--figma-color-text-tertiary, #999)',
              }}
            >
              {check.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
