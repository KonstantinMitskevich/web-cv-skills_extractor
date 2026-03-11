# CV Skills App

This is a React web application that allows users to upload a CV in PDF format, send it to a locally running API, and display the structured skills extracted from the CV's Skills section.

## Features

- Upload a CV PDF file from your local machine.
- Send the uploaded file to a local API for processing.
- Display the structured skills from the CV on a separate results page.

## Project Structure

```
cv-skills-app
├── .github                              # GitHub-specific files
│   ├── .copilot-instructions            # Path-specific Copilot instructions
│   │   ├── src-components.md            # Guidelines for components directory
│   │   ├── src-pages.md                 # Guidelines for pages directory
│   │   └── src-types.md                 # Guidelines for types directory
│   ├── prompts                          # Reusable prompt templates
│   │   ├── add-feature.md               # Template for adding new features
│   │   ├── create-component.md          # Template for creating components
│   │   ├── create-tests.md              # Template for creating tests
│   │   └── refactor-code.md             # Template for refactoring
│   └── copilot-instructions.md          # Repository-wide Copilot custom instructions
├── public
│   └── index.html                       # Main HTML file for the application
├── src
│   ├── components                       # Reusable components
│   │   ├── FileSelector.tsx             # File selection component
│   │   ├── FileSelector.module.css      # Styles for FileSelector
│   │   ├── SendButton.tsx               # Submit button component
│   │   ├── SendButton.module.css        # Styles for SendButton
│   │   ├── SkillsDisplay.tsx            # Skills display component
│   │   └── SkillsDisplay.module.css     # Styles for SkillsDisplay
│   ├── layouts                          # Layout components for different pages
│   │   ├── MainLayout.tsx               # Layout for main/home page
│   │   └── ResultsLayout.tsx            # Layout for results page
│   ├── pages                            # Page components
│   │   ├── HomePage.tsx                 # Main page with file upload
│   │   ├── HomePage.module.css          # Styles for HomePage
│   │   └── ResultsPage.tsx              # Results display page
│   ├── routes                           # Routing configuration
│   │   └── AppRoutes.tsx                # App routing setup
│   ├── types                            # TypeScript types and interfaces
│   │   └── index.ts                     # Shared type definitions
│   ├── App.tsx                          # Main App component
│   ├── index.tsx                        # Entry point of the React application
│   └── global.d.ts                      # Global type declarations for CSS modules
├── .gitignore                           # Git ignore file
├── package.json                         # npm configuration file
├── tsconfig.json                        # TypeScript configuration file
└── README.md                            # Project documentation
```

### Prompt History (Key Steps)

1. **Project Structure & Setup**
   - _Prompt:_ I need to create a small web application in React.
     Application represents a client where I can choose a CV pdf file from local machine and pass it to API which runs locally and already created, in response I recieve structured skills from CV Skills section. The app should have 2 pages and components, routing and 2 layouts.
     Main page contains choose file btn and btn to send request.
     Second page should show results of API response.
     Give me instruction of steps that I should implement.
   - _Result:_ Directory structure and stepwise plan provided.
2. **Dependency Issues**
   - _Prompt:_ error 'react-scripts' is not recognized as an internal or external command,.
   - _Result:_ Diagnosed missing dependencies, recommended install.
3. **React 18 Upgrade**
   - _Prompt:_ Error with 'react-dom/client'.
   - _Result:_ Advised upgrade to React 18 or revert import.
4. **CORS/Network Issues**
   - _Prompt:_ Failed to fetch/CORS error.
   - _Result:_ Diagnosed CORS/certificate issues, backend config advice.
5. **UI/UX Improvements**
   - _Prompt:_ for HomePage create css in a style which is convinient for job recruiters and user friendly.
   - _Result:_ Created modern CSS modules for components.
6. **TypeScript & CSS Modules**
   - _Prompt:_ TypeScript error for CSS modules.
   - _Result:_ Advised to add global.d.ts for CSS modules.
7. **Component Logic**
   - _Prompt:_ Disable SendButton until file selected.
   - _Result:_ Updated SendButton to accept disabled prop.

### Tools/Models/Copilot Used

- Copilot Chat GPT-5
- Copilot Agent GPT-5

### Insights and Recommendations

- Start with architecture prompts for smoother implementation.
- Use incremental prompts for features and files.

### Which Prompts Did Not Work, and Why?

- Prompts that were too vague or broad (e.g., "fix the error" without specifying the error message) did not yield useful results. Copilot needs specific context to provide targeted solutions.
- Requests for large, multi-file changes in a single prompt sometimes led to incomplete or incorrect code. Breaking tasks into smaller, focused prompts worked better.

### Prompting Patterns That Gave Best Results

- Asking for directory structure and component breakdown first provided a solid foundation and reduced refactoring.
- Requesting code or features one file/component at a time led to more accurate and maintainable results.

---

## GitHub Copilot Custom Instructions

This project includes comprehensive GitHub Copilot custom instructions to help you work more effectively:

### 📋 [Repository-Wide Custom Instructions](.github/copilot-instructions.md)

Complete coding standards, best practices, and project context including:

- Tech stack (React 18, TypeScript, CSS Modules)
- TypeScript and React patterns
- Component structure and naming conventions
- File organization guidelines
- State management approach
- Development best practices

### 📁 Path-Specific Custom Instructions

Targeted guidelines for different parts of the codebase:

- **[Components](.github/.copilot-instructions/src-components.md)** - Creating and styling reusable UI components
- **[Pages](.github/.copilot-instructions/src-pages.md)** - Building page-level components and routing
- **[Types](.github/.copilot-instructions/src-types.md)** - Organizing TypeScript type definitions

### 💡 Prompt Templates

Reusable prompt templates for common development tasks:

- **[Create Component](.github/prompts/create-component.md)** - Template for creating new components
- **[Create Tests](.github/prompts/create-tests.md)** - Template for writing comprehensive tests
- **[Add Feature](.github/prompts/add-feature.md)** - Template for adding new features
- **[Refactor Code](.github/prompts/refactor-code.md)** - Template for refactoring existing code

---

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view in browser.

### Build

```bash
npm run build
```

### API Configuration

Ensure your local API is running at `http://localhost:5128/extract-skills` and accepts POST requests with PDF files.
