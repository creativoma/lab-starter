# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.0.2] - 2025-12-28

### Added

- CLAUDE.md for Claude Code AI assistant guidance

## [0.0.1] - 2025-12-25

### Added

- Initial project setup with Vite 7.3, React 19.2, and TypeScript 5.9
- Tailwind CSS v4.1 integration with Vite plugin
- Tweakpane 4.0 for interactive parameter controls
- Reusable components:
  - `Background.tsx` - Dot grid background with theme support
  - `TweakpanePanel.tsx` - Generic wrapper for Tweakpane controls
- Utility functions:
  - `cn()` - Tailwind class merging with conflict resolution
  - `withViewTransition()` - View Transitions API wrapper
- Demo application showcasing starter capabilities:
  - `DemoApp.tsx` - Main demo component
  - `useDemoControls.ts` - Tweakpane configuration hook
  - Demo constants and utilities
- Development tooling:
  - ESLint 9 with React and TypeScript plugins
  - Prettier 3.7 for code formatting
  - EditorConfig for consistent code style
  - `.nvmrc` for Node.js version management
- GitHub templates:
  - Issue templates
  - Pull request template
- Documentation:
  - Comprehensive README with usage examples
  - CONTRIBUTING.md with contribution guidelines
  - LICENSE file
- Build scripts:
  - `dev` - Development server
  - `build` - Production build
  - `lint` - Code linting
  - `lint:fix` - Auto-fix linting issues
  - `type-check` - TypeScript type checking
  - `format` - Code formatting
  - `preview` - Preview production build
  - `prePublishOnly` - Pre-publish validation

### Tech Stack

- React 19.2.3
- TypeScript 5.9.3
- Vite 7.3.0
- Tailwind CSS 4.1.18
- Tweakpane 4.0.5
- ESLint 9.39.2
- Prettier 3.7.4
