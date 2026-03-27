# Slayer Legend Brasil — Claude Reference

## Stack
- Next.js 14 (App Router), TypeScript, Tailwind CSS v4, shadcn/ui (base-ui)

## Theme
- Dark only — `class="dark"` on `<html>`, colors defined in `:root, .dark {}` in `globals.css`
- Brown-warm palette inspired by the game UI (oklch hue ~55)
- Accent colors: `--primary` red, `--gold` #e8a020, `--teal` #1aafa0
- Sidebar is lighter than the content background — no border between them

## Key components
- `components/ui/app-button.tsx` — **always use this** instead of shadcn Button. Variants: `default`, `outline`, `ghost`. Sizes: `sm`, `md`, `lg`
- `components/layout/Sidebar.tsx` — desktop fixed sidebar, uses `NavLinks` with `align="center"`
- `components/layout/MobileHeader.tsx` — mobile header with Sheet drawer
- `components/layout/NavLinks.tsx` — nav items, accepts `align` and `onNavigate` props
- `lib/providers/data-provider.ts` — data abstraction layer (today: static JSON, future: API)

## Data pattern
Each page/section supports a `?player=slug` query param to show a player's build.
`default` is always the official/recommended build.
Data shape: `{ [slug]: { default: T, [player]: Partial<T> } }`

## Sections
- `/espiritos` — Spirits
- `/familiar` — Familiar
- `/promocoes` — Promotions (with build/player system)

## Conventions
- Commit messages: English, single line, imperative
- No emojis anywhere in code or UI
- No comments in code unless logic is non-obvious
- No Portuguese in code (UI text is Portuguese, code is English)
