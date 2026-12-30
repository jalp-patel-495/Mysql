import { useState } from 'react';
import { Check, Copy } from 'lucide-react';

const SQL_KEYWORDS = new Set([
  'CREATE', 'DATABASE', 'DATABASES', 'IF', 'NOT', 'EXISTS', 'SHOW', 'USE',
  'DROP', 'TABLE', 'TABLES', 'DESCRIBE', 'ALTER', 'ADD', 'MODIFY', 'RENAME',
  'COLUMN', 'TO', 'INT', 'VARCHAR', 'DECIMAL', 'DATE', 'TIME', 'DATETIME',
  'TIMESTAMP', 'PRIMARY', 'KEY', 'FOREIGN', 'REFERENCES', 'UNIQUE', 'CHECK',
  'DEFAULT', 'CONSTRAINT', 'AUTO_INCREMENT', 'INDEX', 'ON', 'VIEW', 'AS',
  'SELECT', 'DISTINCT', 'FROM', 'WHERE', 'ORDER', 'BY', 'ASC', 'DESC',
  'AND', 'OR', 'INSERT', 'INTO', 'VALUES', 'UPDATE', 'SET', 'DELETE',
  'TRUNCATE', 'LIMIT', 'OFFSET', 'IS', 'NULL', 'LIKE', 'IN', 'BETWEEN',
  'JOIN', 'INNER', 'LEFT', 'RIGHT', 'CROSS', 'UNION', 'ALL', 'GROUP',
  'HAVING', 'ANY', 'CASE', 'WHEN', 'THEN', 'ELSE', 'END', 'PREPARE',
  'EXECUTE', 'USING', 'DEALLOCATE', 'DELIMITER', 'PROCEDURE', 'BEGIN',
  'CALL', 'CURRENT_TIMESTAMP', 'COUNT', 'SUM', 'AVG', 'MIN', 'MAX',
  'IFNULL', 'COALESCE', 'ISNULL', 'CURDATE', 'CURTIME', 'NOW', 'YEAR',
]);

const PYTHON_KEYWORDS = new Set([
  'import', 'from', 'def', 'return', 'if', 'else', 'for', 'in', 'as', 'with',
  'True', 'False', 'None',
]);

