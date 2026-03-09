/**
 * Chromata: Color System and Semantic Design
 *
 * Export all color, theme, and semantic design utilities
 */

// Color system
export { generateColorScale, parseColorExpr, resolveThemeSpec, type ResolvedTheme } from "./color.js";

// Palettes
export { hues, lightnessStops, chromaMultipliers, type HueDefinition } from "./palettes.js";

// Theme specs
export { 
  defaultThemeSpec, 
  darkThemeSpec, 
  resolveTheme, 
  mergeTheme,
  type ThemeSpec 
} from "./theme.js";

// Semantic design system
export { 
  resolveSemanticStyles,
} from "./semantic.js";

// Semantic types
export {
  type Vibe,
  type Intent,
  type Narrative,
  type Cohesion,
  type Section,
  type SemanticContext,
  type SemanticStyles,
} from "./types.js";
