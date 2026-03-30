/**
 * lessons.js — Lesson rendering engine
 * Handles: sidebar, copy buttons, progress, lesson display
 */

(function LessonsModule() {
  'use strict';

  /* ============================================================
     LESSON DATA
     Each lesson has: id, title, level, readTime, and content fn.
     Content is a function returning an HTML string for flexibility.
  ============================================================ */

  const LESSONS = [
    /* ── BEGINNER ──────────────────────────────────────────── */
    {
      id: 'what-is-typescript',
      title: 'What is TypeScript?',
      level: 'beginner',
      readTime: '5 min',
      content: function () { return lessonContent_WhatIsTS(); }
    },
    {
      id: 'installation-setup',
      title: 'Installation & Setup',
      level: 'beginner',
      readTime: '8 min',
      content: function () { return lessonContent_Setup(); }
    },
    {
      id: 'basic-types',
      title: 'Basic Types',
      level: 'beginner',
      readTime: '10 min',
      content: function () { return lessonContent_BasicTypes(); }
    },
    {
      id: 'functions',
      title: 'Functions & Typing',
      level: 'beginner',
      readTime: '10 min',
      content: function () { return lessonContent_Functions(); }
    },
    {
      id: 'interfaces-vs-types',
      title: 'Interfaces vs Types',
      level: 'beginner',
      readTime: '12 min',
      content: function () { return lessonContent_InterfacesVsTypes(); }
    },
    /* ── INTERMEDIATE ───────────────────────────────────────── */
    {
      id: 'union-intersection',
      title: 'Union & Intersection Types',
      level: 'intermediate',
      readTime: '10 min',
      content: function () { return lessonContent_UnionIntersection(); }
    },
    {
      id: 'type-narrowing',
      title: 'Type Narrowing',
      level: 'intermediate',
      readTime: '12 min',
      content: function () { return lessonContent_TypeNarrowing(); }
    },
    {
      id: 'generics',
      title: 'Generics',
      level: 'intermediate',
      readTime: '15 min',
      content: function () { return lessonContent_Generics(); }
    },
    {
      id: 'enums',
      title: 'Enums',
      level: 'intermediate',
      readTime: '8 min',
      content: function () { return lessonContent_Enums(); }
    },
    {
      id: 'type-assertions',
      title: 'Type Assertions',
      level: 'intermediate',
      readTime: '8 min',
      content: function () { return lessonContent_TypeAssertions(); }
    },
    {
      id: 'modules',
      title: 'Modules & Imports',
      level: 'intermediate',
      readTime: '10 min',
      content: function () { return lessonContent_Modules(); }
    },
    /* ── ADVANCED ───────────────────────────────────────────── */
    {
      id: 'advanced-generics',
      title: 'Advanced Generics',
      level: 'advanced',
      readTime: '18 min',
      content: function () { return lessonContent_AdvancedGenerics(); }
    },
    {
      id: 'utility-types',
      title: 'Utility Types',
      level: 'advanced',
      readTime: '15 min',
      content: function () { return lessonContent_UtilityTypes(); }
    },
    {
      id: 'type-inference',
      title: 'Type Inference',
      level: 'advanced',
      readTime: '10 min',
      content: function () { return lessonContent_TypeInference(); }
    },
    {
      id: 'conditional-types',
      title: 'Conditional Types',
      level: 'advanced',
      readTime: '15 min',
      content: function () { return lessonContent_ConditionalTypes(); }
    },
    {
      id: 'mapped-types',
      title: 'Mapped Types',
      level: 'advanced',
      readTime: '15 min',
      content: function () { return lessonContent_MappedTypes(); }
    },
    {
      id: 'declaration-files',
      title: 'Declaration Files',
      level: 'advanced',
      readTime: '12 min',
      content: function () { return lessonContent_DeclarationFiles(); }
    },
    {
      id: 'typescript-apis',
      title: 'TypeScript with APIs',
      level: 'advanced',
      readTime: '15 min',
      content: function () { return lessonContent_APIs(); }
    },
  ];

  /* ──────────────────────────────────────────────────────────
     LESSON CONTENT FUNCTIONS
  ────────────────────────────────────────────────────────── */

  function code(lang, src) {
    // Dedent the source string
    const lines = src.split('\n');
    const nonEmpty = lines.filter(l => l.trim().length > 0);
    const minIndent = nonEmpty.reduce(function (min, line) {
      const m = line.match(/^(\s*)/);
      return Math.min(min, m ? m[1].length : 0);
    }, Infinity);
    const dedented = lines.map(l => l.slice(minIndent)).join('\n').trim();

    return `
      <div class="code-block">
        <div class="code-block__header">
          <span class="code-block__lang">${lang}</span>
          <button class="code-block__copy" onclick="copyCode(this)">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/>
            </svg>
            Copy
          </button>
        </div>
        <pre><code>${dedented}</code></pre>
      </div>`;
  }

  function callout(type, icon, title, text) {
    return `<div class="callout callout--${type}">
      <span class="callout__icon">${icon}</span>
      <div class="callout__content">
        <p class="callout__title">${title}</p>
        <p class="callout__text">${text}</p>
      </div>
    </div>`;
  }

  /* ── BEGINNER LESSONS ─────────────────────────────────── */

  function lessonContent_WhatIsTS() {
    return `
      <h1>What is TypeScript?</h1>
      <div class="lesson-meta">
        <span class="lesson-badge lesson-badge--beginner">Beginner</span>
        <span class="lesson-meta__time">⏱ 5 min read</span>
      </div>
      <p>TypeScript is a <strong>strongly typed superset of JavaScript</strong> developed and maintained by Microsoft. It compiles down to plain JavaScript, meaning it runs anywhere JavaScript runs — browsers, Node.js, Deno, and more.</p>
      <p>Think of it this way: every valid JavaScript file is also a valid TypeScript file. TypeScript simply adds an <strong>optional type system</strong> on top.</p>
      <h2>JavaScript vs TypeScript</h2>
      <p>Here's a side-by-side comparison of the same code in both languages:</p>
      ${code('javascript', `
        // JavaScript — no type information
        function add(a, b) {
          return a + b;
        }

        add(5, 10);   // Works as expected: 15
        add(5, "10"); // Silently returns "510" — a bug!
      `)}
      ${code('typescript', `
        // TypeScript — types catch the bug at compile time
        function add(a: number, b: number): number {
          return a + b;
        }

        add(5, 10);   // ✅ Fine: 15
        add(5, "10"); // ❌ Error: Argument of type 'string' is not
                      //    assignable to parameter of type 'number'
      `)}
      ${callout('info', 'ℹ️', 'Key Insight', 'TypeScript errors appear in your editor before you even run the code. This is called static type checking — and it\'s one of the most valuable features for large codebases.')}
      <h2>How TypeScript Works</h2>
      <p>TypeScript has a <strong>compiler</strong> (<code>tsc</code>) that transforms your <code>.ts</code> files into plain <code>.js</code> files. The type information is erased at compile time — it exists only to help you write better code, not to change runtime behavior.</p>
      ${code('bash', `
        # The TypeScript compilation process:
        your-code.ts  →  [tsc compiler]  →  your-code.js
                                              ↓
                                        runs in browser/Node
      `)}
      <h2>Why Should You Learn TypeScript?</h2>
      <ul>
        <li><strong>Catch bugs early</strong> — type errors are found before runtime</li>
        <li><strong>Better IDE experience</strong> — autocomplete, refactoring, jump-to-definition</li>
        <li><strong>Self-documenting code</strong> — types explain what functions expect and return</li>
        <li><strong>Industry adoption</strong> — required or strongly preferred at most tech companies</li>
        <li><strong>Scales with team size</strong> — essential for collaborating on large codebases</li>
      </ul>
      ${callout('tip', '💡', 'Pro Tip', 'You don\'t need to add types to everything. TypeScript has powerful type inference — often it can figure out the types from context automatically.')}
      <h2>Real-World Use Case</h2>
      <p>Imagine working on a team where someone renames a field in an API response from <code>user_name</code> to <code>username</code>. Without TypeScript, every place in your codebase that used <code>user_name</code> would silently break at runtime. With TypeScript, you'd get a compile error immediately pointing to every affected location.</p>
    `;
  }

  function lessonContent_Setup() {
    return `
      <h1>Installation & Setup</h1>
      <div class="lesson-meta">
        <span class="lesson-badge lesson-badge--beginner">Beginner</span>
        <span class="lesson-meta__time">⏱ 8 min read</span>
      </div>
      <p>Getting TypeScript up and running is straightforward. You'll need Node.js installed, then you can add TypeScript globally or as a project dependency.</p>
      <h2>Installing TypeScript</h2>
      ${code('bash', `
        # Install globally (useful for quick experimentation)
        npm install -g typescript

        # Or install as a project dev dependency (recommended)
        npm install --save-dev typescript

        # Verify installation
        tsc --version
        # Expected: Version 5.x.x
      `)}
      <h2>Creating Your First TypeScript File</h2>
      ${code('typescript', `
        // hello.ts
        const message: string = "Hello, TypeScript!";
        console.log(message);

        // Compile it
        // tsc hello.ts
        // This produces hello.js
      `)}
      <h2>The tsconfig.json File</h2>
      <p>For real projects, you'll want a <code>tsconfig.json</code> to configure the TypeScript compiler. Generate one with:</p>
      ${code('bash', `
        # In your project root:
        tsc --init
      `)}
      <p>Here's a well-structured <code>tsconfig.json</code> for modern projects:</p>
      ${code('json', `
        {
          "compilerOptions": {
            "target": "ES2022",           // Output JS version
            "module": "CommonJS",          // Module system
            "lib": ["ES2022", "DOM"],      // Type definitions to include
            "outDir": "./dist",            // Where compiled JS goes
            "rootDir": "./src",            // Where your TS source lives
            "strict": true,               // Enable all strict checks ✅
            "esModuleInterop": true,       // Better module compatibility
            "skipLibCheck": true,          // Skip type checking .d.ts files
            "forceConsistentCasingInFileNames": true,
            "resolveJsonModule": true,     // Import JSON files
            "declaration": true,           // Generate .d.ts files
            "sourceMap": true              // Generate source maps
          },
          "include": ["src/**/*"],
          "exclude": ["node_modules", "dist"]
        }
      `)}
      ${callout('warning', '⚠️', 'Always Enable strict Mode', 'The <code>strict: true</code> flag enables a set of checks that catch the most common bugs. Always use it in new projects — it\'s much harder to add later.')}
      <h2>Project Structure</h2>
      ${code('bash', `
        my-project/
        ├── src/
        │   ├── index.ts      ← Your source files
        │   └── utils.ts
        ├── dist/             ← Compiled output (auto-generated)
        ├── tsconfig.json
        └── package.json
      `)}
      <h2>Compile & Watch</h2>
      ${code('bash', `
        # Compile once
        tsc

        # Watch mode — recompiles on save
        tsc --watch

        # Run with ts-node (no compilation step needed)
        npx ts-node src/index.ts
      `)}
      ${callout('tip', '💡', 'Recommended Setup', 'For development, use <code>ts-node</code> or <code>tsx</code> to run TypeScript directly without a manual compile step. For production, compile with <code>tsc</code>.')}
    `;
  }

  function lessonContent_BasicTypes() {
    return `
      <h1>Basic Types</h1>
      <div class="lesson-meta">
        <span class="lesson-badge lesson-badge--beginner">Beginner</span>
        <span class="lesson-meta__time">⏱ 10 min read</span>
      </div>
      <p>TypeScript's type system starts with primitive types — the building blocks for all other types.</p>
      <h2>Primitive Types</h2>
      ${code('typescript', `
        // string
        let username: string = "Alice";
        let greeting: string = \`Hello, \${username}!\`;

        // number (all numbers — int, float, hex, binary, octal)
        let age: number = 30;
        let price: number = 9.99;
        let hex: number = 0xff;

        // boolean
        let isLoggedIn: boolean = true;
        let hasPermission: boolean = false;

        // null and undefined
        let empty: null = null;
        let notSet: undefined = undefined;

        // bigint (for very large integers)
        let bigNumber: bigint = 9007199254740991n;

        // symbol (unique identifiers)
        let id: symbol = Symbol("id");
      `)}
      <h2>Arrays</h2>
      ${code('typescript', `
        // Two equivalent syntaxes for arrays:
        let scores: number[] = [95, 87, 92];
        let names: Array<string> = ["Alice", "Bob", "Charlie"];

        // Array of mixed types (avoid when possible — prefer union types)
        let mixed: (string | number)[] = ["hello", 42, "world"];

        // Readonly array — cannot be modified
        const constants: readonly string[] = ["GET", "POST", "PUT", "DELETE"];
        // constants.push("PATCH"); // ❌ Error: Cannot add to readonly array
      `)}
      <h2>Tuples</h2>
      <p>Tuples are fixed-length arrays where each element has a specific type at a specific position.</p>
      ${code('typescript', `
        // A tuple: [string, number]
        let person: [string, number] = ["Alice", 30];

        // Named tuple elements (more readable)
        let coordinate: [x: number, y: number] = [10, 20];

        // Accessing tuple elements
        console.log(person[0]); // "Alice" — TypeScript knows this is a string
        console.log(person[1]); // 30      — TypeScript knows this is a number

        // Real-world example: useState in React returns a tuple
        // const [count, setCount]: [number, (n: number) => void] = useState(0);
      `)}
      <h2>any, unknown, never, void</h2>
      ${code('typescript', `
        // any — opts out of type checking (avoid!)
        let anything: any = "hello";
        anything = 42;      // ✅ No error
        anything.foo.bar(); // ✅ No error — but will crash at runtime!

        // unknown — safer alternative to any
        let mystery: unknown = "hello";
        mystery.toUpperCase(); // ❌ Error — must check type first
        if (typeof mystery === "string") {
          mystery.toUpperCase(); // ✅ Now TypeScript knows it's a string
        }

        // void — function that returns nothing
        function logMessage(msg: string): void {
          console.log(msg);
          // No return statement needed
        }

        // never — function that never returns (throws or infinite loops)
        function throwError(message: string): never {
          throw new Error(message);
        }
      `)}
      ${callout('warning', '⚠️', 'Avoid using any', 'Using <code>any</code> disables all type checking for that variable, defeating the purpose of TypeScript. Prefer <code>unknown</code> when you genuinely don\'t know the type.')}
      <h2>Type Inference</h2>
      <p>TypeScript can often infer types automatically — you don't always need to annotate them explicitly:</p>
      ${code('typescript', `
        // TypeScript infers these types automatically:
        let name = "Alice";         // inferred: string
        let count = 0;              // inferred: number
        let isReady = false;        // inferred: boolean
        let items = ["a", "b"];     // inferred: string[]

        // Only annotate when inference isn't enough:
        let value: string | null = null; // Can't infer this without annotation
      `)}
    `;
  }

  function lessonContent_Functions() {
    return `
      <h1>Functions & Typing</h1>
      <div class="lesson-meta">
        <span class="lesson-badge lesson-badge--beginner">Beginner</span>
        <span class="lesson-meta__time">⏱ 10 min read</span>
      </div>
      <p>Functions are the workhorses of any program. TypeScript lets you type parameters, return values, and even function signatures themselves.</p>
      <h2>Basic Function Types</h2>
      ${code('typescript', `
        // Named function with typed params and return type
        function add(a: number, b: number): number {
          return a + b;
        }

        // Arrow function
        const multiply = (a: number, b: number): number => a * b;

        // TypeScript can infer the return type — both are equivalent:
        function double(n: number): number { return n * 2; }
        function double(n: number) { return n * 2; } // inferred: number
      `)}
      <h2>Optional & Default Parameters</h2>
      ${code('typescript', `
        // Optional parameter (add ? after the name)
        function greet(name: string, greeting?: string): string {
          return \`\${greeting ?? "Hello"}, \${name}!\`;
        }

        greet("Alice");           // "Hello, Alice!"
        greet("Bob", "Welcome");  // "Welcome, Bob!"

        // Default parameter values
        function createUser(name: string, role: string = "user"): object {
          return { name, role };
        }

        createUser("Alice");          // { name: "Alice", role: "user" }
        createUser("Bob", "admin");   // { name: "Bob", role: "admin" }
      `)}
      <h2>Rest Parameters</h2>
      ${code('typescript', `
        // Accept any number of arguments
        function sum(...numbers: number[]): number {
          return numbers.reduce((acc, n) => acc + n, 0);
        }

        sum(1, 2, 3, 4, 5); // 15

        // Typed rest parameters
        function logAll(label: string, ...items: string[]): void {
          console.log(label + ":", items.join(", "));
        }
      `)}
      <h2>Function Types as Values</h2>
      ${code('typescript', `
        // Define a function type
        type MathOperation = (a: number, b: number) => number;

        // Use it as a parameter type
        function calculate(op: MathOperation, x: number, y: number): number {
          return op(x, y);
        }

        const add: MathOperation = (a, b) => a + b;
        const sub: MathOperation = (a, b) => a - b;

        calculate(add, 10, 5); // 15
        calculate(sub, 10, 5); // 5

        // Callback typing
        function fetchData(url: string, callback: (data: string) => void): void {
          // ... fetch logic
          callback("result");
        }
      `)}
      <h2>Overloads</h2>
      <p>Function overloads let you define multiple call signatures for a single function:</p>
      ${code('typescript', `
        // Overload signatures (no body)
        function format(value: string): string;
        function format(value: number): string;
        function format(value: Date): string;

        // Implementation signature (handles all cases)
        function format(value: string | number | Date): string {
          if (typeof value === "string") return value.toUpperCase();
          if (typeof value === "number") return value.toFixed(2);
          return value.toISOString();
        }

        format("hello");      // "HELLO"
        format(3.14159);      // "3.14"
        format(new Date());   // "2024-01-15T..."
      `)}
    `;
  }

  function lessonContent_InterfacesVsTypes() {
    return `
      <h1>Interfaces vs Type Aliases</h1>
      <div class="lesson-meta">
        <span class="lesson-badge lesson-badge--beginner">Beginner</span>
        <span class="lesson-meta__time">⏱ 12 min read</span>
      </div>
      <p>Both <code>interface</code> and <code>type</code> let you define the shape of objects. Understanding their differences helps you choose the right tool.</p>
      <h2>Interfaces</h2>
      ${code('typescript', `
        interface User {
          id: number;
          name: string;
          email: string;
          role?: "admin" | "user"; // Optional property
          readonly createdAt: Date; // Cannot be changed after creation
        }

        // Using the interface
        const user: User = {
          id: 1,
          name: "Alice",
          email: "alice@example.com",
          createdAt: new Date()
        };
      `)}
      <h2>Type Aliases</h2>
      ${code('typescript', `
        type User = {
          id: number;
          name: string;
          email: string;
          role?: "admin" | "user";
          readonly createdAt: Date;
        };

        // Looks and works the same for objects
        const user: User = {
          id: 1,
          name: "Alice",
          email: "alice@example.com",
          createdAt: new Date()
        };
      `)}
      <h2>Key Differences</h2>
      <h3>1. Declaration Merging (interfaces only)</h3>
      ${code('typescript', `
        // Interfaces can be declared multiple times and merged:
        interface Window {
          myCustomProp: string;
        }

        interface Window {
          anotherProp: number;
        }

        // Result: Window now has BOTH properties
        // This is how @types packages augment built-in types

        // Types CANNOT be redeclared:
        type Window = { myCustomProp: string }; // ❌ Error: Duplicate identifier
      `)}
      <h3>2. Extending / Inheritance</h3>
      ${code('typescript', `
        // Interface extends interface
        interface Animal {
          name: string;
        }

        interface Dog extends Animal {
          breed: string;
        }

        // Type alias uses intersection (&)
        type Animal = { name: string };
        type Dog = Animal & { breed: string };

        // Interfaces can extend type aliases (and vice versa):
        type HasId = { id: number };
        interface User extends HasId {
          name: string;
        }
      `)}
      <h3>3. Types Can Do More</h3>
      ${code('typescript', `
        // Types can represent primitives, unions, and tuples
        type ID = string | number;           // Union type
        type Point = [number, number];        // Tuple
        type StringOrNumber = string | number;
        type Callback = () => void;           // Function type

        // Interfaces can only describe object shapes
        // interface ID = string | number; // ❌ Not valid!
      `)}
      ${callout('tip', '💡', 'When to use which?', 'Use <strong>interface</strong> for public API definitions (libraries, class shapes, components props). Use <strong>type</strong> for unions, intersections, complex type expressions, or when you need more flexibility.')}
      <h2>Method Signatures</h2>
      ${code('typescript', `
        interface UserService {
          getUser(id: number): Promise<User>;
          createUser(data: Omit<User, "id">): Promise<User>;
          updateUser(id: number, data: Partial<User>): Promise<User>;
          deleteUser(id: number): Promise<void>;
        }

        // Implementing the interface in a class
        class ApiUserService implements UserService {
          async getUser(id: number): Promise<User> {
            const res = await fetch(\`/api/users/\${id}\`);
            return res.json();
          }
          // ... other methods
        }
      `)}
    `;
  }

  /* ── INTERMEDIATE LESSONS ──────────────────────────────── */

  function lessonContent_UnionIntersection() {
    return `
      <h1>Union & Intersection Types</h1>
      <div class="lesson-meta">
        <span class="lesson-badge lesson-badge--intermediate">Intermediate</span>
        <span class="lesson-meta__time">⏱ 10 min read</span>
      </div>
      <p>Union and intersection types are two of TypeScript's most powerful composition tools, letting you combine types in flexible ways.</p>
      <h2>Union Types (<code>|</code>)</h2>
      <p>A union type means "this value can be <em>one of</em> these types." Use <code>|</code> to separate options.</p>
      ${code('typescript', `
        // Basic union
        type ID = string | number;

        function getUser(id: ID) {
          if (typeof id === "string") {
            console.log("String ID:", id.toUpperCase());
          } else {
            console.log("Number ID:", id.toFixed(0));
          }
        }

        getUser("abc-123"); // String ID: ABC-123
        getUser(42);        // Number ID: 42

        // Discriminated union — a powerful pattern
        type Shape =
          | { kind: "circle"; radius: number }
          | { kind: "square"; side: number }
          | { kind: "rectangle"; width: number; height: number };

        function getArea(shape: Shape): number {
          switch (shape.kind) {
            case "circle":    return Math.PI * shape.radius ** 2;
            case "square":    return shape.side ** 2;
            case "rectangle": return shape.width * shape.height;
          }
        }
      `)}
      <h2>Intersection Types (<code>&</code>)</h2>
      <p>An intersection type means "this value must satisfy <em>all</em> of these types simultaneously."</p>
      ${code('typescript', `
        type HasTimestamps = {
          createdAt: Date;
          updatedAt: Date;
        };

        type HasId = {
          id: number;
        };

        type User = {
          name: string;
          email: string;
        };

        // Combine all three — the result has ALL properties
        type UserRecord = User & HasId & HasTimestamps;

        const user: UserRecord = {
          id: 1,
          name: "Alice",
          email: "alice@example.com",
          createdAt: new Date(),
          updatedAt: new Date()
        };
      `)}
      <h2>Real-World Pattern: Mixins</h2>
      ${code('typescript', `
        type Serializable = {
          serialize(): string;
          deserialize(data: string): void;
        };

        type Loggable = {
          log(message: string): void;
        };

        // A service that combines both capabilities
        type DataService = Serializable & Loggable & {
          fetch(url: string): Promise<unknown>;
        };
      `)}
      ${callout('info', 'ℹ️', 'Union vs Intersection', '<strong>Union (|)</strong>: "A or B" — value can be either type. <strong>Intersection (&)</strong>: "A and B" — value must have all properties of both types.')}
    `;
  }

  function lessonContent_TypeNarrowing() {
    return `
      <h1>Type Narrowing</h1>
      <div class="lesson-meta">
        <span class="lesson-badge lesson-badge--intermediate">Intermediate</span>
        <span class="lesson-meta__time">⏱ 12 min read</span>
      </div>
      <p>Type narrowing is how TypeScript refines a broad type to a more specific one based on runtime checks. This is essential for working safely with union types.</p>
      <h2>typeof Narrowing</h2>
      ${code('typescript', `
        function processInput(value: string | number | boolean) {
          if (typeof value === "string") {
            // value is string here
            return value.toUpperCase();
          } else if (typeof value === "number") {
            // value is number here
            return value.toFixed(2);
          } else {
            // value is boolean here
            return value ? "yes" : "no";
          }
        }
      `)}
      <h2>instanceof Narrowing</h2>
      ${code('typescript', `
        function handleError(error: Error | string) {
          if (error instanceof Error) {
            // error is Error here — has .message, .stack, etc.
            console.error("Error:", error.message);
          } else {
            // error is string here
            console.error("Message:", error);
          }
        }
      `)}
      <h2>Truthiness Narrowing</h2>
      ${code('typescript', `
        function greet(name: string | null | undefined) {
          if (name) {
            // name is string here (null and undefined are falsy)
            console.log(\`Hello, \${name}!\`);
          } else {
            console.log("Hello, stranger!");
          }
        }
      `)}
      <h2>Custom Type Guards</h2>
      ${code('typescript', `
        interface Cat { meow(): void; }
        interface Dog { bark(): void; }

        // A "type predicate" — custom type guard function
        function isCat(animal: Cat | Dog): animal is Cat {
          return (animal as Cat).meow !== undefined;
        }

        function makeSound(animal: Cat | Dog) {
          if (isCat(animal)) {
            animal.meow(); // TypeScript knows it's a Cat
          } else {
            animal.bark(); // TypeScript knows it's a Dog
          }
        }
      `)}
      <h2>Discriminated Unions with Exhaustive Checks</h2>
      ${code('typescript', `
        type Result<T> =
          | { status: "success"; data: T }
          | { status: "error"; message: string }
          | { status: "loading" };

        function handleResult<T>(result: Result<T>): string {
          switch (result.status) {
            case "success": return \`Data: \${JSON.stringify(result.data)}\`;
            case "error":   return \`Error: \${result.message}\`;
            case "loading": return "Loading...";
            default:
              // This will cause a compile error if we miss a case
              const _exhaustive: never = result;
              return _exhaustive;
          }
        }
      `)}
    `;
  }

  function lessonContent_Generics() {
    return `
      <h1>Generics</h1>
      <div class="lesson-meta">
        <span class="lesson-badge lesson-badge--intermediate">Intermediate</span>
        <span class="lesson-meta__time">⏱ 15 min read</span>
      </div>
      <p>Generics let you write reusable code that works with any type while maintaining full type safety. They're one of TypeScript's most powerful features.</p>
      <h2>The Problem Generics Solve</h2>
      ${code('typescript', `
        // Without generics — you'd need a version for every type:
        function getFirstString(arr: string[]): string { return arr[0]; }
        function getFirstNumber(arr: number[]): number { return arr[0]; }

        // With any — loses type safety:
        function getFirst(arr: any[]): any { return arr[0]; }

        // With generics — ONE function, full type safety:
        function getFirst<T>(arr: T[]): T {
          return arr[0];
        }

        const s = getFirst(["a", "b", "c"]); // type: string ✅
        const n = getFirst([1, 2, 3]);        // type: number ✅
      `)}
      <h2>Generic Interfaces & Types</h2>
      ${code('typescript', `
        // Generic interface
        interface ApiResponse<T> {
          data: T;
          status: number;
          message: string;
          timestamp: Date;
        }

        interface User { id: number; name: string; }
        interface Product { id: number; title: string; price: number; }

        // Same structure, different data types
        type UserResponse    = ApiResponse<User>;
        type ProductResponse = ApiResponse<Product>;
        type ListResponse<T> = ApiResponse<T[]>;
      `)}
      <h2>Generic Constraints</h2>
      ${code('typescript', `
        // Constrain T to only types that have a .length property
        function logLength<T extends { length: number }>(item: T): T {
          console.log(\`Length: \${item.length}\`);
          return item;
        }

        logLength("hello");        // ✅ string has .length
        logLength([1, 2, 3]);      // ✅ arrays have .length
        logLength({ length: 42 }); // ✅ object with length property
        logLength(42);             // ❌ number has no .length

        // keyof constraint — ensures K is a valid key of T
        function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
          return obj[key];
        }

        const user = { id: 1, name: "Alice", age: 30 };
        getProperty(user, "name"); // ✅ type: string
        getProperty(user, "id");   // ✅ type: number
        getProperty(user, "xyz");  // ❌ Error: not a key of User
      `)}
      <h2>Generic Classes</h2>
      ${code('typescript', `
        class Stack<T> {
          private items: T[] = [];

          push(item: T): void {
            this.items.push(item);
          }

          pop(): T | undefined {
            return this.items.pop();
          }

          peek(): T | undefined {
            return this.items[this.items.length - 1];
          }

          get size(): number {
            return this.items.length;
          }
        }

        const numStack = new Stack<number>();
        numStack.push(1);
        numStack.push(2);
        numStack.pop(); // type: number | undefined

        const strStack = new Stack<string>();
        strStack.push("hello");
      `)}
    `;
  }

  function lessonContent_Enums() {
    return `
      <h1>Enums</h1>
      <div class="lesson-meta">
        <span class="lesson-badge lesson-badge--intermediate">Intermediate</span>
        <span class="lesson-meta__time">⏱ 8 min read</span>
      </div>
      <p>Enums let you define a set of named constants, making code more readable and preventing invalid values.</p>
      <h2>Numeric Enums</h2>
      ${code('typescript', `
        enum Direction {
          Up,    // 0
          Down,  // 1
          Left,  // 2
          Right  // 3
        }

        function move(direction: Direction): void {
          if (direction === Direction.Up) {
            console.log("Moving up!");
          }
        }

        move(Direction.Up); // ✅
        move(0);            // ✅ (numeric enums allow this)
        move(99);           // ✅ but no type error — a quirk of numeric enums
      `)}
      <h2>String Enums (Preferred)</h2>
      ${code('typescript', `
        enum Status {
          Active   = "ACTIVE",
          Inactive = "INACTIVE",
          Pending  = "PENDING",
          Banned   = "BANNED"
        }

        function getStatusLabel(status: Status): string {
          const labels: Record<Status, string> = {
            [Status.Active]:   "Active User",
            [Status.Inactive]: "Inactive",
            [Status.Pending]:  "Awaiting Approval",
            [Status.Banned]:   "Account Banned"
          };
          return labels[status];
        }

        getStatusLabel(Status.Active); // "Active User"
      `)}
      ${callout('tip', '💡', 'Modern Alternative: Union Types', 'Many TypeScript developers prefer using string literal union types instead of enums: <code>type Status = "ACTIVE" | "INACTIVE" | "PENDING"</code>. They\'re simpler, work better with JSON, and are easier to use in conditional checks.')}
      <h2>Const Enums (Optimized)</h2>
      ${code('typescript', `
        // const enums are inlined at compile time — zero runtime overhead
        const enum HttpMethod {
          GET = "GET",
          POST = "POST",
          PUT = "PUT",
          DELETE = "DELETE"
        }

        const method = HttpMethod.GET; // Compiled to: const method = "GET"
      `)}
    `;
  }

  function lessonContent_TypeAssertions() {
    return `
      <h1>Type Assertions</h1>
      <div class="lesson-meta">
        <span class="lesson-badge lesson-badge--intermediate">Intermediate</span>
        <span class="lesson-meta__time">⏱ 8 min read</span>
      </div>
      <p>Type assertions let you tell TypeScript "trust me, I know this type better than you do." Use them sparingly and carefully.</p>
      <h2>The as Keyword</h2>
      ${code('typescript', `
        // When you know more than TypeScript's inference
        const canvas = document.getElementById("myCanvas") as HTMLCanvasElement;
        const ctx = canvas.getContext("2d")!; // Non-null assertion

        // Asserting JSON responses from APIs
        const response = await fetch("/api/user");
        const user = (await response.json()) as User;

        // ❌ Bad — lying to TypeScript:
        const num = "hello" as unknown as number; // Double assertion bypasses checks
      `)}
      <h2>Non-null Assertion Operator (!)</h2>
      ${code('typescript', `
        // Tell TypeScript a value is never null/undefined
        const button = document.querySelector(".btn")!;
        button.addEventListener("click", () => console.log("clicked"));

        // Use only when you're CERTAIN the value exists
        // If it is null/undefined, you'll get a runtime error

        // Safer alternative: optional chaining
        document.querySelector(".btn")?.addEventListener("click", () => {});
      `)}
      ${callout('warning', '⚠️', 'Use with Caution', 'Type assertions bypass TypeScript\'s safety checks. They\'re appropriate when you know something TypeScript can\'t infer, but using them too liberally defeats the purpose of TypeScript. Prefer type guards when possible.')}
    `;
  }

  function lessonContent_Modules() {
    return `
      <h1>Modules & Imports</h1>
      <div class="lesson-meta">
        <span class="lesson-badge lesson-badge--intermediate">Intermediate</span>
        <span class="lesson-meta__time">⏱ 10 min read</span>
      </div>
      <p>TypeScript supports the modern ES Module system (import/export) and adds type-level imports for types only.</p>
      <h2>Named Exports</h2>
      ${code('typescript', `
        // utils.ts
        export function formatDate(date: Date): string {
          return date.toLocaleDateString();
        }

        export const MAX_RETRIES = 3;

        export interface Config {
          apiUrl: string;
          timeout: number;
        }

        // main.ts
        import { formatDate, MAX_RETRIES, Config } from "./utils";
      `)}
      <h2>Default Exports</h2>
      ${code('typescript', `
        // UserService.ts
        export default class UserService {
          async getUser(id: number): Promise<User> {
            return fetch(\`/api/users/\${id}\`).then(r => r.json());
          }
        }

        // main.ts
        import UserService from "./UserService";
        const service = new UserService();
      `)}
      <h2>Type-Only Imports</h2>
      ${code('typescript', `
        // Import only for type checking — erased at compile time
        import type { User, Product } from "./types";
        import type { ApiResponse } from "./api";

        // Mixing type and value imports
        import { UserService, type User } from "./user";
        //        ↑ value          ↑ type only
      `)}
      <h2>Re-exporting & Barrel Files</h2>
      ${code('typescript', `
        // index.ts — barrel file that re-exports everything
        export { UserService } from "./UserService";
        export { ProductService } from "./ProductService";
        export type { User } from "./types/User";
        export type { Product } from "./types/Product";

        // Now consumers can import from one place:
        import { UserService, ProductService } from "./services";
        import type { User, Product } from "./services";
      `)}
    `;
  }

  /* ── ADVANCED LESSONS ──────────────────────────────────── */

  function lessonContent_AdvancedGenerics() {
    return `
      <h1>Advanced Generics</h1>
      <div class="lesson-meta">
        <span class="lesson-badge lesson-badge--advanced">Advanced</span>
        <span class="lesson-meta__time">⏱ 18 min read</span>
      </div>
      <p>Advanced generics unlock patterns that make your APIs both flexible and strictly type-safe.</p>
      <h2>Generic Constraints with keyof</h2>
      ${code('typescript', `
        // Safe property accessor
        function pluck<T, K extends keyof T>(objects: T[], key: K): T[K][] {
          return objects.map(obj => obj[key]);
        }

        const users = [
          { id: 1, name: "Alice", age: 30 },
          { id: 2, name: "Bob",   age: 25 },
        ];

        const names = pluck(users, "name"); // type: string[]
        const ids   = pluck(users, "id");   // type: number[]
        const ages  = pluck(users, "age");  // type: number[]
      `)}
      <h2>Conditional Constraints</h2>
      ${code('typescript', `
        // Only accept arrays — return the element type
        type Flatten<T> = T extends Array<infer Item> ? Item : T;

        type A = Flatten<string[]>;  // string
        type B = Flatten<number[]>;  // number
        type C = Flatten<string>;    // string (not an array, passthrough)

        // Unwrap promises
        type Awaited<T> = T extends Promise<infer R> ? Awaited<R> : T;

        type D = Awaited<Promise<string>>;          // string
        type E = Awaited<Promise<Promise<number>>>; // number
      `)}
      <h2>Generic Builder Pattern</h2>
      ${code('typescript', `
        class QueryBuilder<T extends object> {
          private filters: Partial<T> = {};
          private _limit: number = 50;

          where<K extends keyof T>(key: K, value: T[K]): this {
            this.filters[key] = value;
            return this;
          }

          limit(n: number): this {
            this._limit = n;
            return this;
          }

          build(): { filters: Partial<T>; limit: number } {
            return { filters: this.filters, limit: this._limit };
          }
        }

        interface User { id: number; name: string; role: string; }

        const query = new QueryBuilder<User>()
          .where("role", "admin")   // ✅ Type-safe key and value!
          .where("name", "Alice")   // ✅
          .limit(10)
          .build();
      `)}
    `;
  }

  function lessonContent_UtilityTypes() {
    return `
      <h1>Utility Types</h1>
      <div class="lesson-meta">
        <span class="lesson-badge lesson-badge--advanced">Advanced</span>
        <span class="lesson-meta__time">⏱ 15 min read</span>
      </div>
      <p>TypeScript ships with built-in utility types that transform and compose types. Mastering them will dramatically reduce boilerplate.</p>
      <h2>Partial&lt;T&gt; and Required&lt;T&gt;</h2>
      ${code('typescript', `
        interface User {
          id: number;
          name: string;
          email: string;
          bio: string;
        }

        // Partial — all properties become optional
        type UpdateUserDto = Partial<User>;
        // { id?: number; name?: string; email?: string; bio?: string }

        // Required — all optional properties become required
        type StrictUser = Required<UpdateUserDto>;
        // Back to the original — all required

        function updateUser(id: number, changes: Partial<User>): User {
          // Can update just some fields
          return { ...getUser(id), ...changes };
        }
      `)}
      <h2>Pick&lt;T, K&gt; and Omit&lt;T, K&gt;</h2>
      ${code('typescript', `
        interface User {
          id: number;
          name: string;
          email: string;
          password: string;
          createdAt: Date;
        }

        // Pick specific fields
        type PublicUser = Pick<User, "id" | "name" | "email">;
        // { id: number; name: string; email: string }

        // Omit specific fields
        type UserWithoutPassword = Omit<User, "password">;
        // { id, name, email, createdAt } — no password!

        // Common pattern: DTO types
        type CreateUserDto = Omit<User, "id" | "createdAt">;
        type UpdateUserDto = Partial<Omit<User, "id" | "createdAt">>;
      `)}
      <h2>Record&lt;K, V&gt;</h2>
      ${code('typescript', `
        // Map from keys to values with specific types
        type RolePermissions = Record<"admin" | "user" | "guest", string[]>;

        const permissions: RolePermissions = {
          admin: ["read", "write", "delete"],
          user:  ["read", "write"],
          guest: ["read"]
        };

        // Dynamic key mapping
        type HttpStatusMap = Record<number, string>;
        const statusMessages: HttpStatusMap = {
          200: "OK",
          404: "Not Found",
          500: "Internal Server Error"
        };
      `)}
      <h2>Exclude, Extract, NonNullable</h2>
      ${code('typescript', `
        type Status = "active" | "inactive" | "pending" | "banned";

        // Exclude — remove types from a union
        type AllowedStatus = Exclude<Status, "banned">;
        // "active" | "inactive" | "pending"

        // Extract — keep only certain types from a union
        type ActiveTypes = Extract<Status, "active" | "pending">;
        // "active" | "pending"

        // NonNullable — remove null and undefined
        type SafeString = NonNullable<string | null | undefined>;
        // string
      `)}
      <h2>ReturnType and Parameters</h2>
      ${code('typescript', `
        function fetchUsers(page: number, limit: number): Promise<User[]> {
          return fetch(\`/api/users?page=\${page}&limit=\${limit}\`).then(r => r.json());
        }

        // Extract the return type without duplicating it
        type FetchResult = ReturnType<typeof fetchUsers>;
        // Promise<User[]>

        // Extract parameter types
        type FetchParams = Parameters<typeof fetchUsers>;
        // [page: number, limit: number]

        // Useful for wrapper functions:
        function cachedFetch(...args: Parameters<typeof fetchUsers>) {
          const cacheKey = JSON.stringify(args);
          // ... cache logic
          return fetchUsers(...args);
        }
      `)}
    `;
  }

  function lessonContent_TypeInference() {
    return `
      <h1>Type Inference</h1>
      <div class="lesson-meta">
        <span class="lesson-badge lesson-badge--advanced">Advanced</span>
        <span class="lesson-meta__time">⏱ 10 min read</span>
      </div>
      <p>TypeScript's type inference engine is powerful — understanding it lets you write less verbose code without losing safety.</p>
      <h2>Basic Inference</h2>
      ${code('typescript', `
        // TypeScript infers from initialization
        let name = "Alice";            // string
        let count = 0;                 // number
        let items = ["a", "b"];        // string[]
        let tuple = [1, "hello"];      // (string | number)[]

        // as const — narrow to literal types
        let status = "active" as const;          // type: "active" (not string)
        let config = { env: "prod" } as const;   // { readonly env: "prod" }
      `)}
      <h2>Infer in Conditional Types</h2>
      ${code('typescript', `
        // Extract the first argument type of a function
        type FirstArg<T> = T extends (first: infer F, ...rest: any[]) => any
          ? F : never;

        function greet(name: string, age: number) {}
        type Name = FirstArg<typeof greet>; // string

        // Extract element type from array
        type ElementType<T> = T extends (infer E)[] ? E : never;
        type A = ElementType<string[]>;  // string
        type B = ElementType<User[]>;    // User

        // Unpack promise
        type UnwrapPromise<T> = T extends Promise<infer R> ? R : T;
        type Resolved = UnwrapPromise<Promise<number>>; // number
      `)}
      <h2>Widening vs Narrowing</h2>
      ${code('typescript', `
        // TypeScript "widens" types in some contexts:
        let x = "hello";      // widened to: string (not "hello")
        const y = "hello";    // literal: "hello" (const prevents widening)

        // Control widening with as const:
        const routes = ["/", "/about", "/contact"] as const;
        // type: readonly ["/", "/about", "/contact"]
        // Not: string[]

        type Route = typeof routes[number]; // "/" | "/about" | "/contact"
      `)}
    `;
  }

  function lessonContent_ConditionalTypes() {
    return `
      <h1>Conditional Types</h1>
      <div class="lesson-meta">
        <span class="lesson-badge lesson-badge--advanced">Advanced</span>
        <span class="lesson-meta__time">⏱ 15 min read</span>
      </div>
      <p>Conditional types allow types to branch based on conditions — like if/else for the type system.</p>
      <h2>Basic Conditional Types</h2>
      ${code('typescript', `
        // Syntax: T extends Condition ? TrueType : FalseType
        type IsString<T> = T extends string ? true : false;

        type A = IsString<string>;  // true
        type B = IsString<number>;  // false
        type C = IsString<"hello">; // true (string literal extends string)

        // More useful example:
        type NonNullable<T> = T extends null | undefined ? never : T;

        type D = NonNullable<string | null>;     // string
        type E = NonNullable<number | undefined>; // number
      `)}
      <h2>Distributive Conditional Types</h2>
      ${code('typescript', `
        // When T is a union, the condition is applied to EACH member
        type WrapInArray<T> = T extends any ? T[] : never;

        type F = WrapInArray<string | number>;
        // string[] | number[]   (NOT (string | number)[])

        // Prevent distribution with square brackets:
        type NoDistribute<T> = [T] extends [any] ? T[] : never;
        type G = NoDistribute<string | number>;
        // (string | number)[]
      `)}
      <h2>Infer in Conditional Types</h2>
      ${code('typescript', `
        // Extract return type from function
        type MyReturnType<T> = T extends (...args: any[]) => infer R ? R : never;

        function getUser(): User { return {} as User; }
        type H = MyReturnType<typeof getUser>; // User

        // Extract the element type from a Promise
        type PromiseValue<T> = T extends Promise<infer V> ? PromiseValue<V> : T;
        type I = PromiseValue<Promise<Promise<string>>>; // string

        // Practical: make all function returns async
        type Asyncify<T extends (...args: any[]) => any> =
          T extends (...args: infer A) => infer R
            ? (...args: A) => Promise<R>
            : never;
      `)}
    `;
  }

  function lessonContent_MappedTypes() {
    return `
      <h1>Mapped Types</h1>
      <div class="lesson-meta">
        <span class="lesson-badge lesson-badge--advanced">Advanced</span>
        <span class="lesson-meta__time">⏱ 15 min read</span>
      </div>
      <p>Mapped types transform existing types by iterating over their keys, applying modifiers or changing value types.</p>
      <h2>Basic Mapped Types</h2>
      ${code('typescript', `
        type Readonly<T> = {
          readonly [K in keyof T]: T[K];
        };

        type Partial<T> = {
          [K in keyof T]?: T[K];
        };

        // Custom: make all values nullable
        type Nullable<T> = {
          [K in keyof T]: T[K] | null;
        };

        interface User { id: number; name: string; }
        type NullableUser = Nullable<User>;
        // { id: number | null; name: string | null }
      `)}
      <h2>Remapping Keys</h2>
      ${code('typescript', `
        // Prefix all keys with "get"
        type Getters<T> = {
          [K in keyof T as \`get\${Capitalize<string & K>}\`]: () => T[K];
        };

        interface User { id: number; name: string; }
        type UserGetters = Getters<User>;
        // { getId: () => number; getName: () => string }

        // Filter properties by value type
        type OnlyStrings<T> = {
          [K in keyof T as T[K] extends string ? K : never]: T[K];
        };

        type StringProps = OnlyStrings<{ id: number; name: string; email: string }>;
        // { name: string; email: string }
      `)}
      <h2>Real-World: Event System</h2>
      ${code('typescript', `
        type EventMap = {
          click: MouseEvent;
          keydown: KeyboardEvent;
          resize: UIEvent;
        };

        // Generate typed event handler methods
        type EventHandlers = {
          [K in keyof EventMap as \`on\${Capitalize<K>}\`]: (event: EventMap[K]) => void;
        };

        // { onClick: (event: MouseEvent) => void;
        //   onKeydown: (event: KeyboardEvent) => void;
        //   onResize: (event: UIEvent) => void; }
      `)}
    `;
  }

  function lessonContent_DeclarationFiles() {
    return `
      <h1>Declaration Files (.d.ts)</h1>
      <div class="lesson-meta">
        <span class="lesson-badge lesson-badge--advanced">Advanced</span>
        <span class="lesson-meta__time">⏱ 12 min read</span>
      </div>
      <p>Declaration files describe the types of existing JavaScript libraries, enabling TypeScript to type-check code that uses them.</p>
      <h2>What are .d.ts Files?</h2>
      ${code('typescript', `
        // math-utils.d.ts — describes a JavaScript library
        declare function add(a: number, b: number): number;
        declare function multiply(a: number, b: number): number;
        declare const PI: number;

        declare interface MathOptions {
          precision?: number;
          rounding?: "up" | "down" | "nearest";
        }

        declare function format(n: number, opts?: MathOptions): string;

        export { add, multiply, PI, format };
        export type { MathOptions };
      `)}
      <h2>Module Augmentation</h2>
      ${code('typescript', `
        // Extend an existing module's types
        // express-custom.d.ts
        import "express";

        declare module "express" {
          interface Request {
            user?: {
              id: number;
              role: "admin" | "user";
            };
          }
        }

        // Now in your Express handlers:
        app.get("/profile", (req, res) => {
          // req.user is typed correctly!
          if (req.user?.role === "admin") {
            res.json({ admin: true });
          }
        });
      `)}
      <h2>Global Declarations</h2>
      ${code('typescript', `
        // globals.d.ts
        declare global {
          interface Window {
            analytics: {
              track(event: string, data?: object): void;
              identify(userId: string): void;
            };
          }

          // Global constants injected by build tools
          const __DEV__: boolean;
          const __VERSION__: string;
        }

        export {}; // Make this a module (required for declare global)
      `)}
    `;
  }

  function lessonContent_APIs() {
    return `
      <h1>TypeScript with APIs</h1>
      <div class="lesson-meta">
        <span class="lesson-badge lesson-badge--advanced">Advanced</span>
        <span class="lesson-meta__time">⏱ 15 min read</span>
      </div>
      <p>TypeScript shines when working with APIs. You can model your data layer with precision, ensuring type safety from API call to UI rendering.</p>
      <h2>Typing Fetch Responses</h2>
      ${code('typescript', `
        interface User {
          id: number;
          name: string;
          email: string;
          role: "admin" | "user";
        }

        interface PaginatedResponse<T> {
          data: T[];
          total: number;
          page: number;
          perPage: number;
          hasNextPage: boolean;
        }

        async function fetchUsers(page = 1): Promise<PaginatedResponse<User>> {
          const res = await fetch(\`/api/users?page=\${page}\`);

          if (!res.ok) {
            throw new Error(\`HTTP \${res.status}: \${res.statusText}\`);
          }

          return res.json() as Promise<PaginatedResponse<User>>;
        }
      `)}
      <h2>Generic API Client</h2>
      ${code('typescript', `
        type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

        interface RequestOptions<TBody = unknown> {
          method?: HttpMethod;
          body?: TBody;
          headers?: Record<string, string>;
        }

        async function apiRequest<TResponse, TBody = unknown>(
          endpoint: string,
          options: RequestOptions<TBody> = {}
        ): Promise<TResponse> {
          const { method = "GET", body, headers = {} } = options;

          const response = await fetch(\`/api\${endpoint}\`, {
            method,
            headers: {
              "Content-Type": "application/json",
              ...headers
            },
            body: body ? JSON.stringify(body) : undefined
          });

          if (!response.ok) {
            throw new ApiError(response.status, await response.text());
          }

          return response.json();
        }

        // Usage — fully type-safe:
        const users = await apiRequest<User[]>("/users");
        const user  = await apiRequest<User, Partial<User>>("/users/1", {
          method: "PUT",
          body: { name: "Alice Updated" }
        });
      `)}
      <h2>Error Handling with Types</h2>
      ${code('typescript', `
        class ApiError extends Error {
          constructor(
            public readonly status: number,
            public readonly body: string
          ) {
            super(\`API Error \${status}: \${body}\`);
            this.name = "ApiError";
          }
        }

        type Result<T, E = ApiError> =
          | { ok: true;  data: T }
          | { ok: false; error: E };

        async function safeApiRequest<T>(
          endpoint: string
        ): Promise<Result<T>> {
          try {
            const data = await apiRequest<T>(endpoint);
            return { ok: true, data };
          } catch (error) {
            if (error instanceof ApiError) {
              return { ok: false, error };
            }
            throw error; // Re-throw unexpected errors
          }
        }

        // Caller handles both cases safely:
        const result = await safeApiRequest<User[]>("/users");
        if (result.ok) {
          console.log(result.data); // User[] — no error field
        } else {
          console.error(result.error.status); // number — no data field
        }
      `)}
      ${callout('tip', '💡', 'Pro Tip: Use Zod for Runtime Validation', 'TypeScript only checks types at compile time — API responses are not guaranteed to match your interface at runtime. Libraries like Zod let you define a schema that both validates at runtime AND generates TypeScript types automatically.')}
    `;
  }

  /* ============================================================
     RENDER ENGINE
  ============================================================ */

  const LEVELS = ['beginner', 'intermediate', 'advanced'];

  /** Get current lesson id from URL hash or return first lesson */
  function getCurrentLessonId() {
    const hash = window.location.hash.slice(1);
    const found = LESSONS.find(function (l) { return l.id === hash; });
    return found ? hash : LESSONS[0].id;
  }

  /** Find lesson object by id */
  function getLessonById(id) {
    return LESSONS.find(function (l) { return l.id === id; });
  }

  /** Find index of lesson */
  function getLessonIndex(id) {
    return LESSONS.findIndex(function (l) { return l.id === id; });
  }

  /** Render sidebar navigation */
  function renderSidebar(activeLessonId) {
    const sidebar = document.getElementById('lessonSidebar');
    if (!sidebar) return;

    const completed = Progress.load();
    const totalCompleted = Object.keys(completed).length;

    sidebar.innerHTML = `
      <div class="sidebar__header">
        <p class="sidebar__title">Progress</p>
        <div class="sidebar__progress">
          <div class="sidebar__progress-bar">
            <div class="sidebar__progress-fill" style="width: ${Math.round(totalCompleted / LESSONS.length * 100)}%"></div>
          </div>
          <span class="sidebar__progress-text">${totalCompleted}/${LESSONS.length}</span>
        </div>
      </div>
      ${LEVELS.map(function (level) {
        const levelLessons = LESSONS.filter(function (l) { return l.level === level; });
        return `
          <div class="sidebar__section" data-level="${level}">
            <div class="sidebar__section-header" onclick="toggleSection(this)">
              <span class="sidebar__section-title">${level}</span>
              <span class="sidebar__section-badge sidebar__section-badge--${level}">${levelLessons.length}</span>
              <svg class="sidebar__chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="6 9 12 15 18 9"/></svg>
            </div>
            <div class="sidebar__list" style="max-height: 9999px;">
              ${levelLessons.map(function (lesson) {
                const isDone = !!completed[lesson.id];
                const isActive = lesson.id === activeLessonId;
                return `
                  <a href="#${lesson.id}"
                     class="sidebar__item ${isActive ? 'sidebar__item--active' : ''} ${isDone ? 'sidebar__item--done' : ''}"
                     onclick="loadLesson('${lesson.id}')">
                    <span class="sidebar__item-check"></span>
                    ${lesson.title}
                  </a>`;
              }).join('')}
            </div>
          </div>`;
      }).join('')}
    `;
  }

  /** Render the main lesson content area */
  function renderLesson(lessonId) {
    const lesson = getLessonById(lessonId);
    const contentEl = document.getElementById('lessonContent');
    if (!lesson || !contentEl) return;

    const idx = getLessonIndex(lessonId);
    const prev = idx > 0 ? LESSONS[idx - 1] : null;
    const next = idx < LESSONS.length - 1 ? LESSONS[idx + 1] : null;

    const isComplete = Progress.isComplete(lessonId);

    contentEl.innerHTML = `
      <article class="lesson-article">
        ${lesson.content()}
        <div class="lesson-complete-bar">
          <button class="btn btn--${isComplete ? 'ghost' : 'primary'}" id="markCompleteBtn" onclick="toggleLessonComplete('${lessonId}')">
            ${isComplete ? '✓ Completed — Mark Incomplete' : 'Mark as Complete'}
          </button>
        </div>
        <nav class="lesson-nav" aria-label="Lesson navigation">
          ${prev ? `
            <a href="#${prev.id}" class="lesson-nav__btn lesson-nav__btn--prev" onclick="loadLesson('${prev.id}')">
              <span class="lesson-nav__label">← Previous</span>
              <span class="lesson-nav__title">${prev.title}</span>
            </a>` : '<div></div>'}
          ${next ? `
            <a href="#${next.id}" class="lesson-nav__btn lesson-nav__btn--next" onclick="loadLesson('${next.id}')">
              <span class="lesson-nav__label">Next →</span>
              <span class="lesson-nav__title">${next.title}</span>
            </a>` : '<div></div>'}
        </nav>
      </article>
    `;

    // Apply syntax highlighting to all code blocks
    Highlight.highlightAll();

    // Scroll to top of content
    contentEl.scrollTop = 0;
    window.scrollTo(0, 0);
  }

  /* ============================================================
     PUBLIC API — attached to window for inline handler access
  ============================================================ */

  window.loadLesson = function (lessonId) {
    window.location.hash = lessonId;
    renderLesson(lessonId);
    renderSidebar(lessonId);
  };

  window.toggleSection = function (headerEl) {
    const section = headerEl.closest('.sidebar__section');
    section.classList.toggle('is-collapsed');
  };

  window.toggleLessonComplete = function (lessonId) {
    Progress.toggle(lessonId);
    renderSidebar(lessonId);
    renderLesson(lessonId);
  };

  window.copyCode = function (btn) {
    const pre = btn.closest('.code-block').querySelector('pre');
    const text = pre.textContent || '';
    navigator.clipboard.writeText(text.trim()).then(function () {
      btn.classList.add('copied');
      btn.innerHTML = `
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
          <polyline points="20 6 9 17 4 12"/>
        </svg>
        Copied!`;
      setTimeout(function () {
        btn.classList.remove('copied');
        btn.innerHTML = `
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <rect x="9" y="9" width="13" height="13" rx="2"/>
            <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/>
          </svg>
          Copy`;
      }, 2000);
    });
  };

  /** Initialize the lessons page */
  function init() {
    const isSidebar = !!document.getElementById('lessonSidebar');
    if (!isSidebar) return;

    const lessonId = getCurrentLessonId();
    renderSidebar(lessonId);
    renderLesson(lessonId);

    // Handle browser back/forward
    window.addEventListener('hashchange', function () {
      const id = window.location.hash.slice(1);
      const lesson = getLessonById(id);
      if (lesson) {
        renderLesson(id);
        renderSidebar(id);
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
