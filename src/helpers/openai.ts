/**
 * OpenAI API integration for generating annotations
 */

import OpenAI from 'openai'
import type { LayerData, AnnotationData, OpenAIResponse } from '../types'
import { buildSystemPrompt } from './annotation-prompt-builder'

// System prompt will be built from annotation rules
let cachedSystemPrompt: string | null = null

/**
 * Get or build the system prompt
 */
function getSystemPrompt(): string {
  if (!cachedSystemPrompt) {
    cachedSystemPrompt = buildSystemPrompt()
    console.log('System prompt built from annotation rules')
  }
  return cachedSystemPrompt
}

/**
 * Generate annotations using OpenAI
 */
export async function generateAnnotations(
  layerData: LayerData,
  apiKey: string
): Promise<AnnotationData[]> {
  const openai = new OpenAI({
    apiKey,
    dangerouslyAllowBrowser: true, // Required for Figma plugin environment
  })

  try {
    const systemPrompt = getSystemPrompt()

    const response = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'system',
          content: systemPrompt,
        },
        {
          role: 'user',
          content: `Analyze this Figma design and generate developer annotations:\n\n${JSON.stringify(layerData, null, 2)}`,
        },
      ],
      response_format: { type: 'json_object' },
      temperature: 0.3, // Lower temperature for more consistent output
    })

    const content = response.choices[0]?.message?.content
    if (!content) {
      throw new Error('No response from OpenAI')
    }

    const parsed = JSON.parse(content) as OpenAIResponse
    return parsed.annotations || []
  } catch (error) {
    console.error('OpenAI API error:', error)
    throw new Error(`Failed to generate annotations: ${error instanceof Error ? error.message : 'Unknown error'}`)
  }
}

/**
 * Validate API key format
 */
export function isValidApiKey(key: string): boolean {
  return key.startsWith('sk-') && key.length > 20
}
