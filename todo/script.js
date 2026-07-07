/* =========================================================
   TO-DO DEMO — DOM manipulation & events
   ========================================================= */

let tasks = []; // { id, text, done }
let nextId = 1;
let activeFilter = 'all';

const taskList = document.getElementById('taskList');
const taskInput = document.getElementById('taskInput');
const addForm = document.getElementById('addForm');
const emptyState = document.getElementById('emptyState');
const itemCount = document.getElementById('itemCount');

/* ---------------------------------------------------------
   RENDER — this is where "DOM manipulation" happens.
   We rebuild the visible list from the `tasks` array every
   time something changes, using document.createElement and
   appendChild rather than writing HTML strings.
--------------------------------------------------------- */
function render() {
  taskList.innerHTML = ''; // clear current DOM nodes

  const visible = tasks.filter((task) => {
    if (activeFilter === 'active') return !task.done;
    if (activeFilter === 'done') return task.done;
    return true;
  });

  for (const task of visible) {
    const li = document.createElement('li');
    li.className = 'task-item' + (task.done ? ' done' : '');
    li.dataset.id = task.id; // stash the id on the element itself

    const check = document.createElement('button');
    check.className = 'task-check';
    check.type = 'button';
    check.dataset.action = 'toggle';
    check.textContent = task.done ? '✓' : '';
    check.setAttribute('aria-label', 'Toggle complete');

    const label = document.createElement('span');
    label.className = 'task-label';
    label.textContent = task.text;

    const del = document.createElement('button');
    del.className = 'task-delete';
    del.type = 'button';
    del.dataset.action = 'delete';
    del.textContent = '✕';
    del.setAttribute('aria-label', 'Delete task');

    li.appendChild(check);
    li.appendChild(label);
    li.appendChild(del);
    taskList.appendChild(li);
  }

  const remaining = tasks.filter((t) => !t.done).length;
  itemCount.textContent = `${remaining} item${remaining === 1 ? '' : 's'} left`;
  emptyState.classList.toggle('visible', tasks.length === 0);
}

/* ---------------------------------------------------------
   ADD — handling a form submit event
--------------------------------------------------------- */
addForm.addEventListener('submit', (event) => {
  event.preventDefault(); // stop the browser's default page reload
  const text = taskInput.value.trim();
  if (!text) return;

  tasks.push({ id: nextId++, text, done: false });
  taskInput.value = '';
  render();
});

/* ---------------------------------------------------------
   EVENT DELEGATION + BUBBLING
   ---------------------------------------------------------
   Rather than attaching a click listener to every checkbox
   and delete button (which would also mean re-attaching one
   every time a new task is rendered), we attach ONE listener
   to the parent <ul>. A click on any child bubbles up to the
   parent, and event.target tells us exactly what was clicked.
--------------------------------------------------------- */
taskList.addEventListener('click', (event) => {
  const actionEl = event.target.closest('[data-action]');
  if (!actionEl) return; // click landed somewhere else in the row

  const li = actionEl.closest('.task-item');
  const id = Number(li.dataset.id);

  if (actionEl.dataset.action === 'toggle') {
    tasks = tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t));
  } else if (actionEl.dataset.action === 'delete') {
    tasks = tasks.filter((t) => t.id !== id);
  }

  render();
});

/* ---------------------------------------------------------
   FILTERS
--------------------------------------------------------- */
document.querySelectorAll('.filter-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    activeFilter = btn.dataset.filter;
    document.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    render();
  });
});

// seed a couple of example tasks so the list isn't empty on load
tasks = [
  { id: nextId++, text: 'Learn closures with the counter demo', done: true },
  { id: nextId++, text: 'Build the DOM by hand in this demo', done: false },
  { id: nextId++, text: 'Try the promise-based quiz demo', done: false },
];

render();
