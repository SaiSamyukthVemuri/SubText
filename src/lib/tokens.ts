// Subtext Design Tokens
// Brand: dark-first, amber accent, charcoal base
// Typography: Space Grotesk (headings) + DM Sans (body)
// No Inter, no Arial, no pure black, no pure gray

export const colors = {
  primary: '#1C1C1E',
  accent: '#E8A838',
  accentHover: '#D4962F',
  accentMuted: 'rgba(232, 168, 56, 0.15)',
  accentBorder: 'rgba(232, 168, 56, 0.4)',
  background: '#0A0A0C',
  surface: '#141416',
  surfaceHover: '#1A1A1D',
  surfaceBorder: '#2A2A2E',
  text: '#E8E8EC',
  textMuted: '#8A8A8E',
  textSubtle: '#5A5A5E',
  white: '#F5F5F7',
  success: '#34C759',
  warning: '#E8A838',
  danger: '#E84838',
  dangerMuted: 'rgba(232, 72, 56, 0.15)',
  successMuted: 'rgba(52, 199, 89, 0.15)',
} as const

export const typography = {
  heading: "'Space Grotesk', sans-serif",
  body: "'DM Sans', sans-serif",
} as const

export const radii = {
  sm: '6px',
  default: '8px',
  md: '10px',
  card: '12px',
  hero: '16px',
  full: '9999px',
} as const

export const spacing = {
  1: '4px',
  2: '8px',
  3: '12px',
  4: '16px',
  6: '24px',
  8: '32px',
  12: '48px',
  16: '64px',
  24: '96px',
  32: '128px',
} as const

export const transitions = {
  fast: '150ms cubic-bezier(0.25, 0.1, 0.25, 1)',
  default: '250ms cubic-bezier(0.25, 0.1, 0.25, 1)',
  slow: '400ms cubic-bezier(0.25, 0.1, 0.25, 1)',
  spring: '500ms cubic-bezier(0.34, 1.56, 0.64, 1)',
} as const

export const shadows = {
  sm: '0 2px 8px rgba(0, 0, 0, 0.3)',
  md: '0 4px 16px rgba(0, 0, 0, 0.4)',
  lg: '0 8px 32px rgba(0, 0, 0, 0.5)',
  glow: '0 0 24px rgba(232, 168, 56, 0.15)',
} as const
