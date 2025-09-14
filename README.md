# Task Manager

A simple task manager application built with React, Vite, and TypeScript.

## About the Project

This project is a simple task manager application that allows users to add, view, and delete tasks. The application is built with React, Vite, and TypeScript, and it uses `lucide-react` for icons and `react-router-dom` for routing.

## Built With

* [React](https://reactjs.org/)
* [Vite](https://vitejs.dev/)
* [TypeScript](https://www.typescriptlang.org/)
* [Tailwind CSS](https://tailwindcss.com/)
* [lucide-react](https://lucide.dev/guide/packages/lucide-react)
* [react-router-dom](https://reactrouter.com/web/guides/quick-start)

## Getting Started

To get a local copy up and running, follow these simple steps.

### Prerequisites

* npm
  ```sh
  npm install npm@latest -g
  ```

### Installation

1. Clone the repo
   ```sh
   git clone https://github.com/your_username_/repo_name.git
   ```
2. Install NPM packages
   ```sh
   npm install
   ```

### Running the Application

To run the application in development mode, use the following command:

```sh
npm run dev
```

To build the application for production, use the following command:

```sh
npm run build
```

## Usage

The application allows you to manage your tasks. You can:

*   **Add a new task:** Enter a task name and description and click the "Add Task" button.
*   **Mark a task as complete:** Click on a task to mark it as complete.
*   **View task details:** Click on the arrow icon to view the details of a task.
*   **Delete a task:** Click on the trash icon to delete a task.

## File Structure

The project's file structure is organized as follows:

```
/
├── public/
│   └── vite.svg
└── src/
    ├── assets/
    │   ├── react.svg
    │   └── task-manager.svg
    ├── components/
    │   ├── AddTask.tsx
    │   ├── Input.tsx
    │   └── Tasks.tsx
    ├── hooks/
    │   └── useTasks.ts
    ├── pages/
    │   └── TaskDetail.tsx
    ├── services/
    │   └── taskService.ts
    ├── types/
    │   └── index.ts
    ├── App.css
    ├── App.tsx
    ├── index.css
    └── main.tsx
```

The `src` directory contains the main application logic. The `components` directory contains the reusable UI components, the `hooks` directory contains the custom hooks, the `pages` directory contains the application's pages, the `services` directory contains the business logic, and the `types` directory contains the TypeScript types.