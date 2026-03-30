/**
 * highlight.js — Lightweight TypeScript syntax highlighter
 * Covers: keywords, types, strings, comments, numbers, functions, operators
 */

const Highlight = (function () {
  'use strict';

  // TypeScript + JS keywords
  const KEYWORDS = new Set([
    'abstract', 'any', 'as', 'async', 'await', 'boolean', 'break', 'case',
    'catch', 'class', 'const', 'constructor', 'continue', 'declare', 'default',
    'delete', 'do', 'else', 'enum', 'export', 'extends', 'false', 'finally',
    'for', 'from', 'function', 'get', 'if', 'implements', 'import', 'in',
    'instanceof', 'interface', 'keyof', 'let', 'module', 'namespace', 'never',
    'new', 'null', 'number', 'object', 'of', 'override', 'private', 'protected',
    'public', 'readonly', 'return', 'set', 'static', 'string', 'super', 'switch',
    'symbol', 'this', 'throw', 'true', 'try', 'type', 'typeof', 'undefined',
    'unknown', 'var', 'void', 'while', 'with', 'yield',
  ]);

  // Built-in types and utility types
  const TYPES = new Set([
    'Array', 'Boolean', 'Date', 'Error', 'Function', 'Map', 'Number',
    'Object', 'Promise', 'Proxy', 'Record', 'Reflect', 'RegExp', 'Set',
    'String', 'Symbol', 'WeakMap', 'WeakSet', 'Partial', 'Required', 'Pick',
    'Omit', 'Exclude', 'Extract', 'NonNullable', 'ReturnType', 'Parameters',
    'ConstructorParameters', 'InstanceType', 'Awaited', 'Readonly',
    'console', 'Math', 'JSON', 'window', 'document', 'process',
  ]);

  /** Escape HTML special chars */
  function escapeHtml(str) {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /** Wrap text in a token span */
  function token(cls, text) {
    return `<span class="${cls}">${text}</span>`;
  }

  /**
   * Main highlight function.
   * Processes source line by line, applying token patterns.
   * @param {string} source - Raw TypeScript/JavaScript source code
   * @returns {string} HTML string with syntax highlighting spans
   */
  function highlight(source) {
    const lines = source.split('\n');

    const result = lines.map(function (line) {
      return highlightLine(line);
    });

    return result.join('\n');
  }

  /** Highlight a single line of code */
  function highlightLine(line) {
    // Check for single-line comment
    const trimmed = line.trimStart();
    const indent = line.slice(0, line.length - trimmed.length);

    if (trimmed.startsWith('//')) {
      return escapeHtml(indent) + token('token-comment', escapeHtml(trimmed));
    }

    return tokenizeLine(line);
  }

  /** Tokenize a line character by character */
  function tokenizeLine(line) {
    let output = '';
    let i = 0;

    while (i < line.length) {
      const ch = line[i];

      // String literals (single, double, backtick)
      if (ch === '"' || ch === "'" || ch === '`') {
        const { str, len } = readString(line, i);
        output += token('token-string', escapeHtml(str));
        i += len;
        continue;
      }

      // Numbers
      if (/[0-9]/.test(ch) && (i === 0 || !/\w/.test(line[i - 1]))) {
        const { str, len } = readNumber(line, i);
        output += token('token-number', escapeHtml(str));
        i += len;
        continue;
      }

      // Identifiers and keywords
      if (/[a-zA-Z_$]/.test(ch)) {
        const { str, len } = readIdentifier(line, i);
        const next = line[i + len];

        if (KEYWORDS.has(str)) {
          output += token('token-keyword', escapeHtml(str));
        } else if (TYPES.has(str)) {
          output += token('token-type', escapeHtml(str));
        } else if (next === '(') {
          output += token('token-function', escapeHtml(str));
        } else if (/^[A-Z]/.test(str)) {
          output += token('token-type', escapeHtml(str));
        } else {
          output += token('token-variable', escapeHtml(str));
        }

        i += len;
        continue;
      }

      // Operators
      if (/[=!<>+\-*/%&|^~?:]/.test(ch)) {
        output += token('token-operator', escapeHtml(ch));
        i++;
        continue;
      }

      // Punctuation
      if (/[{}()\[\];,.]/.test(ch)) {
        output += token('token-punctuation', escapeHtml(ch));
        i++;
        continue;
      }

      // Default — whitespace and other chars
      output += escapeHtml(ch);
      i++;
    }

    return output;
  }

  /** Read a string literal starting at index i */
  function readString(line, i) {
    const quote = line[i];
    let j = i + 1;
    while (j < line.length) {
      if (line[j] === '\\') { j += 2; continue; }
      if (line[j] === quote) { j++; break; }
      j++;
    }
    return { str: line.slice(i, j), len: j - i };
  }

  /** Read a numeric literal starting at index i */
  function readNumber(line, i) {
    let j = i;
    while (j < line.length && /[0-9._xXbBoO]/.test(line[j])) j++;
    return { str: line.slice(i, j), len: j - i };
  }

  /** Read an identifier starting at index i */
  function readIdentifier(line, i) {
    let j = i;
    while (j < line.length && /[\w$]/.test(line[j])) j++;
    return { str: line.slice(i, j), len: j - i };
  }

  /**
   * Apply highlighting to all .code-block elements on the page.
   * Expects: <pre><code>raw source</code></pre> inside .code-block
   */
  function highlightAll() {
    const blocks = document.querySelectorAll('.code-block pre code');
    blocks.forEach(function (codeEl) {
      const raw = codeEl.textContent || '';
      codeEl.innerHTML = highlight(raw);
    });
  }

  return { highlight, highlightAll };
})();
