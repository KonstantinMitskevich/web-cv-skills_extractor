# CV Skills App

This is a React web application that allows users to upload a CV in PDF format, send it to a locally running API, and display the structured skills extracted from the CV's Skills section.

## Features

- Upload a CV PDF file from your local machine.
- Send the uploaded file to a local API for processing.
- Display the structured skills from the CV on a separate results page.

## Project Structure

```
cv-skills-app
├── public
│   └── index.html          # Main HTML file for the application
├── src
│   ├── components          # Reusable components
│   │   ├── FileSelector.tsx
│   │   ├── SendButton.tsx
│   │   ├── ShowResultsButton.tsx
│   │   └── SkillsDisplay.tsx
│   ├── layouts             # Layout components for different pages
│   │   ├── MainLayout.tsx
│   │   └── ResultsLayout.tsx
│   ├── pages               # Page components
│   │   ├── HomePage.tsx
│   │   └── ResultsPage.tsx
│   ├── routes              # Routing configuration
│   │   └── AppRoutes.tsx
│   ├── App.tsx             # Main App component
│   ├── index.tsx           # Entry point of the React application
│   └── types               # TypeScript types and interfaces
│       └── index.ts
├── package.json            # npm configuration file
├── tsconfig.json           # TypeScript configuration file
└── README.md               # Project documentation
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
