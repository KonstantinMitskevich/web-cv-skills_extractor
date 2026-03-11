# Unit Tests

Comprehensive unit tests for CV Skills App components, pages, and layouts.

## Test Structure

```
tests/unit-tests/
├── components/          # Component tests
│   ├── FileSelector.test.tsx
│   ├── SendButton.test.tsx
│   └── SkillsDisplay.test.tsx
├── pages/              # Page tests
│   ├── HomePage.test.tsx
│   └── ResultsPage.test.tsx
└── layouts/            # Layout tests
    ├── MainLayout.test.tsx
    └── ResultsLayout.test.tsx
```

## Prerequisites

Install testing dependencies:

```bash
npm install --save-dev @testing-library/react @testing-library/jest-dom @testing-library/user-event
npm install --save-dev @types/jest
```

## Running Tests

Run all tests:

```bash
npm test
```

Run tests in watch mode:

```bash
npm test -- --watch
```

Run tests with coverage:

```bash
npm test -- --coverage
```

Run specific test file:

```bash
npm test FileSelector.test.tsx
```

Run tests in specific directory:

```bash
npm test -- tests/unit-tests/components
```

## Test Coverage

### Components

- **FileSelector** - File upload component
  - File selection and deselection
  - PDF file type validation
  - Callback functionality
  - Edge cases

- **SendButton** - Submit button
  - Enabled/disabled states
  - Click handlers
  - Props validation

- **SkillsDisplay** - Skills list display
  - Rendering skills list
  - Empty state handling
  - Special characters support
  - Order preservation

### Pages

- **HomePage** - Main upload page
  - Component integration
  - State management
  - API integration
  - Navigation
  - Error handling

- **ResultsPage** - Results display
  - Skills rendering from router state
  - Empty state handling
  - Layout integration

### Layouts

- **MainLayout** - Main page wrapper
  - Header/footer rendering
  - Children composition
  - Semantic HTML

- **ResultsLayout** - Results page wrapper
  - Footer rendering
  - Children composition
  - No header design

## Testing Tools

- **React Testing Library** - Component testing
- **Jest** - Test runner and assertions
- **@testing-library/user-event** - User interaction simulation
- **history** - Router testing utilities

## Best Practices

1. **Test behavior, not implementation**
2. **Use descriptive test names**
3. **Group related tests with describe blocks**
4. **Mock external dependencies (API, router)**
5. **Test edge cases and error states**
6. **Keep tests isolated and independent**

## Common Commands

```bash
# Verbose output
npm test -- --verbose

# Run changed files only
npm test -- --onlyChanged

# Run with specific pattern
npm test -- --testNamePattern="should render"

# Clear cache
npm test -- --clearCache
```

## Troubleshooting

### Tests not found

Ensure tests are in the correct directory and have `.test.tsx` extension.

### Module import errors

Check that paths in imports match the actual file structure:

```typescript
import Component from "../../../src/components/Component";
```

### Mock setup issues

Ensure global mocks (like fetch) are properly cleared in `beforeEach`:

```typescript
beforeEach(() => {
  (global.fetch as jest.Mock).mockClear();
});
```

## Next Steps

- Add integration tests for complete user flows
- Add E2E tests with Cypress or Playwright
- Set up CI/CD pipeline
- Configure coverage thresholds
- Add visual regression tests
