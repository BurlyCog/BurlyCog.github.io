# Interaction State Machine

The current interaction model is implemented in `app/components/SystemShell.tsx`.

## Core states

- Navigation: current route identifies the active section.
- Card: none, hovered, focused/expanded.
- Command: idle or focused search field.
- Rail: free horizontal browsing or vertically scrolling within an expanded card.
- Mobile: menu open/closed, card active/inactive, painting fullscreen/normal.
- Theme: light/dark, persisted in local storage.

## Important rules

- One card can be focused/expanded at a time.
- The expanded card owns vertical scrolling while active.
- The horizontal rail handles browsing when no card is expanded.
- Command search considers all cards and routes to the matching card.
- Filters only apply to the current section's visible card rail.
- Route changes reset transient card interaction state.
- Card and section order follow array order in `content/sections.ts`.
