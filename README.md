# Todo React + TypeScript

A Todo web application built with **React**, **TypeScript**, **Vite**, and **React Router**, featuring React Context state management, URL query-based task filtering, `localStorage` persistence, and a clean minimalist UI.

## Features

- **Add Todos:** Create new tasks through the controlled form in `AddToDo` (`src/components/addtodo.tsx`).
- **Mark Tasks Completed:** Toggle completion status with checkboxes; completed items display with red strikethrough styling (`toggleTodoAsCompleted`).
- **Delete Completed Tasks:** Completed items reveal a **Delete** button to remove them from the list (`handleDeleteTodo`).
- **URL-Based Filtering:** Switch between **All** (`/`), **Active** (`/?todos=active`), and **Completed** (`/?todos=completed`) views using React Router's `Link` and `useSearchParams`.
- **Persistent Storage:** Todos are automatically saved to and restored from browser `localStorage` under the `"todos"` key.
- **Global State with React Context:** Centralized `TodosProvider` and `useTodos` hook (`src/store/todos.tsx`) with provider-boundary validation.
- **Responsive Minimalist Styling:** Flex-ordered layout, underlined filter navigation bar, and a 3-column grid for task rows (`src/App.css`, `src/index.css`).

## Tech Stack

- **UI Library:** React `19.3.1` & React DOM `19.3.1`
- **Routing:** `react-router-dom` `7.18.7`
- **Language:** TypeScript `~6.0.3`
- **Build Tool:** Vite `8.4.0` (`@vitejs/plugin-react`)
- **Linting:** ESLint `10.15.0`, `typescript-eslint`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`

## Project Structure

```text
ReaactWithTypescript/
├── package.json
└── todo_react_app/
    ├── index.html
    ├── package.json
    ├── eslint.config.js
    ├── tsconfig.json
    ├── tsconfig.app.json
    ├── tsconfig.node.json
    ├── vite.config.ts
    └── src/
        ├── main.tsx              # App entry point (BrowserRouter + TodosProvider)
        ├── App.tsx               # Main layout combining AddToDo, Todos, and Navbar
        ├── App.css               # Component layout, navbar, form, and todo list styles
        ├── index.css             # Global reset and base page styles
        ├── store/
        │   └── todos.tsx         # Todo types, React Context, TodosProvider, and useTodos hook
        └── components/
            ├── addtodo.tsx       # Controlled form for adding new todo items
            ├── navbar.tsx        # Filter navigation links (All / Active / Completed)
            └── todos.tsx         # Filtered todo list with toggle and delete actions
```

## Architecture & Implementation Details

### State Management (`todo_react_app/src/store/todos.tsx`)
- **`Todo` type:**
  - `id: string`
  - `task: string`
  - `completed: boolean`
  - `createdAt: Date`
- **`TodosProvider`:**
  - Hydrates initial state lazily from `localStorage.getItem("todos")` with a `try/catch` fallback to `[]`.
  - Exposes `todos`, `handleAddToDo`, `toggleTodoAsCompleted`, and `handleDeleteTodo` via React Context and syncs updates back to `localStorage`.
- **`useTodos`:**
  - Custom hook wrapping `useContext` that throws an explicit error if called outside `TodosProvider`.

### Routing & Components
- **`main.tsx`:** Wraps `<App />` in `<BrowserRouter>` and `<TodosProvider>`.
- **`navbar.tsx`:** Uses `useSearchParams` and `Link` to switch between `/`, `/?todos=active`, and `/?todos=completed`.
- **`todos.tsx`:** Reads the `todos` query parameter (`"active"` or `"completed"`) to filter the displayed list, renders checkboxes bound to `todo.completed`, and conditionally renders the `Delete` button for completed items.
- **`addtodo.tsx`:** Uses controlled input state (`useState`) and `FormEvent<HTMLFormElement>` to submit new tasks and reset the input.
- **`App.css` & `index.css`:** Uses CSS `order` inside `<main>` so the title, filter navbar, add form, and task list render in visual top-to-bottom order with `#64b87f` add actions, `#d94a70` delete buttons, and `#d14d72` strikethrough completed text.

## Getting Started

All application commands run inside the `todo_react_app` directory:

```bash
cd todo_react_app
npm install
```

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Run TypeScript project build (`tsc -b`) and bundle with Vite |
| `npm run lint` | Run ESLint across the project |
| `npm run preview` | Preview the production build locally |
