/* =========================================================
   COUNTER DEMO — closures, scope, and hoisting
   =========================================================

   CLOSURES
   --------
   createCounter() below declares a local variable `count` and
   returns an object of functions. Those functions "close over"
   `count` — they keep a live reference to it even after
   createCounter() has finished executing. That's a closure.

   Try this in the console:
     const c = createCounter();
     c.increment(1);
     c.increment(1);
     c.getValue(); // 2 — the same private `count` both times
*/

function createCounter(start = 0) {
  let count = start; // private to this closure — nothing outside can touch it directly

  return {
    increment(step) {
      count += step;
      return count;
    },
    decrement(step) {
      count -= step;
      return count;
    },
    reset() {
      count = start;
      return count;
    },
    getValue() {
      return count;
    },
  };
}

const counter = createCounter(0);

/* =========================================================
   HOISTING — var vs let
   =========================================================
   Uncomment the two blocks below in a real console (or read
   along) to see the difference:

   console.log(hoistedVar); // undefined — declaration is hoisted,
   var hoistedVar = 'value';  // the assignment is not.

   console.log(hoistedLet); // ReferenceError: Cannot access
   let hoistedLet = 'value';  // 'hoistedLet' before initialization
                               // (it exists in a "temporal dead zone")

   Practically: `let` and `const` catch bugs earlier by refusing
   to be read before they're assigned. `var` will silently hand
   you `undefined` instead.
*/

/* =========================================================
   SCOPE — block scope keeps the log's loop variable contained
   =========================================================
   The `for (const entry of ...)` loop below only exists inside
   renderLog()'s block. `entry` is not visible anywhere else in
   this file, which avoids accidental clashes with other code
   that might also want a variable named `entry`.
*/

const history = [];

function logEvent(message, isNew = true) {
  history.push({ message, isNew });
  renderLog();
}

function renderLog() {
  const logEl = document.getElementById('log');
  logEl.innerHTML = '';

  const recent = history.slice(-8); // only show the last 8 entries

  for (const entry of recent) {
    // `entry` is block-scoped to this loop — it doesn't leak out
    const line = document.createElement('div');
    line.className = 'log-line ' + (entry.isNew ? 'log-new' : 'log-muted');
    line.textContent = entry.message;
    logEl.appendChild(line);
  }

  logEl.scrollTop = logEl.scrollHeight;
}

/* =========================================================
   DOM wiring
   ========================================================= */

const countDisplay = document.getElementById('countDisplay');
const stepInput = document.getElementById('stepInput');

function currentStep() {
  const value = parseInt(stepInput.value, 10);
  return Number.isFinite(value) && value > 0 ? value : 1;
}

function updateDisplay() {
  countDisplay.textContent = counter.getValue();
}

document.getElementById('incBtn').addEventListener('click', () => {
  const step = currentStep();
  const value = counter.increment(step);
  updateDisplay();
  logEvent(`+${step} → ${value}`);
});

document.getElementById('decBtn').addEventListener('click', () => {
  const step = currentStep();
  const value = counter.decrement(step);
  updateDisplay();
  logEvent(`-${step} → ${value}`);
});

document.getElementById('resetBtn').addEventListener('click', () => {
  const value = counter.reset();
  updateDisplay();
  logEvent(`reset → ${value}`, false);
});

updateDisplay();