function tokenizeLine(line, language) {
  const tokens = [];
  let i = 0;

  while (i < line.length) {
    // Comments (-- or # or /* */)
    if (
      (language === 'sql' && line.slice(i, i + 2) === '--') ||
      line[i] === '#'
    ) {
      tokens.push({ type: 'comment', value: line.slice(i) });
      break;
    }

    if (language === 'sql' && line.slice(i, i + 2) === '/*') {
      const endIdx = line.indexOf('*/', i + 2);
      if (endIdx !== -1) {
        tokens.push({ type: 'comment', value: line.slice(i, endIdx + 2) });
        i = endIdx + 2;
        continue;
      } else {
        tokens.push({ type: 'comment', value: line.slice(i) });
        break;
      }
    }

    // Multi-line comment continuation heuristic
    if (language === 'sql' && line.trim().endsWith('*/') && !line.includes('/*')) {
      tokens.push({ type: 'comment', value: line.slice(i) });
      break;
    }

    // Single or double quoted strings
    if (line[i] === "'" || line[i] === '"') {
      const quote = line[i];
      let j = i + 1;
      while (j < line.length) {
        if (line[j] === '\\') {
          j += 2;
          continue;
        }
        if (line[j] === quote) {
          j += 1;
          break;
        }
        j += 1;
      }
      tokens.push({ type: 'string', value: line.slice(i, j) });
      i = j;
      continue;
    }

    // Numbers
    if (/[0-9]/.test(line[i]) && (i === 0 || !/[A-Za-z_]/.test(line[i - 1]))) {
      let j = i;
      while (j < line.length && /[0-9.]/.test(line[j])) j += 1;
      tokens.push({ type: 'number', value: line.slice(i, j) });
      i = j;
      continue;
    }

    // Identifiers / Keywords
    if (/[A-Za-z_@]/.test(line[i])) {
      let j = i + 1;
      while (j < line.length && /[A-Za-z0-9_]/.test(line[j])) j += 1;
      const word = line.slice(i, j);
      if (language === 'python') {
        if (PYTHON_KEYWORDS.has(word)) {
          tokens.push({ type: 'keyword', value: word });
        } else if (line[j] === '(') {
          tokens.push({ type: 'function', value: word });
        } else {
          tokens.push({ type: 'plain', value: word });
        }
      } else {
        if (SQL_KEYWORDS.has(word.toUpperCase())) {
          tokens.push({ type: 'keyword', value: word });
        } else if (word.startsWith('@')) {
          tokens.push({ type: 'variable', value: word });
        } else {
          tokens.push({ type: 'plain', value: word });
        }
      }
      i = j;
      continue;
    }

    // Operators / Punctuation
    if (/[=<>!+\-*/%,;().?]/.test(line[i])) {
      tokens.push({ type: 'operator', value: line[i] });
      i += 1;
      continue;
    }

    // Whitespace or other characters
    let j = i + 1;
    while (j < line.length && !/[A-Za-z0-9_@'"#\-=<>!+*/%,;().?]/.test(line[j])) {
      j += 1;
    }
    tokens.push({ type: 'plain', value: line.slice(i, j) });
    i = j;
  }

  return tokens;
}

function renderHighlightedCode(code, language) {
  const lines = code.split('\n');
  let inBlockComment = false;

  return lines.map((line, idx) => {
    const trimmed = line.trim();
    let lineTokens;

    if (inBlockComment) {
      lineTokens = [{ type: 'comment', value: line }];
      if (trimmed.includes('*/')) {
        inBlockComment = false;
      }
    } else if (language === 'sql' && trimmed.startsWith('/*') && !trimmed.includes('*/')) {
      inBlockComment = true;
      lineTokens = [{ type: 'comment', value: line }];
    } else {
      lineTokens = tokenizeLine(line, language);
    }

    return (
      <div key={idx} className="table-row">
        <span className="table-cell select-none pr-4 text-right text-xs text-[#94A3B8] dark:text-slate-500 w-9 align-top">
          {idx + 1}
        </span>
        <span className="table-cell whitespace-pre text-[#111827] dark:text-slate-100">
          {lineTokens.length === 0
            ? ' '
            : lineTokens.map((tok, tIdx) => {
                if (tok.type === 'keyword') {
                  return (
                    <span
                      key={tIdx}
                      className="text-[#2563EB] dark:text-blue-400 font-semibold"
                    >
                      {tok.value}
                    </span>
                  );
                }
                if (tok.type === 'string' || tok.type === 'number' || tok.type === 'function') {
                  return (
                    <span
                      key={tIdx}
                      className="text-[#16A34A] dark:text-emerald-400"
                    >
                      {tok.value}
                    </span>
                  );
                }
                if (tok.type === 'comment') {
                  return (
                    <span
                      key={tIdx}
                      className="text-[#64748B] dark:text-slate-400 italic"
                    >
                      {tok.value}
                    </span>
                  );
                }
                if (tok.type === 'variable') {
                  return (
                    <span
                      key={tIdx}
                      className="text-[#2563EB] dark:text-sky-300"
                    >
                      {tok.value}
                    </span>
                  );
                }
                if (tok.type === 'operator') {
                  return (
                    <span
                      key={tIdx}
                      className="text-[#475569] dark:text-slate-300"
                    >
                      {tok.value}
                    </span>
                  );
                }
                return <span key={tIdx}>{tok.value}</span>;
              })}
        </span>
      </div>
    );
  });
}

export default function CodeBlock({ code, label, language = 'sql' }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback for clipboard restrictions
      const textarea = document.createElement('textarea');
      textarea.value = code;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <div className="rounded-xl border border-[#E5E7EB] dark:border-slate-700/80 bg-[#F3F4F6] dark:bg-slate-900 overflow-hidden">
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-[#E5E7EB] dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-800/70">
        <div className="flex items-center gap-2 min-w-0">
          <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-semibold uppercase tracking-wide bg-[#2563EB]/10 text-[#2563EB] dark:bg-blue-500/15 dark:text-blue-300">
            {language}
          </span>
          {label && (
            <span className="text-xs font-medium text-[#64748B] dark:text-slate-400 truncate">
              {label}
            </span>
          )}
        </div>
        <button
          type="button"
          onClick={handleCopy}
          aria-label="Copy SQL code"
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium border border-[#E5E7EB] dark:border-slate-700 bg-white dark:bg-slate-800 text-[#111827] dark:text-slate-200 hover:border-[#2563EB] hover:text-[#2563EB] dark:hover:text-blue-400 transition-colors cursor-pointer shrink-0"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-[#16A34A]" />
              <span className="text-[#16A34A] dark:text-emerald-400">Copied</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              <span>Copy Code</span>
            </>
          )}
        </button>
      </div>
      <div className="p-4 overflow-x-auto">
        <pre className="font-mono text-[13.5px] leading-6 m-0">
          <code className="table w-full font-mono bg-transparent p-0">
            {renderHighlightedCode(code, language)}
          </code>
        </pre>
      </div>
    </div>
  );
}
