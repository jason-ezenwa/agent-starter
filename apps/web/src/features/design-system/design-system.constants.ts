import { APP_CONFIG } from '@agent-app/contracts'

export const SPECIMEN_CHOICES = [
  { value: 'email', label: 'Email' },
  { value: 'chat', label: 'Chat' },
  { value: 'call', label: 'Call' },
] as const

export const SPECIMEN_COUNTRIES = [
  { value: 'GH', label: 'Ghana' },
  { value: 'KE', label: 'Kenya' },
  { value: 'NG', label: 'Nigeria' },
  { value: 'ZA', label: 'South Africa' },
  { value: 'GB', label: 'United Kingdom' },
  { value: 'US', label: 'United States' },
] as const

export const variants = ['primary', 'secondary', 'ghost', 'destructive', 'link', 'brand'] as const

export const sizes = ['sm', 'default', 'touch', 'lg', 'xl'] as const

export const iconSizes = ['icon-sm', 'icon', 'icon-lg', 'icon-touch', 'icon-float'] as const

export const palettes = [
  {
    name: 'Surfaces, back to front',
    steps: [
      { name: 'plaster', swatch: 'bg-(--plaster)' },
      { name: 'panel', swatch: 'bg-(--panel)' },
      { name: 'paper', swatch: 'bg-(--paper)' },
      { name: 'page', swatch: 'bg-(--page)' },
    ],
  },
  {
    name: 'Lines and ink',
    steps: [
      { name: 'line-soft', swatch: 'bg-(--line-soft)' },
      { name: 'line', swatch: 'bg-(--line)' },
      { name: 'line-strong', swatch: 'bg-(--line-strong)' },
      { name: 'ink-faint', swatch: 'bg-(--ink-faint)' },
      { name: 'ink-muted', swatch: 'bg-(--ink-muted)' },
      { name: 'ink', swatch: 'bg-(--ink)' },
    ],
  },
  {
    name: 'Brand, from brand.css',
    steps: [
      { name: 'brand-primary', swatch: 'bg-(--brand-primary)' },
      { name: 'brand-primary-hover', swatch: 'bg-(--brand-primary-hover)' },
      { name: 'brand-secondary', swatch: 'bg-(--brand-secondary)' },
      { name: 'brand-secondary-tint', swatch: 'bg-(--brand-secondary-tint)' },
    ],
  },
  {
    name: 'Status',
    steps: [{ name: 'ochre-dark', swatch: 'bg-(--ochre-dark)' }],
  },
  {
    name: 'Signals',
    steps: [
      { name: 'leaf', swatch: 'bg-(--leaf)' },
      { name: 'leaf-soft', swatch: 'bg-(--leaf-soft)' },
      { name: 'leaf-ink', swatch: 'bg-(--leaf-ink)' },
      { name: 'amber', swatch: 'bg-(--amber)' },
      { name: 'amber-soft', swatch: 'bg-(--amber-soft)' },
      { name: 'amber-ink', swatch: 'bg-(--amber-ink)' },
      { name: 'rose', swatch: 'bg-(--rose)' },
      { name: 'rose-soft', swatch: 'bg-(--rose-soft)' },
      { name: 'rose-ink', swatch: 'bg-(--rose-ink)' },
    ],
  },
]

export const semanticTokens = [
  { name: 'background', swatch: 'bg-background text-foreground' },
  { name: 'panel', swatch: 'bg-panel text-foreground' },
  { name: 'card', swatch: 'bg-card text-card-foreground' },
  { name: 'sheet', swatch: 'bg-sheet text-foreground' },
  { name: 'muted', swatch: 'bg-muted text-muted-foreground' },
  { name: 'accent', swatch: 'bg-accent text-accent-foreground' },
  { name: 'primary', swatch: 'bg-primary text-primary-foreground' },
  { name: 'primary-hover', swatch: 'bg-primary-hover text-primary-foreground' },
  { name: 'secondary', swatch: 'bg-secondary text-secondary-foreground' },
  { name: 'brand', swatch: 'bg-brand text-brand-foreground' },
  { name: 'brand-tint', swatch: 'bg-brand-tint text-brand' },
  { name: 'status-ready', swatch: 'bg-status-ready text-status-ready-foreground' },
  { name: 'status-working', swatch: 'bg-status-working text-status-working-foreground' },
  { name: 'success-tint', swatch: 'bg-success-tint text-success-ink' },
  { name: 'warning-tint', swatch: 'bg-warning-tint text-warning-ink' },
  { name: 'destructive-tint', swatch: 'bg-destructive-tint text-destructive-ink' },
  { name: 'border', swatch: 'bg-border text-foreground' },
  { name: 'border-strong', swatch: 'bg-border-strong text-foreground' },
  { name: 'ring', swatch: 'bg-ring text-primary-foreground' },
]

export const signals = [
  { name: 'success', dot: 'bg-success' },
  { name: 'warning', dot: 'bg-warning' },
  { name: 'destructive', dot: 'bg-destructive' },
]

export const alertVariants = ['default', 'success', 'warning', 'destructive'] as const

export const badgeVariants = ['ready', 'working', 'neutral', 'brand'] as const

export const roles = [
  { role: 'text-hero', spec: '34 / 36 · -3% → 60 from md → 76 from xl · 600 · -4% · landing page only', sample: `${APP_CONFIG.tagline}.` },
  { role: 'text-lede', spec: '16 / 24 → 18 / 28 from md · landing page', sample: 'An agent that works through it with you.' },
  { role: 'text-section', spec: '22 / 28 → 24 / 30 from md · 600 · -2% · landing page', sample: 'Start your first session.' },
  { role: 'text-title', spec: '26 / 32 · 600 · -2% · single-action screens', sample: 'New session' },
  { role: 'text-question', spec: '16 / 23 · 500', sample: 'What should we work on first?' },
  { role: 'text-reading', spec: '15 / 24', sample: 'Here is what I found, and what I would do next.' },
  { role: 'text-reading-strong', spec: '15 / 24 · 500', sample: 'Here is what I found.' },
  { role: 'text-ui', spec: '14 / 20', sample: 'Planning notes' },
  { role: 'text-ui-strong', spec: '14 / 20 · 500', sample: 'Notes' },
  { role: 'text-small', spec: '13 / 18', sample: 'Sessions' },
  { role: 'text-small-strong', spec: '13 / 18 · 500', sample: 'Recent sessions' },
  { role: 'text-caption', spec: '12 / 16', sample: '3 of 10 sessions used this month' },
  { role: 'text-tab', spec: '12.5 / 18', sample: 'Notes' },
  { role: 'text-tile', spec: '14 / 20 · 600 · -2%', sample: '86' },
  { role: 'text-label', spec: '11.5 / 16 · mono', sample: '22 Nov · v3' },
  { role: 'text-pill', spec: '11 / 20 · mono', sample: 'Ready' },
  { role: 'text-wordmark', spec: '15 / 20 · 600 · -1%', sample: APP_CONFIG.name },
  { role: 'text-field', spec: '16 / 22 on phones, 15 / 24 from md', sample: 'Write a message' },
  { role: 'text-doc-title', spec: '17 / 22 · 600 · -1% · documents and output panels', sample: 'Session summary' },
  { role: 'text-doc-body', spec: '13 / 19', sample: 'The points that came up, in the order they came up.' },
  { role: 'text-doc-caps', spec: '11 / 14 · 600 · 6% · caps', sample: 'Next steps' },
]
