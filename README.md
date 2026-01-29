# Todo App

A simple and responsive Todo application built with React 19 and Vite. This app allows users to add, edit, delete, and filter tasks, with data persistence using localStorage.

## Features

- Add new tasks
- Mark tasks as completed or incomplete
- Edit task descriptions
- Delete tasks
- Filter tasks by status (All, Active, Completed)
- Task counter showing remaining items
- Data persistence across browser sessions
- Responsive design for mobile and desktop

## Components

- **App.jsx**: Main component managing state and rendering the app structure
- **TodoForm.jsx**: Form component for adding new tasks
- **TodoList.jsx**: Container component for displaying the list of tasks
- **TodoItem.jsx**: Individual task component with edit, toggle, and delete functionality
- **FilterBar.jsx**: Component for filtering tasks and displaying the active task count

## Local Setup Instructions

1. Ensure you have Node.js and npm installed.
2. Clone or download the project.
3. Navigate to the project directory: `cd my-react-app`
4. Install dependencies: `npm install`
5. Start the development server: `npm run dev`
6. Open your browser and go to `http://localhost:5173/`

## Known Limitations

- No backend integration; data is stored locally in the browser.
- No user authentication or multi-user support.
- Tasks are not synchronized across devices.

## Technologies Used

- React 19
- Vite
- CSS for styling
- localStorage for data persistence
