/**
 * Matcha Oat — Tailwind preset.
 * Every color/font resolves to a CSS custom property from tokens.css, so
 * tokens.css remains the single source of truth even for Tailwind utilities.
 *
 * Usage (consumer tailwind.config.js, ESM):
 *   import matchaOat from "matcha-oat-design-system/tailwind-preset";
 *   export default { presets: [matchaOat], content: [...] };
 * and once globally:  import "matcha-oat-design-system/tokens.css"; import "matcha-oat-design-system/fonts.css";
 *
 * Note: colors resolve to opaque var(--…) values, so Tailwind opacity modifiers
 * (bg-oat/50, text-ink/80) do NOT work — use color-mix() in CSS if you need alpha.
 * fontFamily values are strings (not arrays) on purpose: each var(--…) already
 * holds the full font stack from tokens.css, so Tailwind passes it through verbatim.
 */
export default {
  theme: {
    extend: {
      colors: {
        oat: "var(--oat)",
        paper: "var(--paper)",
        ink: { DEFAULT: "var(--ink)", 2: "var(--ink-2)" },
        muted: "var(--muted)",
        line: { DEFAULT: "var(--line)", 2: "var(--line-2)" },
        matcha: {
          DEFAULT: "var(--matcha)",
          deep: "var(--matcha-deep)",
          tint: "var(--matcha-tint)",
          "tint-border": "var(--matcha-tint-border)",
        },
        yolk: {
          DEFAULT: "var(--yolk)",
          deep: "var(--yolk-deep)",
          tint: "var(--yolk-tint)",
          "tint-text": "var(--yolk-tint-text)",
        },
        term: {
          bg: "var(--term-bg)",
          bar: "var(--term-bar)",
          line: "var(--term-line)",
          text: "var(--term-text)",
        },
        // Semantic status (pass/fail/na/needs-investigation)
        ok: { DEFAULT: "var(--ok)", bg: "var(--ok-bg)", border: "var(--ok-border)" },
        bad: { DEFAULT: "var(--bad)", bg: "var(--bad-bg)", border: "var(--bad-border)" },
        warn: { DEFAULT: "var(--warn)", bg: "var(--warn-bg)", border: "var(--warn-border)" },
        neutral: { DEFAULT: "var(--neutral)", bg: "var(--neutral-bg)", border: "var(--neutral-border)" },
      },
      fontFamily: {
        serif: "var(--serif)",
        sans: "var(--sans)",
        mono: "var(--mono)",
        script: "var(--script)",
      },
      borderRadius: {
        sm: "var(--r-sm)", md: "var(--r-md)", lg: "var(--r-lg)",
        xl: "var(--r-xl)", pill: "var(--r-pill)",
      },
      boxShadow: {
        card: "var(--shadow-card)", portrait: "var(--shadow-portrait)", badge: "var(--shadow-badge)",
      },
      maxWidth: { content: "var(--maxw)" },
      transitionDuration: {
        color: "var(--dur-color)", base: "var(--dur-base)",
        row: "var(--dur-row)", ul: "var(--dur-ul)",
      },
    },
  },
};
