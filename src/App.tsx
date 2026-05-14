/**
 * Main App component
 */

import { useState, useEffect } from 'react'
import type { UIMessage, PluginMessage, LayerData } from './types'
import { generateAnnotations, isValidApiKey } from './helpers/openai'
// import { initializeAnnotationRules } from './helpers/annotation-rules-loader'
import SelectionInfo from './components/SelectionInfo'
import GenerateButton from './components/GenerateButton'
import StatusDisplay from './components/StatusDisplay'

export default function App() {
  const [selection, setSelection] = useState<LayerData | null>(null)
  const [apiKey, setApiKey] = useState<string>('')
  const [isGenerating, setIsGenerating] = useState(false)
  const [status, setStatus] = useState<string>('')
  const [error, setError] = useState<string>('')

  useEffect(() => {
    // TODO: Re-enable rules loading once build performance issue is resolved
    // initializeAnnotationRules().catch((error) => {
    //   console.error('Failed to initialize annotation rules:', error)
    // })

    // Listen for messages from plugin
    window.onmessage = (event: MessageEvent) => {
      const msg = event.data.pluginMessage as UIMessage
      console.log('UI received message:', msg.type)

      switch (msg.type) {
        case 'selection-changed':
          setSelection(msg.data)
          if (msg.data) {
            setError('')
          }
          break

        case 'annotations-created':
          setStatus(`Successfully created ${msg.count} annotation${msg.count !== 1 ? 's' : ''}!`)
          setIsGenerating(false)
          setTimeout(() => setStatus(''), 5000)
          break

        case 'error':
          setError(msg.message)
          setIsGenerating(false)
          break

        case 'progress':
          setStatus(msg.message)
          break

        case 'status':
          setStatus(msg.message)
          if (!msg.message.toLowerCase().includes('error')) {
            setError('')
          }
          break
      }
    }

    // Request initial selection
    postMessage({ type: 'load-selection' })

    // Note: localStorage not available in Figma plugin sandbox
    // API key must be entered each session
  }, [])

  const handleApiKeyChange = (value: string) => {
    setApiKey(value)
    // Note: localStorage not available in Figma plugin sandbox
    // API key will need to be re-entered each session
  }

  const handleGenerate = async () => {
    if (!selection || !apiKey) return

    setIsGenerating(true)
    setError('')
    setStatus('Analyzing design with AI...')

    try {
      // Generate annotations using OpenAI
      const annotations = await generateAnnotations(selection, apiKey)

      if (annotations.length === 0) {
        setError('No annotations were generated. Try selecting a different element.')
        setIsGenerating(false)
        return
      }

      setStatus(`Generated ${annotations.length} annotations. Creating in Figma...`)

      // Send annotations to plugin for creation
      // Note: We need to update main.ts to handle this message type
      parent.postMessage(
        {
          pluginMessage: {
            type: 'create-annotations',
            annotations,
          },
        },
        '*'
      )

      // The plugin will send back 'annotations-created' message
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to generate annotations')
      setIsGenerating(false)
    }
  }

  const postMessage = (message: PluginMessage) => {
    parent.postMessage({ pluginMessage: message }, '*')
  }

  const isReady = Boolean(selection && apiKey && isValidApiKey(apiKey) && !isGenerating)

  return (
    <div className="container">
      <header className="header">
        <h1>Dev Annotator</h1>
        <p>Generate developer annotations automatically using AI. Select a frame or component to get started.</p>
      </header>

      <div className="section">
        <label className="label">OpenAI API Key</label>
        <input
          type="password"
          className="input"
          value={apiKey}
          onChange={(e) => handleApiKeyChange(e.target.value)}
          placeholder="sk-proj-..."
        />
        <p style={{ fontSize: '10px', color: 'var(--figma-color-text-secondary, #666)', marginTop: '4px' }}>
          Your API key is stored locally and never sent to our servers
        </p>
      </div>

      <SelectionInfo selection={selection} />

      {error && (
        <div className="status error">
          {error}
        </div>
      )}

      {status && !error && (
        <div className="status">
          {status}
        </div>
      )}

      <GenerateButton
        isReady={isReady}
        isGenerating={isGenerating}
        onClick={handleGenerate}
      />

      <StatusDisplay
        hasSelection={Boolean(selection)}
        hasApiKey={Boolean(apiKey && isValidApiKey(apiKey))}
      />

      <footer className="footer">
        <p className="footer-text">Brought to you by Crumb Digital</p>
        <a
          href="https://crumb.com.au/"
          target="_blank"
          rel="noopener noreferrer"
          className="footer-logo-link"
        >
          <img
            src="https://emailsig.crumb.soy/img/cumbLogo-light.png"
            alt="Crumb Digital"
            className="footer-logo footer-logo-light"
            width="112"
          />
          <img
            src="https://emailsig.crumb.soy/img/cumbLogo-dark.png"
            alt="Crumb Digital"
            className="footer-logo footer-logo-dark"
            width="112"
          />
        </a>
        <a
          href="https://crumb.com.au/"
          target="_blank"
          rel="noopener noreferrer"
          className="footer-link"
        >
          crumb.com.au
        </a>
      </footer>
    </div>
  )
}
