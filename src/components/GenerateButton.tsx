/**
 * Button to trigger annotation generation
 */

interface GenerateButtonProps {
  isReady: boolean
  isGenerating: boolean
  onClick: () => void
}

export default function GenerateButton({ isReady, isGenerating, onClick }: GenerateButtonProps) {
  return (
    <div className="button-container">
      <button
        className="button button-primary button-full"
        onClick={onClick}
        disabled={!isReady}
        style={{ width: '100%' }}
      >
        {isGenerating ? 'Generating Annotations...' : 'Generate Annotations'}
      </button>
    </div>
  )
}
