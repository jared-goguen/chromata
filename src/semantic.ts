/**
 * Chromata Semantic Axes Resolver
 * Transforms vibe, intent, narrative, cohesion into concrete CSS classes
 *
 * Design:
 * - Each axis is independent (orthogonal)
 * - Styles are computed per-section, including context (previous/next)
 * - Cohesion depends on relationships; other axes are absolute
 * - All classes are Tailwind utilities for consistency
 */

import { Section, Vibe, Intent, Narrative, Cohesion, SemanticContext, SemanticStyles } from "./types.js";
import type { ThemeSpec } from "./theme.js";

/**
 * Helper: Check if theme is dark
 */
function isDarkTheme(theme: ThemeSpec): boolean {
  return theme.name.toLowerCase() === "dark";
}

/**
 * Main resolver: compute all semantic styles for a section
 */
export function resolveSemanticStyles(
  ctx: SemanticContext,
  theme: ThemeSpec
): SemanticStyles {
  const section = ctx.section;

  // Resolve each axis independently (pass theme to all functions now)
  const vibeStyles = resolveVibeStyles(section.vibe || "steady", theme);
  const intentStyles = resolveIntentStyles(section.intent || "inform", theme);
  const narrativeStyles = resolveNarrativeStyles(section.narrative || "rising", theme);
  const cohesionStyles = resolveCohesionStyles(
    section.cohesion || "continues",
    ctx.prev,
    theme
  );

  // Merge all styles (cohesion has highest precedence for spacing/background)
  const merged = mergeSemanticStyles(
    vibeStyles,
    intentStyles,
    narrativeStyles,
    cohesionStyles
  );

  // Store metadata for template/component decisions
  merged.metadata = {
    vibe: section.vibe || "steady",
    intent: section.intent || "inform",
    narrative: section.narrative || "rising",
    cohesion: section.cohesion || "continues",
  };

  return merged;
}

/**
 * VIBE: visual and emotional energy
 * serene → gentle → steady → vibrant → intense → urgent
 */
