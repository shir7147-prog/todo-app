# Product Requirements Document (PRD) for Todo App


## Project Overview

This project involves building a complete Todo App using React 19, created with Vite, and written in JavaScript (not TypeScript). The app will demonstrate mastery of React basics including components, state management, props, events, and browser data persistence. The code must be clear, clean, and fully explainable during a project review.

## Functional Requirements

### 1. Task Management
- **Add a new task**: Users can add a new task with a text description.
- **Toggle completion**: Users can mark a task as completed or incomplete.
- **Edit task description**: Users can edit the description of an existing task.
- **Delete a task**: Users can remove a task from the list.
- **Unique identifiers**: Each task must have a unique identifier (id).

### 2. Filtering
- **Show all tasks**: Display all tasks regardless of status.
- **Show only active tasks**: Display only incomplete tasks.
- **Show only completed tasks**: Display only completed tasks.
- **Visual filter indication**: The currently active filter must be visually highlighted.

### 3. Data Persistence
- **LocalStorage saving**: Tasks must be saved in the browser's localStorage.
- **Automatic restoration**: Tasks should be automatically restored when the application loads.

### 4. Task Counter
- **Active tasks count**: Display the number of remaining active (incomplete) tasks.

## Technical Requirements

- **React Hooks only**: Use only React Hooks (useState, useEffect) for state management.
- **No external libraries**: No use of external state management libraries (Redux, Zustand, etc.) or routing libraries.
- **Data flow**: Props flow downwards, events flow upwards.
- **No console errors/warnings**: Ensure no errors or warnings appear in the browser console.
- **Naming conventions**: Use meaningful variable and component names.
- **Immutable updates**: All state updates must be immutable.

## Component Architecture

The application must include at least 4 significant components with clear separation of responsibilities:

- **App**: Super component that holds the main state and orchestrates the application.
- **TodoList**: Responsible for displaying the list of tasks and handling list-level operations.
- **TodoItem**: Represents a single task, handling individual task interactions.
- **TodoForm**: Handles the addition of new tasks.
- **FilterBar**: Controls task filtering and displays the current filter state.

Logic must be distributed across components and not concentrated in a single component.

## README.md Requirements

The project must include a README.md file with:

- **Short description**: A brief overview of the application.
- **Local setup instructions**: 
  ```
  npm install
  npm run dev
  ```
- **Component list**: List of components with one-sentence descriptions of their responsibilities.
- **Known limitations/bugs**: Any known issues or limitations (if applicable).

## Code Quality Standards

- Write clean, readable, and professional code.
- Ensure code is easily explainable and maintainable.
- Follow React best practices and JavaScript conventions.
- Maintain proper component separation and data flow patterns.