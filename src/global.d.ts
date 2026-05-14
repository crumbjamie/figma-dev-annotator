/**
 * Global type declarations
 */

/// <reference types="@figma/plugin-typings" />

// CSS modules
declare module '*.css' {
  const content: Record<string, string>
  export default content
}