function resolveVibeStyles(vibe: Vibe, theme: ThemeSpec): Partial<SemanticStyles> {
  const isDark = isDarkTheme(theme);
  
  const baseStyles: Record<Vibe, Partial<SemanticStyles>> = {
    serene: {
      container: {
        padding: "py-32",
        margin: "",
        background: "",
        divider: "",
      },
      typography: {
        heading: "text-3xl md:text-4xl font-light tracking-wide",
        body: "text-base font-light leading-relaxed",
        muted: isDark ? "text-neutral-400 opacity-90" : "text-neutral-500 opacity-90",
        scale: 1.0,
      },
      colors: {
        text: isDark ? "text-neutral-200" : "text-neutral-700",
        textMuted: isDark ? "text-neutral-400" : "text-neutral-500",
        background: isDark ? "bg-neutral-900" : "bg-white",
        accent: isDark ? "text-primary-400" : "text-primary-300",
        border: isDark ? "border-neutral-700" : "border-neutral-100",
      },
      emphasis: {
        shadow: "shadow-none",
        border: "border-0",
      },
    },

    gentle: {
      container: {
        padding: "py-24",
        margin: "",
        background: "",
        divider: "",
      },
      typography: {
        heading: "text-3xl md:text-4xl font-normal tracking-normal",
        body: "text-base font-normal leading-relaxed",
        muted: isDark ? "text-neutral-400 opacity-80" : "text-neutral-600 opacity-80",
        scale: 1.05,
      },
      colors: {
        text: isDark ? "text-neutral-100" : "text-neutral-800",
        textMuted: isDark ? "text-neutral-400" : "text-neutral-600",
        background: isDark ? "bg-neutral-800" : "bg-neutral-50",
        accent: isDark ? "text-primary-400" : "text-primary-400",
        border: isDark ? "border-neutral-700" : "border-neutral-200",
      },
      emphasis: {
        shadow: "shadow-sm",
        border: "border-0",
      },
    },

    steady: {
      container: {
        padding: "py-20",
        margin: "",
        background: "",
        divider: "",
      },
      typography: {
        heading: "text-4xl md:text-5xl font-medium tracking-normal",
        body: "text-base font-normal",
        muted: isDark ? "text-neutral-400" : "text-neutral-600",
        scale: 1.1,
      },
      colors: {
        text: isDark ? "text-neutral-50" : "text-neutral-900",
        textMuted: isDark ? "text-neutral-400" : "text-neutral-600",
        background: isDark ? "bg-neutral-950" : "bg-white",
        accent: isDark ? "text-primary-400" : "text-primary-500",
        border: isDark ? "border-neutral-700" : "border-neutral-300",
      },
      emphasis: {
        shadow: "shadow",
        border: "border",
      },
    },

    vibrant: {
      container: {
        padding: "py-16",
        margin: "",
        background: "",
        divider: "",
      },
      typography: {
        heading: "text-4xl md:text-5xl font-semibold tracking-tight",
        body: "text-base font-medium",
        muted: isDark ? "text-neutral-400" : "text-neutral-700",
        scale: 1.15,
      },
      colors: {
        text: isDark ? "text-neutral-50" : "text-neutral-900",
        textMuted: isDark ? "text-neutral-400" : "text-neutral-700",
        background: isDark ? "bg-primary-900" : "bg-primary-50",
        accent: isDark ? "text-primary-300" : "text-primary-600",
        border: isDark ? "border-primary-700" : "border-primary-300",
      },
      emphasis: {
        shadow: "shadow-lg",
        border: "border",
      },
    },

    intense: {
      container: {
        padding: "py-12",
        margin: "",
        background: "",
        divider: "",
      },
      typography: {
        heading: "text-5xl md:text-6xl font-bold tracking-tight",
        body: "text-base font-semibold",
        muted: isDark ? "text-neutral-300" : "text-neutral-800",
        scale: 1.2,
      },
      colors: {
        text: isDark ? "text-neutral-50" : "text-neutral-950",
        textMuted: isDark ? "text-neutral-300" : "text-neutral-800",
        background: isDark ? "bg-primary-900" : "bg-primary-100",
        accent: isDark ? "text-primary-200" : "text-primary-700",
        border: isDark ? "border-primary-600" : "border-primary-500",
      },
      emphasis: {
        shadow: "shadow-xl",
        border: "border-2",
      },
    },

    urgent: {
      container: {
        padding: "py-10",
        margin: "",
        background: "",
        divider: "",
      },
      typography: {
        heading: "text-6xl font-black tracking-tighter",
        body: "text-base font-bold",
        muted: isDark ? "text-neutral-300" : "text-neutral-900",
        scale: 1.25,
      },
      colors: {
        text: isDark ? "text-neutral-50" : "text-neutral-950",
        textMuted: isDark ? "text-neutral-300" : "text-neutral-800",
        background: isDark ? "bg-primary-900" : "bg-primary-50",
        accent: isDark ? "text-primary-200" : "text-primary-700",
        border: isDark ? "border-primary-600" : "border-primary-500",
      },
      emphasis: {
        shadow: "shadow-2xl",
        border: "border-2",
      },
    },
  };

  return baseStyles[vibe];
}

/**
 * INTENT: rhetorical purpose (Aristotelian rhetoric)
 * engage (pathos) → inform (logos) → persuade (ethos) → direct (kairos)
 */
