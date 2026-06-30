# Lauren ONE — Design Brief (for all page builders)

You are building one page of **Lauren ONE**, a premium product-vision prototype: an "AI Operating System" for an Indian enterprise cybersecurity systems-integrator (Lauren Group, which resells OEM security to Indian banks/conglomerates). Powered by "LIN — Lauren Intelligence Network". It will be shown to a CEO. The bar is **Apple × Linear × Arc × Stripe**: minimal, elegant, premium, dark, lots of whitespace, beautiful typography, subtle shadows, smooth micro-animations.

## Hard rules
- This is **frontend only**. No backend/API. Use the provided mock data only. No `lorem ipsum` — all copy must be realistic.
- The page file lives under `src/app/(app)/<route>/page.tsx`. The app shell (sidebar/topbar) is already provided by the layout — **do NOT** add a sidebar/topbar/page padding wrapper; just render the page content.
- Start interactive files with `"use client";` (needed for framer-motion, hooks, recharts).
- Match the EXISTING aesthetic precisely. Read the real component files for exact prop APIs before using them.
- Keep it on a max width that fits the existing `max-w-[1400px]` main container; use responsive grids.
- Be generous and finished — this single page should make an executive say "we should build this", not "nice UI". Fill it with rich, well-spaced content. Avoid empty/sparse layouts.

## Tech: Next 16 (App Router), React 19, Tailwind v4, framer-motion, lucide-react, recharts.

## Design tokens (Tailwind classes already configured in globals.css)
Colors (use as `bg-*`, `text-*`, `border-*`, with `/NN` opacity e.g. `bg-lin/12`):
- Surfaces: `base` (#08080b page bg), `surface` (#0d0d11), `surface-2` (#131318), `elevated` (#18181f)
- Borders: `line` (subtle), `line-strong`
- Text: `ink` (primary #f6f6f8), `ink-2` (secondary), `ink-3` (muted), `ink-4` (faint)
- Brand: `lin` (#7c6cff), `lin-bright` (#9b8cff), `lin-deep` (#5b4ed6)
- Accents: `cyan` (#34d6f0), `emerald` (#34d399), `amber` (#fbbf24), `rose` (#fb7185), `blue` (#5b9bff)

Utility classes available: `card-surface` (premium card bg+border+shadow), `card-hover` (hover lift), `glass`, `glass-strong`, `text-gradient` (white→grey), `text-gradient-lin` (violet→cyan), `glow-lin`, `ring-lin`, `divider` (horizontal hairline), `dot-grid`, `tnum` (tabular numerals), `aurora-bg`, `grain`, `shimmer`, `no-scrollbar`, `spin-slow`, `caret`.

Typography: Geist Sans (default), Geist Mono via `font-mono`. Use tight tracking on headings (`tracking-tight` / `tracking-[-0.02em]`), uppercase micro-labels with `tracking-[0.14em] text-ink-3`.

## Reusable components (READ THE FILE for exact props before using)
- `@/components/ui/card` → `Card` (props: `className`, `hover?`), `CardHeader`, `CardBody`, `CardTitle`
- `@/components/ui/badge` → `Badge` (props: `tone` = neutral|lin|cyan|emerald|amber|rose|blue, `dot?`)
- `@/components/ui/button` → `Button` (props: `variant` = primary|secondary|ghost|outline, `size` = sm|md|lg)
- `@/components/ui/avatar` → `Avatar` (props: `name`, `size` = sm|md|lg|xl) — auto gradient + initials
- `@/components/ui/score-ring` → `ScoreRing` (props: `value` 0-100, `size?`, `stroke?`, `label?`, `sublabel?`, `tone?` = lin|emerald|amber|rose) — animated circular gauge
- `@/components/ui/progress` → `Progress` (props: `value` 0-100, `tone?`, `height?`)
- `@/components/ui/sparkline` → `Sparkline` (props: `data: number[]`, `width?`, `height?`, `color?`, `fill?`)
- `@/components/ui/icon` → `Icon` (props: `name` = lucide icon name string, plus size/strokeWidth/className) — for dynamic icons; otherwise import lucide icons directly
- `@/components/shared/reveal` → `Reveal` (props: `delay?`, `y?`, `className`), `Stagger`, `StaggerItem` (use Stagger as wrapper, StaggerItem per child for staggered entrance)
- `@/components/shared/page-header` → `PageHeader` (props: `eyebrow?`, `title`, `subtitle?`, `actions?`), `SectionLabel` (props: `icon?`, `children`, `action?`)
- `@/components/brand/logo` → `LinOrb` (props: `size?`), `Wordmark`
- `@/lib/utils` → `cn(...)`, `inr(number)` (formats ₹ Cr/L), `initials(name)`

## Motion guidance
- Use `Reveal`/`Stagger`/`StaggerItem` for section entrances. Keep easing `[0.16, 1, 0.3, 1]`, durations 0.4–0.6s.
- Hover states on cards: use `card-hover` class or framer `whileHover={{ y: -2 }}`.
- ScoreRing/Progress/Sparkline already animate on view.
- Don't overdo it — premium = restrained, smooth, never bouncy/janky.

## Recharts
When using recharts, theme it dark: grid `rgba(255,255,255,0.06)`, axis text `#6e6e7c` 11px, no default backgrounds, rounded bars, gradient fills using the brand colors, custom dark tooltips (bg `#18181f`, border `line-strong`, rounded-xl, small text). Hide cartesian grid verticals. Keep charts clean and minimal.

Build something beautiful.
