# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a creative coding starter template built with React 19, TypeScript, Vite, and Tailwind CSS. It includes Tweakpane for interactive parameter controls and is designed for interactive experiments, data visualizations, and creative coding projects.

## Commands

```bash
pnpm dev          # Start development server with HMR
pnpm build        # TypeScript compile + Vite production build
pnpm lint         # ESLint check
pnpm lint:fix     # ESLint auto-fix
pnpm type-check   # TypeScript strict checking (no emit)
pnpm format       # Prettier formatting
pnpm preview      # Preview production build
```

Full validation: `pnpm lint:fix && pnpm type-check && pnpm format && pnpm build`

## Architecture

### Source Structure

- `src/main.tsx` - React DOM entry point with StrictMode
- `src/App.tsx` - Main app component (routes to Demo or custom code)
- `src/components/` - Reusable UI: `Background.tsx` (themed dot-grid background), `TweakpanePanel.tsx` (Tweakpane wrapper)
- `src/lib/` - Utilities: `utils.ts` (cn() for class merging, withViewTransition()), `theme.ts` (theme color helpers)
- `src/demo/` - **Removable example** - delete when starting new project

### Key Patterns

**Path Alias:** `@/*` maps to `./src/*`

**Class Merging:** Use `cn()` from `@/lib/utils` for Tailwind class composition:
```typescript
import { cn } from "@/lib/utils";
cn("base-class", conditional && "applied-class", "override-class")
```

**View Transitions:** Use `withViewTransition()` for smooth state changes with browser fallback.

**Tweakpane:** The `TweakpanePanel` component manages lifecycle. Pass an `onInit` callback to configure controls.

**Theming:** Use functions from `@/lib/theme` for theme-aware colors. Background component handles light/dark variants.

## Code Style

- TypeScript strict mode enabled
- Prettier: 2 spaces, semicolons, double quotes, trailing commas (ES5)
- React: Functional components with hooks only
- Use `useRef` for imperative DOM/third-party library management
- Use `useCallback` to prevent unnecessary re-renders