function resolveIntentStyles(intent: Intent, theme: ThemeSpec): Partial<SemanticStyles> {
  const isDark = isDarkTheme(theme);
  
  const baseStyles: Record<Intent, Partial<SemanticStyles>> = {
    engage: {
      typography: {
        heading: "font-bold",
        body: "leading-relaxed",
        muted: "italic",
        scale: 1.15,
      },
      colors: {
        accent: isDark ? "text-primary-400" : "text-primary-600",
        text: isDark ? "text-neutral-50" : "text-neutral-900",
        textMuted: isDark ? "text-neutral-400" : "text-neutral-700",
        background: isDark ? "bg-primary-900" : "bg-primary-50",
        border: isDark ? "border-primary-700" : "border-primary-300",
      },
      interactive: {
        buttonPrimary: isDark ? "bg-primary-500 hover:bg-primary-400 text-neutral-950" : "bg-primary-600 hover:bg-primary-700 text-white",
        buttonSecondary: isDark ? "border-2 border-primary-400 text-primary-400 hover:bg-primary-900" : "border-2 border-primary-600 text-primary-600 hover:bg-primary-50",
        link: isDark ? "text-primary-400 underline hover:text-primary-300" : "text-primary-600 underline hover:text-primary-700",
      },
    },

    inform: {
      typography: {
        heading: "font-semibold",
        body: "leading-normal",
        muted: isDark ? "text-neutral-400" : "text-neutral-500",
        scale: 1.0,
      },
      colors: {
        accent: isDark ? "text-neutral-300" : "text-neutral-700",
        text: isDark ? "text-neutral-50" : "text-neutral-900",
        textMuted: isDark ? "text-neutral-400" : "text-neutral-600",
        background: isDark ? "bg-neutral-950" : "bg-white",
        border: isDark ? "border-neutral-700" : "border-neutral-200",
      },
      interactive: {
        buttonPrimary: isDark ? "bg-neutral-100 hover:bg-neutral-200 text-neutral-950" : "bg-neutral-900 hover:bg-neutral-800 text-white",
        buttonSecondary: isDark ? "border-2 border-neutral-700 text-neutral-300 hover:bg-neutral-950" : "border-2 border-neutral-300 text-neutral-900 hover:bg-neutral-50",
        link: isDark ? "text-neutral-300 underline hover:text-neutral-200" : "text-neutral-900 underline hover:text-neutral-700",
      },
    },

    persuade: {
      typography: {
        heading: "font-bold uppercase tracking-wide",
        body: "leading-relaxed font-medium",
        muted: isDark ? "text-neutral-400" : "text-neutral-600",
        scale: 1.1,
      },
      colors: {
        accent: isDark ? "text-primary-300" : "text-primary-700",
        text: isDark ? "text-neutral-50" : "text-neutral-900",
        textMuted: isDark ? "text-neutral-400" : "text-neutral-700",
        background: isDark ? "bg-primary-900" : "bg-primary-50",
        border: isDark ? "border-primary-700" : "border-primary-400",
      },
      interactive: {
        buttonPrimary: isDark ? "bg-primary-500 hover:bg-primary-400 text-neutral-950 shadow-lg" : "bg-primary-700 hover:bg-primary-800 text-white shadow-lg",
        buttonSecondary: isDark ? "border-2 border-primary-500 text-primary-400 hover:bg-primary-900" : "border-2 border-primary-700 text-primary-700 hover:bg-primary-50",
        link: isDark ? "text-primary-400 font-medium hover:underline" : "text-primary-700 font-medium hover:underline",
      },
    },

    direct: {
      typography: {
        heading: "font-black text-lg md:text-xl",
        body: "font-semibold",
        muted: isDark ? "text-neutral-400 font-medium" : "text-neutral-700 font-medium",
        scale: 1.0,
      },
      colors: {
        text: isDark ? "text-neutral-50" : "text-neutral-950",
        textMuted: isDark ? "text-neutral-400" : "text-neutral-800",
        accent: isDark ? "text-primary-300" : "text-primary-600",
        background: isDark ? "bg-primary-900" : "bg-primary-50",
        border: isDark ? "border-primary-600" : "border-primary-500",
      },
      interactive: {
        buttonPrimary: isDark ? "bg-primary-500 hover:bg-primary-400 text-neutral-950 font-bold shadow-lg" : "bg-primary-600 hover:bg-primary-700 text-white font-bold shadow-lg",
        buttonSecondary: isDark ? "border-2 border-primary-400 text-primary-400 hover:bg-primary-900" : "border-2 border-primary-600 text-primary-600 hover:bg-primary-50",
        link: isDark ? "text-primary-400 font-bold hover:underline" : "text-primary-600 font-bold hover:underline",
      },
    },
  };

  return baseStyles[intent];
}

/**
 * NARRATIVE: position in dramatic arc (Freytag's Pyramid)
 * exposition → inciting → rising → climax → falling → resolution
 */
