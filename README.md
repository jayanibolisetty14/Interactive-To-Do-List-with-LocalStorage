# Interactive To-Do List with LocalStorage

A task manager built with plain HTML, CSS and JavaScript. Tasks can be added,
completed, deleted and filtered, and they are still there after you reload the page.

## Features
- Add tasks with the Add button or the Enter key
- Empty tasks are rejected with a message
- Mark tasks done (line-through) or delete them
- Counter showing how many tasks are left
- All / Active / Done filter and a Clear completed button
- Data persists across page reloads

## How data is saved and loaded
All tasks live in one array, `tasks`, of objects shaped like
`{ id: 1, text: "Buy milk", done: false }`.

- **Saving:** after every change, `save()` stores `JSON.stringify(tasks)` in
  localStorage under the key `todo.tasks`, then `render()` rebuilds the list
  from the array.
- **Loading:** at start-up, `load()` reads that key and runs `JSON.parse` inside
  a `try/catch`. If the data is missing, corrupted or the wrong shape, the app
  falls back to an empty list instead of breaking.
- **Safety:** user text is displayed with `textContent`, never `innerHTML`, so
  injected HTML cannot run.

## Concepts used
DOM manipulation, event listeners (click, submit/Enter), event delegation,
localStorage, JSON, keeping app state in one place.

## Run locally
1. Clone or download this repo.
2. Open the folder in VS Code and start it with the Live Server extension
   (or just open `index.html` in a browser).

## Project structure
- `index.html`: page structure
- `style.css`: styling
- `app.js`: state, rendering, events and storage
