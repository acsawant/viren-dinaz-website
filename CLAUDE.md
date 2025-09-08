# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

- `npm run dev` - Start development server with Vite
- `npm run build` - Build the project for production
- `npm run preview` - Preview the production build locally

## Project Architecture

This is a simple Vite-based JavaScript sandbox project with:

- **Entry point**: `src/main.js` - Contains a counter component with interactive buttons
- **HTML template**: `index.html` - WebStorm playground template with counter interface  
- **Static assets**: `public/` directory with SVG icons, fonts (JetBrains family), and CSS
- **Styling**: `/public/style.css` (linked from HTML, not bundled through JS)

The main functionality is a counter component that:
- Wraps values at +/-100 boundaries
- Has buttons for +1, +2, -1, -2 operations
- Currently has a bug where the -2 button is not properly wired up

## Code Style

- Uses Prettier with single quotes, 80 character width, 2-space indentation
- ES6 modules with `type: "module"` in package.json
- Vanilla JavaScript (no frameworks)