function resolveNarrativeStyles(
  narrative: Narrative,
  theme: ThemeSpec
): Partial<SemanticStyles> {
  const isDark = isDarkTheme(theme);
  
  const baseStyles: Record<Narrative, Partial<SemanticStyles>> = {
    exposition: {
      container: { padding: "py-28", margin: "", background: "", divider: "" },
      typography: { heading: "", body: "", muted: "", scale: 1.0 },
      colors: {
        background: isDark ? "bg-neutral-950" : "bg-white",
        text: isDark ? "text-neutral-200" : "text-neutral-800",
        textMuted: isDark ? "text-neutral-400" : "text-neutral-600",
        accent: isDark ? "text-primary-400" : "text-primary-400",
        border: isDark ? "border-neutral-700" : "border-neutral-100",
      },
      emphasis: { shadow: "shadow-none", border: "border-0" },
    },

    inciting: {
      container: { padding: "py-24", margin: "", background: "", divider: "" },
      typography: { heading: "", body: "", muted: "", scale: 1.05 },
      colors: {
        background: isDark ? "bg-neutral-900" : "bg-neutral-50",
        text: isDark ? "text-neutral-200" : "text-neutral-850",
        textMuted: isDark ? "text-neutral-400" : "text-neutral-650",
        accent: isDark ? "text-primary-400" : "text-primary-500",
        border: isDark ? "border-neutral-700" : "border-neutral-200",
      },
      emphasis: { shadow: "shadow-sm", border: "border" },
    },

    rising: {
      container: { padding: "py-20", margin: "", background: "", divider: "" },
      typography: { heading: "", body: "", muted: "", scale: 1.1 },
      colors: {
        background: isDark ? "bg-neutral-950" : "bg-white",
        text: isDark ? "text-neutral-50" : "text-neutral-900",
        textMuted: isDark ? "text-neutral-400" : "text-neutral-700",
        accent: isDark ? "text-primary-400" : "text-primary-600",
        border: isDark ? "border-neutral-700" : "border-neutral-300",
      },
      emphasis: { shadow: "shadow", border: "border" },
    },

    climax: {
      container: { padding: "py-16", margin: "", background: "", divider: "" },
      typography: { heading: "", body: "", muted: "", scale: 1.2 },
      colors: {
        background: isDark ? "bg-primary-900" : "bg-primary-100",
        text: isDark ? "text-neutral-50" : "text-neutral-950",
        textMuted: isDark ? "text-neutral-300" : "text-neutral-850",
        accent: isDark ? "text-primary-200" : "text-primary-700",
        border: isDark ? "border-primary-600" : "border-primary-500",
      },
      emphasis: { shadow: "shadow-xl", border: "border-2" },
    },

    falling: {
      container: { padding: "py-22", margin: "", background: "", divider: "" },
      typography: { heading: "", body: "", muted: "", scale: 1.08 },
      colors: {
        background: isDark ? "bg-neutral-900" : "bg-neutral-50",
        text: isDark ? "text-neutral-50" : "text-neutral-900",
        textMuted: isDark ? "text-neutral-400" : "text-neutral-700",
        accent: isDark ? "text-primary-400" : "text-primary-600",
        border: isDark ? "border-neutral-700" : "border-neutral-300",
      },
      emphasis: { shadow: "shadow", border: "border" },
    },

    resolution: {
      container: { padding: "py-24", margin: "", background: "", divider: "" },
      typography: { heading: "", body: "", muted: "", scale: 1.0 },
      colors: {
        background: isDark ? "bg-neutral-950" : "bg-white",
        text: isDark ? "text-neutral-200" : "text-neutral-800",
        textMuted: isDark ? "text-neutral-400" : "text-neutral-600",
        accent: isDark ? "text-primary-300" : "text-neutral-400",
        border: isDark ? "border-neutral-700" : "border-neutral-200",
      },
      emphasis: { shadow: "shadow-sm", border: "border-0" },
    },
  };

  return baseStyles[narrative];
}

/**
 * COHESION: relationship to surrounding sections
 * opens | continues | amplifies | supports | contrasts | pivots | echoes | resolves | closes
 *
 * Most complex axis because it depends on previous section
 */
