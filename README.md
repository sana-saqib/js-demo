# JS Fundamentals — 3 Demos

Three small, dependency-free JavaScript demos, each built to make one set of core concepts visible in working code:

| Demo | Concepts | Path |
|---|---|---|
| **Counter** | Scope, closures, hoisting | `counter/index.html` |
| **To-Do List** | DOM manipulation, event handling & delegation | `todo/index.html` |
| **Quiz** | Promises, async/await, error handling | `quiz/index.html` |

Open `index.html` in a browser to see a landing page linking to all three, or open any demo's own `index.html` directly. No build tools, no npm install — just HTML, CSS, and JS.

## How to run it

Clone the repo and open the files directly, or serve them locally:

```bash
git clone <your-repo-url>
cd js-demos
# then just open index.html in a browser, or:
python3 -m http.server 8000
# and visit http://localhost:8000
```

## What each demo teaches

### 1. Counter — scope, closures, hoisting
`createCounter()` declares a private `count` variable and returns functions that share access to it. Those returned functions form a **closure**, keeping `count` alive in memory even after `createCounter()` has returned. The script also documents the difference between `var` (hoisted and initialized to `undefined`) and `let`/`const` (hoisted but left in a "temporal dead zone" until assigned), and shows a `for...of` loop keeping its variable scoped to a single block.

### 2. To-Do List — DOM manipulation & events
Every task row is built with `document.createElement` and inserted with `appendChild` — there's no task markup hardcoded in the HTML. Rather than attaching a listener to every checkbox and delete button, one click listener sits on the parent list and uses **event delegation**: it reads `event.target` to figure out what was clicked, relying on the fact that clicks **bubble** up from a child element to its ancestors.

### 3. Quiz — promises
`fetchQuestions()` returns a `Promise` that resolves (or, about 1 in 6 times, deliberately rejects) after a `setTimeout` delay, standing in for a real network request. The page consumes it with `async/await` inside a `try/catch` block, so the UI can wait for data without blocking, and can show a real error state with a retry button. Submitting the quiz awaits a second promise-returning function to "report" the final score, reusing the same async pattern.

## Project structure

```
js-demos/
├── index.html          landing page linking to all three demos
├── counter/
│   ├── index.html
│   ├── style.css
│   └── script.js
├── todo/
│   ├── index.html
│   ├── style.css
│   └── script.js
└── quiz/
    ├── index.html
    ├── style.css
    └── script.js
```
