# Prompt: Refactor Code

Use this prompt template when refactoring existing code.

## Prompt Template

```
Refactor [component/file/function name] in [file path] to [describe goal].

Current Issues:
- [List current problems]

Refactoring Goals:
- [Improve performance/readability/maintainability]
- [Extract common logic]
- [Apply design patterns]

Constraints:
- Maintain existing functionality
- Keep same external API/props interface
- Follow project conventions
- Update tests if needed
```

## Example: Extract Common Logic

```
Refactor HomePage.tsx and ResultsPage.tsx to extract common API error handling logic.

Current Issues:
- Error handling duplicated in both pages
- Inconsistent error messages

Refactoring Goals:
- Create a custom hook useApiError
- Centralize error message formatting
- Improve error UX consistency

Constraints:
- Maintain existing functionality
- Keep same component interfaces
- Place custom hook in src/hooks/
```

## Example: Improve Component Structure

```
Refactor SkillsDisplay component to improve readability and performance.

Current Issues:
- Component is too large (>200 lines)
- Complex nested rendering
- Re-renders unnecessarily

Refactoring Goals:
- Extract skill item rendering to separate component
- Use React.memo for optimization
- Simplify component structure

Constraints:
- Keep same props interface
- Maintain visual appearance
- Update corresponding tests
```
