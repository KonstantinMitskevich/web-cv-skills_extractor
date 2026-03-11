# CV Skills App - Copilot Instructions

## Tech Stack

- **Framework**: React 18 with TypeScript
- **Routing**: React Router DOM v5
- **Styling**: CSS Modules
- **Build Tool**: react-scripts

## Code Style Guidelines

### TypeScript

- Use functional components with TypeScript
- Define types/interfaces in `src/types/index.ts` for shared types
- Use proper typing, avoid `any`
- Use React.FC for functional components

### Component Structure

- One component per file
- Colocate CSS modules with components: `ComponentName.tsx` + `ComponentName.module.css`
- Export default for components
- Use named imports for utilities and types

### CSS Modules

- Use CSS Modules for all styling
- Import styles as: `import styles from './Component.module.css'`
- Use semantic class names
- Ensure global type declaration exists in `src/global.d.ts`

### File Naming

- Components: PascalCase (e.g., `FileSelector.tsx`)
- CSS Modules: PascalCase with `.module.css` (e.g., `FileSelector.module.css`)
- Types: lowercase with index (e.g., `types/index.ts`)
- Pages: PascalCase with Page suffix (e.g., `HomePage.tsx`)

## Project Architecture

### Folder Structure

- `/src/components` - Reusable UI components
- `/src/pages` - Page-level components
- `/src/layouts` - Layout wrappers
- `/src/routes` - Routing configuration
- `/src/types` - TypeScript type definitions

### State Management

- Use React hooks (useState, useEffect) for local state
- Pass props down for component communication
- Use React Router for navigation state

## API Integration

- Local API endpoint for CV processing
- Handle CORS appropriately
- Implement proper error handling for network requests

## Development Practices

- Keep components small and focused
- Separate concerns (UI, logic, types)
- Write clean, self-documenting code
- Handle edge cases and errors gracefully
