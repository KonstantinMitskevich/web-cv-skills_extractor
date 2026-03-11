# Prompt: Create Tests

Use this prompt template to generate comprehensive tests for components or pages.

## Prompt Template

```
Create tests for [ComponentName/PageName] located in [file path].

Test Coverage Requirements:
- Component rendering
- Props validation
- User interactions (clicks, inputs, etc.)
- State changes
- API calls (if applicable)
- Edge cases and error handling

Use:
- React Testing Library (@testing-library/react)
- Jest for assertions
- Mock external dependencies (API calls, router, etc.)

Follow testing best practices:
- Test behavior, not implementation
- Use descriptive test names
- Group related tests with describe blocks
- Mock only what's necessary
```

## Example for Component

```
Create tests for FileSelector component located in src/components/FileSelector.tsx.

Test Coverage Requirements:
- Renders file input correctly
- Displays selected file name
- Calls onFileSelect callback when file is selected
- Handles no file selected state
- Accepts only PDF files

Use React Testing Library and Jest. Follow testing best practices.
```

## Example for Page

```
Create tests for HomePage located in src/pages/HomePage.tsx.

Test Coverage Requirements:
- Page renders with FileSelector and SendButton
- SendButton is disabled when no file selected
- SendButton is enabled when file is selected
- API call is made when SendButton is clicked
- Navigation to results page on success
- Error handling on API failure

Mock:
- API calls
- React Router navigation

Use React Testing Library and Jest.
```

## Tips for Better Test Prompts

1. **Be specific** about what to test
2. **List edge cases** you want covered
3. **Specify mocking** requirements
4. **Mention test data** if needed
5. **Request specific scenarios** (success, error, loading states)
