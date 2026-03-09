/**
 * Chromata semantic design system type definitions
 */

export type Vibe = "serene" | "gentle" | "steady" | "vibrant" | "intense" | "urgent";
export type Intent = "engage" | "inform" | "persuade" | "direct";
export type Narrative = "exposition" | "inciting" | "rising" | "climax" | "falling" | "resolution";
export type Cohesion = "opens" | "continues" | "amplifies" | "supports" | "contrasts" | "pivots" | "echoes" | "resolves" | "closes";

/**
 * Section interface for semantic style resolution
 */
export interface Section {
  type: string;
  variant?: string;
  id?: string;
  vibe?: Vibe;
  intent?: Intent;
  narrative?: Narrative;
  cohesion?: Cohesion;
  [key: string]: any;
}

export interface SemanticContext {
  section: Section;
  prev?: Section;
  next?: Section;
  position: number;      // 0-indexed
  totalSections: number;
  isFirst: boolean;
  isLast: boolean;
}

export interface SemanticStyles {
  // Container-level spacing and background
  container: {
    padding: string;         // py-X classes
    margin: string;          // mt-X from cohesion
    background: string;      // bg-X from cohesion/vibe
    divider: string;         // border/separator from cohesion
  };

  // Typography modifiers (applied to headings, body, etc.)
  typography: {
    heading: string;         // h1-h6 scale and weight from narrative/intent
    body: string;            // p and main text styles
    muted: string;           // secondary text (opacity, color)
    scale: number;           // multiplier for text sizes (narrative position)
  };

  // Color palette (derived from vibe, intent, cohesion context)
  colors: {
    text: string;            // text-X classes
    textMuted: string;       // muted text
    background: string;      // section background
    accent: string;          // for highlights/emphasis
    border: string;          // divider colors
  };

  // Interactive element styling
  interactive: {
    buttonPrimary: string;   // CTA buttons, primary action
    buttonSecondary: string; // alternative actions
    link: string;            // hyperlinks
  };

  // Visual emphasis/weight
  emphasis: {
    shadow: string;          // shadow-X from vibe
    border: string;          // border styling
  };

  // Metadata for renderer decisions
  metadata: {
    vibe: Vibe;
    intent: Intent;
    narrative: Narrative;
    cohesion: Cohesion;
  };
}
