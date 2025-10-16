# Axe Throwing Scoreboard Codebase Overview

## Purpose and High-Level Flow
- Single-page React application for tracking axe-throwing match scores.
- Landing page lets player navigate to setup form, which stores player name in `localStorage` and routes to scoreboard.
- Scoreboard page renders score grid and handles score submissions via custom hook.

## Architecture & Routing
- Vite + React 19 + TypeScript project located in `frontend/`.
- `src/app/Router.ts` defines browser router with base layout and nested routes for home, setup, and scoreboard pages.
- `BaseLayout` renders a `Navbar` with navigation links and an `Outlet` for page content.

## State & Logic
- `useScore` hook manages score array (10 turns), turn tracking, and validates radio input values with Zod before updating state. Disables submit button when turns complete.
- Player name persisted via `localStorage` (read in `Board` and `StartGameForm`).

## UI Composition
- Uses Tailwind CSS (imported via Tailwind v4 plugin) with Shadcn UI primitives (`Button`, `Input`, `Form` helpers) for consistent styling.
- `PlayerScore` composes grid of `Cell` buttons showing per-turn scores and total, along with form for submitting next score.

## Tooling & Conventions
- Strict TypeScript settings (`strict`, `noUnusedLocals`, etc.) and ESLint configuration with React Hooks plugin.
- Path alias `@` resolves to `src/` via Vite and TS configs.
- Styling utilities rely on `cn` helper combining `clsx` and `tailwind-merge`.

## Additional Notes
- Current implementation assumes a single player (player one) and uses alerts for missing name validation.
- Tailwind styles defined in `index.css` and component-specific classes (`submitBtn` in `App.css`).
- Form validation error feedback currently logged to console without user-facing messages.
