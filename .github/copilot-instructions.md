# Copilot Instructions for chai-aur-react

## Project Overview
This is a React learning/practice project built with Create React App (CRA). The project is located in the `react-world/` directory and uses React 19.2.0 with React Router-ready structure. This is an early-stage educational project focused on React fundamentals.

## Architecture & Key Files

### Root Entry Point
- **`react-world/public/index.html`** - HTML template with `<div id="root"></div>` mount point
- **`react-world/src/index.js`** - React app initialization using `ReactDOM.createRoot()` (React 18+ API)
- **`react-world/src/App.js`** - Main app component (currently a simple functional component)

### Styling
- **`react-world/src/index.css`** - Global styles
- **`react-world/src/App.css`** - Component-scoped styles using CSS modules pattern (`.App`, `.App-header`, `.App-link`, `.App-logo`)
- CSS naming follows BEM-like convention with class names prefixed by component (e.g., `.App-logo`, `.App-header`)

### Testing & Setup
- **`react-world/src/setupTests.js`** - Jest/Testing Library configuration (imports `@testing-library/jest-dom`)
- **`react-world/src/App.test.js`** - Example test using `render()` and `screen` queries
- Tests use React Testing Library with `screen.getByText()` pattern for component queries

## Development Workflow

### Commands
```bash
npm run start    # Start dev server (port 3000 by default)
npm run build    # Production build
npm run test     # Run Jest tests in watch mode
npm run eject    # One-way operation to expose CRA config (avoid unless necessary)
```

### Common Issues
- Dev server exit code 1 suggests dependency or configuration issues
- Clear node_modules and reinstall if experiencing build failures: `rm -r node_modules; npm install`

## Code Patterns & Conventions

### React Components
- Use **functional components** (App.js is a functional component)
- Components are default-exported (e.g., `export default App`)
- Single component per file (standard practice in this project)

### Testing
- Use **React Testing Library** (`@testing-library/react`) for component tests
- Query elements using semantic queries: `screen.getByText()` (not querySelector)
- Follow `render()` → `screen.query()` → `expect()` pattern

### Styling
- Import CSS files directly in JS components (`import './App.css'`)
- Use className for styling (not HTML class attribute)
- Media queries for responsive design are in CSS files

## Key Dependencies
- **react@19.2.0** - Core React library
- **react-scripts@5.0.1** - Create React App build tool (abstracts webpack/babel)
- **@testing-library/react@16.3.0** - Component testing utilities
- **@testing-library/jest-dom@6.9.1** - Custom Jest matchers for DOM assertions

## Important Notes
- This is a **monorepo-like structure** with the actual app in `react-world/` subdirectory
- **ESLint config** extends `react-app` preset (defined in package.json)
- **StrictMode** enabled in React 19 - may cause side effects to run twice in development
- Project uses **Create React App** defaults - file structure should follow CRA conventions

## When Adding Features
1. New components go in `src/` directory with co-located CSS files
2. Update tests in parallel (`ComponentName.test.js`)
3. Import CSS and export components as default exports
4. Use functional components with hooks (React 19 compatible)