function resolveCohesionStyles(
  cohesion: Cohesion,
  prev: Section | undefined,
  theme: ThemeSpec
): Partial<SemanticStyles> {
  const isDark = isDarkTheme(theme);
  
  const baseStyles: Record<Cohesion, Partial<SemanticStyles>> = {
    opens: {
      container: {
        margin: "mt-32",
        padding: "py-24",
        background: isDark ? "bg-neutral-950" : "bg-white",
        divider: "",
      },
      colors: {
        background: isDark ? "bg-neutral-950" : "bg-white",
        border: isDark ? "border-neutral-700" : "border-neutral-200",
        text: isDark ? "text-neutral-50" : "text-neutral-900",
        textMuted: isDark ? "text-neutral-400" : "text-neutral-600",
        accent: isDark ? "text-primary-400" : "text-primary-500",
      },
    },

    continues: {
      container: {
        margin: "mt-0",
        padding: "py-20",
        background: "",
        divider: "",
      },
      colors: {
        background: "",
        border: "border-transparent",
        text: "",
        textMuted: "",
        accent: "",
      },
    },

    amplifies: {
      container: {
        margin: "mt-4",
        padding: "py-20",
        background: isDark ? "bg-primary-900" : "bg-primary-50",
        divider: "",
      },
      colors: {
        background: isDark ? "bg-primary-900" : "bg-primary-50",
        border: isDark ? "border-primary-700" : "border-primary-200",
        text: isDark ? "text-neutral-50" : "text-neutral-900",
        textMuted: isDark ? "text-neutral-400" : "text-neutral-700",
        accent: isDark ? "text-primary-300" : "text-primary-700",
      },
    },

    supports: {
      container: {
        margin: "mt-8",
        padding: "py-16",
        background: isDark ? "bg-neutral-900" : "bg-neutral-50",
        divider: isDark ? "border-t border-neutral-700" : "border-t border-neutral-200",
      },
      colors: {
        background: isDark ? "bg-neutral-900" : "bg-neutral-50",
        border: isDark ? "border-neutral-700" : "border-neutral-200",
        text: isDark ? "text-neutral-200" : "text-neutral-800",
        textMuted: isDark ? "text-neutral-400" : "text-neutral-600",
        accent: isDark ? "text-neutral-400" : "text-neutral-600",
      },
    },

    contrasts: {
      container: {
        margin: "mt-20",
        padding: "py-20",
        background: isDark ? "bg-neutral-100" : "bg-neutral-900",
        divider: isDark ? "border-t-4 border-neutral-300" : "border-t-4 border-neutral-700",
      },
      colors: {
        background: isDark ? "bg-neutral-100" : "bg-neutral-900",
        border: isDark ? "border-neutral-300" : "border-neutral-700",
        text: isDark ? "text-neutral-900" : "text-white",
        textMuted: isDark ? "text-neutral-700" : "text-neutral-300",
        accent: isDark ? "text-primary-600" : "text-primary-300",
      },
    },

    pivots: {
      container: {
        margin: "mt-24",
        padding: "py-20",
        background: isDark ? "bg-primary-700" : "bg-primary-600",
        divider: isDark ? "border-t-8 border-primary-600" : "border-t-8 border-primary-700",
      },
      colors: {
        background: isDark ? "bg-primary-700" : "bg-primary-600",
        border: isDark ? "border-primary-600" : "border-primary-700",
        text: isDark ? "text-neutral-950" : "text-white",
        textMuted: isDark ? "text-neutral-800" : "text-primary-100",
        accent: isDark ? "text-neutral-950" : "text-white",
      },
    },

    echoes: {
      container: {
        margin: "mt-16",
        padding: "py-20",
        background: isDark ? "bg-primary-900" : "bg-primary-50",
        divider: "",
      },
      colors: {
        background: isDark ? "bg-primary-900" : "bg-primary-50",
        border: isDark ? "border-primary-700" : "border-primary-300",
        text: isDark ? "text-neutral-50" : "text-neutral-900",
        textMuted: isDark ? "text-neutral-400" : "text-neutral-700",
        accent: isDark ? "text-primary-300" : "text-primary-600",
      },
    },

    resolves: {
      container: {
        margin: "mt-20",
        padding: "py-24",
        background: isDark ? "bg-neutral-950" : "bg-white",
        divider: isDark ? "border-t border-neutral-700" : "border-t border-neutral-100",
      },
      colors: {
        background: isDark ? "bg-neutral-950" : "bg-white",
        border: isDark ? "border-neutral-700" : "border-neutral-100",
        text: isDark ? "text-neutral-200" : "text-neutral-800",
        textMuted: isDark ? "text-neutral-400" : "text-neutral-500",
        accent: isDark ? "text-neutral-400" : "text-neutral-600",
      },
    },

    closes: {
      container: {
        margin: "mt-24",
        padding: "py-32",
        background: isDark ? "bg-neutral-900" : "bg-neutral-50",
        divider: isDark ? "border-t-2 border-neutral-700" : "border-t-2 border-neutral-300",
      },
      colors: {
        background: isDark ? "bg-neutral-900" : "bg-neutral-50",
        border: isDark ? "border-neutral-700" : "border-neutral-300",
        text: isDark ? "text-neutral-50" : "text-neutral-900",
        textMuted: isDark ? "text-neutral-400" : "text-neutral-600",
        accent: isDark ? "text-neutral-400" : "text-neutral-500",
      },
    },
  };

  return baseStyles[cohesion];
}

/**
 * Merge semantic styles (later values override earlier, with smart appending for typography)
 */
