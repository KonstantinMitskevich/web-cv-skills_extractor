# Pages Directory Instructions

## Purpose

Top-level page components that correspond to routes.

## Guidelines

### Page Structure

- Use appropriate Layout wrapper (MainLayout or ResultsLayout)
- Compose pages from components in `/src/components`
- Handle page-level state and side effects
- Implement routing logic and navigation

### Naming Convention

- Always suffix with "Page": `HomePage.tsx`, `ResultsPage.tsx`
- Include corresponding CSS module: `PageName.module.css`

### State Management

- Manage page-level state with useState/useEffect
- Use React Router hooks for navigation (useHistory, useLocation)
- Pass state between routes via state prop or URL params

### Best Practices

- Keep business logic in pages, not in components
- Handle API calls at page level
- Implement loading and error states
- Use layouts for consistent page structure
