# Interactive To-Do List with LocalStorage

Plain HTML, CSS and JavaScript. No build step, no dependencies.

## Run in VS Code
1. Unzip and open the `todo-app` folder in VS Code (File > Open Folder).
2. Install the **Live Server** extension.
3. Right-click `index.html` > **Open with Live Server**.
   (Double-clicking `index.html` also works.)

## Features
- Add tasks with the Add button or the Enter key; empty tasks are rejected
- Mark tasks done (line-through) or delete them
- Remaining-tasks counter, All / Active / Done filter, Clear completed
- Data persists across reloads via localStorage

## How data is saved and loaded (for your submission)
All tasks live in one array, `tasks`, of objects `{ id, text, done }`.
After every change `save()` writes `JSON.stringify(tasks)` to localStorage
(key `todo.tasks`) and then `render()` rebuilds the list from the array.
On start-up `load()` reads the key and runs `JSON.parse` inside `try/catch`;
if the data is missing, corrupted or the wrong shape it falls back to an empty list.
User text is displayed with `textContent`, never `innerHTML`.

## Testing checklist
- [ ] Add, complete, delete tasks
- [ ] Empty / whitespace-only task shows an error and is not added
- [ ] Add 10 tasks, reload: all still there, counter correct
- [ ] In DevTools > Application > Local Storage set `todo.tasks` to `{bad` and reload: page still works
- [ ] Type `<img src=x onerror=alert(1)>` as a task: shown as plain text
- [ ] Open in a private window: list starts empty