/**
 * Intelligently merge heading classes
 * Replaces conflicting classes instead of appending both
 * Examples:
 *  "text-3xl font-light" + "font-bold" → "text-3xl font-bold"
 *  "text-6xl" + "text-lg md:text-xl" → "text-lg md:text-xl" (new replaces old size)
 */
function mergeHeadingClasses(existing: string, newModifier: string): string {
  const existingClasses = existing.split(/\s+/).filter(Boolean);
  const newClasses = newModifier.split(/\s+/).filter(Boolean);
  const result = [...existingClasses];

  // For each new class, check if it conflicts with existing
  for (const newCls of newClasses) {
    // Extract the base class name (ignore responsive prefixes like md:)
    const newBase = newCls.replace(/^(?:sm:|md:|lg:|xl:)?/, "");
    
    // Find and remove any conflicting existing classes
    const baseClassPrefix = newBase.split("-")[0]; // e.g., "font", "text", "tracking"
    
    const conflictIndices: number[] = [];
    result.forEach((existing, idx) => {
      const existingBase = existing.replace(/^(?:sm:|md:|lg:|xl:)?/, "");
      const existingPrefix = existingBase.split("-")[0];
      
      // Check if both are text-size classes (Tailwind size variants: xs, sm, base, lg, xl, 2xl, etc.)
      const textSizePattern = /^text-(?:\d+)?(?:xs|sm|base|lg|xl)$/;
      const isNewSize = textSizePattern.test(newBase);
      const isExistingSize = textSizePattern.test(existingBase);
      
      if (
        (baseClassPrefix === "font" && existingPrefix === "font") ||
        (baseClassPrefix === "tracking" && existingPrefix === "tracking") ||
        (baseClassPrefix === "leading" && existingPrefix === "leading") ||
        (isNewSize && isExistingSize) // Both are text sizes (lg, xl, 2xl, etc.)
      ) {
        conflictIndices.push(idx);
      }
    });
    
    // Remove conflicting classes (in reverse order to maintain indices)
    for (let i = conflictIndices.length - 1; i >= 0; i--) {
      result.splice(conflictIndices[i], 1);
    }
    
    // Add the new class
    result.push(newCls);
  }

  // Deduplicate and return
  return Array.from(new Set(result)).join(" ");
}

function mergeSemanticStyles(
  ...styles: Partial<SemanticStyles>[]
): SemanticStyles {
  const result: SemanticStyles = {
    container: { padding: "", margin: "", background: "", divider: "" },
    typography: { heading: "", body: "", muted: "", scale: 1.0 },
    colors: {
      text: "",
      textMuted: "",
      background: "",
      accent: "",
      border: "",
    },
    interactive: {
      buttonPrimary: "",
      buttonSecondary: "",
      link: "",
    },
    emphasis: { shadow: "", border: "" },
    metadata: {
      vibe: "steady",
      intent: "inform",
      narrative: "rising",
      cohesion: "continues",
    },
  };

  for (const style of styles) {
    if (style.container) {
      result.container = { ...result.container, ...style.container };
    }
    if (style.typography) {
      // For typography, merge modifier classes intelligently
      // Replace conflicting classes (font-weight, text-size) instead of appending both
      if (style.typography.heading) {
        const hasSize = /text-\d+xl/.test(style.typography.heading);
        if (hasSize || !result.typography.heading) {
          result.typography.heading = style.typography.heading;
        } else if (result.typography.heading) {
          // Merge modifiers while avoiding conflicts
          result.typography.heading = mergeHeadingClasses(
            result.typography.heading,
            style.typography.heading
          );
        }
      }
      if (style.typography.body) {
        result.typography.body = style.typography.body || result.typography.body;
      }
      if (style.typography.muted) {
        result.typography.muted = style.typography.muted || result.typography.muted;
      }
      if (style.typography.scale) {
        result.typography.scale = style.typography.scale;
      }
    }
    if (style.colors) {
      result.colors = { ...result.colors, ...style.colors };
    }
    if (style.interactive) {
      result.interactive = { ...result.interactive, ...style.interactive };
    }
    if (style.emphasis) {
      result.emphasis = { ...result.emphasis, ...style.emphasis };
    }
  }

  return result;
}

export default {
  resolveSemanticStyles,
  resolveVibeStyles,
  resolveIntentStyles,
  resolveNarrativeStyles,
  resolveCohesionStyles,
};
