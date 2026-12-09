# Component Map

## Current structure

```text
app/
  layout.tsx
  page.tsx
  [section]/
    page.tsx
  components/
    SystemShell.tsx
  lib/
    queries.ts
  types.ts
content/
  sections.ts
public/
  images/
  audio/
```

## Responsibilities

- `content/sections.ts`: single source of truth for portfolio sections and cards.
- `app/lib/queries.ts`: small adapter that converts nested content into the flat card/section shape consumed by the interface.
- `app/types.ts`: UI-facing types.
- `app/components/SystemShell.tsx`: navigation, card rail, search, filtering, theme, and responsive interactions.
- `app/globals.css`: visual system.

## Data flow

```text
content/sections.ts
  -> app/lib/queries.ts
  -> app/layout.tsx
  -> SystemShell
  -> sidebar / card rail / search
```

There are no runtime database requests. Content is bundled at build time.
