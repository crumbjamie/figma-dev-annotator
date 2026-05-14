/**
 * UI entry point
 */

import { createRoot } from 'react-dom/client'
import App from './App'
import './styles.css'

console.log('UI script loading...')

const root = document.getElementById('app')
console.log('Root element:', root)

if (root) {
  console.log('Rendering App...')
  createRoot(root).render(<App />)
  console.log('App rendered')
} else {
  console.error('No root element found!')
}
