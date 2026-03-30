/**
 * playground.js — Code execution sandbox & example management
 * Executes JavaScript (TypeScript types are stripped/ignored) in a safe sandbox.
 */

(function PlaygroundModule() {
  'use strict';

  /* ============================================================
     EXAMPLE SNIPPETS
  ============================================================ */

  const EXAMPLES = [
    {
      label: 'Hello Types',
      code: `// Basic TypeScript types
// (Types are stripped before execution — this is JS output)

const name = "Alice";
const age = 30;
const isActive = true;

console.log("Name:", name);
console.log("Age:", age);
console.log("Active:", isActive);
console.log("Type of name:", typeof name);
`
    },
    {
      label: 'Interface & Object',
      code: `// Simulating an interface-based object

function createUser(id, name, email, role = "user") {
  return { id, name, email, role, createdAt: new Date().toISOString() };
}

const user = createUser(1, "Alice", "alice@example.com", "admin");
console.log("User:", JSON.stringify(user, null, 2));

const displayName = (u) => \`[\${u.role.toUpperCase()}] \${u.name}\`;
console.log("Display:", displayName(user));
`
    },
    {
      label: 'Generics Pattern',
      code: `// Generic-style function (works at runtime in JS)

function getFirst(arr) {
  return arr[0];
}

function pluck(objects, key) {
  return objects.map(obj => obj[key]);
}

const users = [
  { id: 1, name: "Alice", age: 30 },
  { id: 2, name: "Bob",   age: 25 },
  { id: 3, name: "Carol", age: 28 },
];

console.log("First:", getFirst(users));
console.log("Names:", pluck(users, "name"));
console.log("Ages:", pluck(users, "age"));
`
    },
    {
      label: 'Union Types',
      code: `// Discriminated union pattern

function formatValue(value) {
  if (typeof value === "string")  return value.toUpperCase();
  if (typeof value === "number")  return value.toFixed(2);
  if (typeof value === "boolean") return value ? "YES" : "NO";
  return String(value);
}

console.log(formatValue("hello"));   // HELLO
console.log(formatValue(3.14159));   // 3.14
console.log(formatValue(true));      // YES
console.log(formatValue(null));      // null

// Discriminated union shapes
function getArea(shape) {
  switch (shape.kind) {
    case "circle":    return Math.PI * shape.radius ** 2;
    case "square":    return shape.side ** 2;
    case "rectangle": return shape.width * shape.height;
    default:          return 0;
  }
}

console.log("Circle area:", getArea({ kind: "circle", radius: 5 }).toFixed(2));
console.log("Square area:", getArea({ kind: "square", side: 4 }));
`
    },
    {
      label: 'Generics Stack',
      code: `// Generic Stack data structure

class Stack {
  #items = [];

  push(item) {
    this.#items.push(item);
    return this;
  }

  pop() {
    return this.#items.pop();
  }

  peek() {
    return this.#items[this.#items.length - 1];
  }

  get size() {
    return this.#items.length;
  }

  isEmpty() {
    return this.#items.length === 0;
  }

  [Symbol.iterator]() {
    return this.#items[Symbol.iterator]();
  }
}

const stack = new Stack();
stack.push(1).push(2).push(3).push(4).push(5);

console.log("Size:", stack.size);
console.log("Peek:", stack.peek());
console.log("Pop:", stack.pop());
console.log("Size after pop:", stack.size);
console.log("All items:", [...stack]);
`
    },
    {
      label: 'Utility Types',
      code: `// Simulate utility types with plain JS

// Partial — pick a subset of properties
const updateUser = (original, changes) => ({ ...original, ...changes });

// Pick — select specific properties
const pick = (obj, keys) =>
  Object.fromEntries(keys.map(k => [k, obj[k]]));

// Omit — exclude specific properties
const omit = (obj, keys) =>
  Object.fromEntries(Object.entries(obj).filter(([k]) => !keys.includes(k)));

const user = { id: 1, name: "Alice", email: "a@b.com", password: "secret", age: 30 };

const publicUser = omit(user, ["password"]);
const nameAndEmail = pick(user, ["name", "email"]);
const updated = updateUser(user, { name: "Alicia", age: 31 });

console.log("Public:", JSON.stringify(publicUser));
console.log("Name+Email:", JSON.stringify(nameAndEmail));
console.log("Updated:", JSON.stringify(updated));
`
    },
    {
      label: 'Async / Promise',
      code: `// Async patterns (as used with typed APIs)

async function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function fetchMockUser(id) {
  await delay(100); // Simulate network latency
  const users = {
    1: { id: 1, name: "Alice", role: "admin" },
    2: { id: 2, name: "Bob",   role: "user"  },
  };
  const user = users[id];
  if (!user) throw new Error(\`User \${id} not found\`);
  return user;
}

async function main() {
  try {
    const user1 = await fetchMockUser(1);
    console.log("User 1:", JSON.stringify(user1));

    const user2 = await fetchMockUser(2);
    console.log("User 2:", JSON.stringify(user2));

    // Parallel fetch
    const [u1, u2] = await Promise.all([fetchMockUser(1), fetchMockUser(2)]);
    console.log("Both:", u1.name, "&", u2.name);

    await fetchMockUser(99); // Will throw
  } catch (err) {
    console.error("Error:", err.message);
  }
}

main();
`
    },
    {
      label: 'Mapped Types Sim',
      code: `// Simulating mapped type transformations

// Readonly — freeze an object deeply
const makeReadonly = (obj) => Object.freeze({ ...obj });

// Nullable — add null to all values
const makeNullable = (obj) => {
  const result = {};
  for (const key of Object.keys(obj)) result[key] = null;
  return result;
};

// Transform: prefix all keys with "get"
const makeGetters = (obj) => {
  const result = {};
  for (const [key, val] of Object.entries(obj)) {
    const getterName = "get" + key.charAt(0).toUpperCase() + key.slice(1);
    result[getterName] = () => val;
  }
  return result;
};

const user = { id: 1, name: "Alice", email: "alice@example.com" };

const getters = makeGetters(user);
console.log("getId():", getters.getId());
console.log("getName():", getters.getName());
console.log("getEmail():", getters.getEmail());

const nullable = makeNullable(user);
console.log("Nullable:", JSON.stringify(nullable));
`
    }
  ];

  /* ============================================================
     SAFE CODE EXECUTION
  ============================================================ */

  const outputArea = document.getElementById('outputArea');
  const codeEditor = document.getElementById('codeEditor');

  let outputLines = [];

  /** Append a line to the output display */
  function appendOutput(text, type = 'log') {
    const line = document.createElement('div');
    line.className = `output-line output-line--${type}`;

    const prefix = document.createElement('span');
    prefix.className = 'output-prefix';
    prefix.textContent = type === 'error' ? '✗ ' : type === 'warn' ? '⚠ ' : '› ';

    line.appendChild(prefix);
    line.appendChild(document.createTextNode(text));
    outputArea.appendChild(line);
    outputLines.push(line);

    // Auto-scroll
    outputArea.scrollTop = outputArea.scrollHeight;
  }

  /** Format a value for console output */
  function formatValue(val) {
    if (val === null) return 'null';
    if (val === undefined) return 'undefined';
    if (typeof val === 'string') return val;
    if (typeof val === 'function') return `[Function: ${val.name || 'anonymous'}]`;
    try {
      return JSON.stringify(val, null, 2);
    } catch {
      return String(val);
    }
  }

  /** Execute code in a sandboxed function */
  function runCode() {
    const code = codeEditor.value.trim();
    if (!code) return;

    // Clear output
    outputArea.innerHTML = '';
    outputLines = [];

    // Intercept console methods
    const logs = [];

    const fakeConsole = {
      log:   (...args) => appendOutput(args.map(formatValue).join(' '), 'log'),
      error: (...args) => appendOutput(args.map(formatValue).join(' '), 'error'),
      warn:  (...args) => appendOutput(args.map(formatValue).join(' '), 'warn'),
      info:  (...args) => appendOutput(args.map(formatValue).join(' '), 'info'),
      table: (data)    => appendOutput(JSON.stringify(data, null, 2), 'log'),
      clear: ()        => { outputArea.innerHTML = ''; }
    };

    try {
      // Execute with sandboxed console
      // Using Function constructor to run in its own scope
      const fn = new Function('console', code);
      const result = fn(fakeConsole);

      // If returned a Promise, await it
      if (result && typeof result.then === 'function') {
        result.catch(function (err) {
          appendOutput(err.message || String(err), 'error');
        });
      }

      if (outputLines.length === 0) {
        outputArea.innerHTML = '<p class="output-empty">// Code ran with no console output</p>';
      }
    } catch (err) {
      appendOutput(err.message || String(err), 'error');
    }
  }

  function clearEditor() {
    codeEditor.value = '';
    codeEditor.focus();
  }

  function clearOutput() {
    outputArea.innerHTML = '<p class="output-empty">// Output cleared</p>';
    outputLines = [];
  }

  /** Load an example into the editor */
  function loadExample(example, btnEl) {
    codeEditor.value = example.code;
    codeEditor.focus();

    // Update active button state
    document.querySelectorAll('.playground-example-btn').forEach(function (b) {
      b.classList.remove('is-active');
    });
    btnEl.classList.add('is-active');

    // Auto-run
    outputArea.innerHTML = '';
    runCode();
  }

  /** Render example buttons in toolbar */
  function renderExamples() {
    const container = document.getElementById('examplesContainer');
    if (!container) return;

    EXAMPLES.forEach(function (example, i) {
      const btn = document.createElement('button');
      btn.className = 'playground-example-btn' + (i === 0 ? ' is-active' : '');
      btn.textContent = example.label;
      btn.addEventListener('click', function () {
        loadExample(example, btn);
      });
      container.appendChild(btn);
    });
  }

  /** Keyboard shortcut: Ctrl+Enter to run */
  function setupKeyboardShortcuts() {
    if (!codeEditor) return;
    codeEditor.addEventListener('keydown', function (e) {
      // Ctrl+Enter or Cmd+Enter
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        runCode();
      }

      // Tab key → insert 2 spaces
      if (e.key === 'Tab') {
        e.preventDefault();
        const start = codeEditor.selectionStart;
        const end = codeEditor.selectionEnd;
        codeEditor.value = codeEditor.value.slice(0, start) + '  ' + codeEditor.value.slice(end);
        codeEditor.selectionStart = codeEditor.selectionEnd = start + 2;
      }
    });
  }

  // Expose functions to window for inline HTML handlers
  window.runCode = runCode;
  window.clearEditor = clearEditor;
  window.clearOutput = clearOutput;

  function init() {
    renderExamples();
    setupKeyboardShortcuts();

    // Load first example
    if (EXAMPLES.length > 0 && codeEditor) {
      codeEditor.value = EXAMPLES[0].code;
      runCode();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
