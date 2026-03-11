# Types Directory Instructions

## Purpose

Centralized TypeScript type definitions and interfaces.

## Guidelines

### Type Organization

- Define all shared types in `index.ts`
- Group related types together
- Export all types for use across the app

### Naming Conventions

- Use PascalCase for interfaces and types
- Suffix interfaces with descriptive names (e.g., `SkillData`, `ApiResponse`)
- Use singular names for single entities, plural for arrays

### Type Definitions

```typescript
// API response types
export interface ApiResponse {
  // ...
}

// Domain models
export interface Skill {
  // ...
}

// Component prop types (when shared)
export interface CommonButtonProps {
  // ...
}
```

### Best Practices

- Avoid `any` type
- Use strict typing
- Document complex types with comments
- Keep types DRY (Don't Repeat Yourself)
