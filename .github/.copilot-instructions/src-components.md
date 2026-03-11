# Components Directory Instructions

## Purpose

Reusable UI components that can be used across different pages.

## Guidelines

### Component Creation

- Create paired files: `ComponentName.tsx` + `ComponentName.module.css`
- Use React.FC with typed props
- Keep components focused on single responsibility

### Props Interface

```typescript
interface ComponentNameProps {
  // Define all props with types
  label: string;
  onClick?: () => void;
  disabled?: boolean;
}
```

### Styling

- Always use CSS Modules
- Import: `import styles from './ComponentName.module.css'`
- Use className={styles.className} syntax
- Keep styles scoped and specific

### Best Practices

- No business logic in UI components
- Accept callbacks via props for user interactions
- Provide sensible default props where applicable
- Make components accessible (ARIA labels, semantic HTML)
