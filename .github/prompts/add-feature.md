# Prompt: Add New Feature

Use this prompt template when adding a new feature to the application.

## Prompt Template

```
Add a new feature to [describe where: application/specific page/component] that allows users to [describe functionality].

Feature Requirements:
- [Requirement 1]
- [Requirement 2]
- [Requirement 3]

Implementation Details:
- Create/modify components: [list components]
- Add types in src/types/index.ts if needed
- Update routing if new pages required
- Style should match existing design

User Flow:
1. [Step 1]
2. [Step 2]
3. [Step 3]

Follow project conventions for TypeScript, CSS Modules, and component structure.
```

## Example

```
Add a new feature to the application that allows users to save processed CV results to local storage.

Feature Requirements:
- Add "Save Results" button on ResultsPage
- Store skills data in localStorage
- Add "Recent Results" section on HomePage
- Show last 5 processed CVs
- Allow users to click and view saved results

Implementation Details:
- Create SaveButton component in src/components/
- Create RecentResults component in src/components/
- Add types for saved results in src/types/index.ts
- Update HomePage to display recent results
- Update ResultsPage to include save functionality

User Flow:
1. User processes CV and views results
2. User clicks "Save Results" button
3. Results are saved with timestamp
4. HomePage shows saved results in list
5. User can click to view previously saved results

Follow project conventions for TypeScript, CSS Modules, and component structure.
```
