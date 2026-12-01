import React, { useState, useMemo } from "react";
import { Check, Copy, Terminal, FileCode2, ChevronDown, ChevronUp } from "lucide-react";

type Language = "tsx" | "ts" | "jsx" | "css" | "bash" | "sh" | "json";

interface CodeBlockProps {
  code: string;
  language?: Language;
  filename?: string;
  showLineNumbers?: boolean;
  collapsible?: boolean;
  maxHeight?: number;
  embedded?: boolean;
  hideCopy?: boolean;
  className?: string;
}

interface Token {
  type:
    | "keyword"
    | "string"
    | "comment"
    | "tag"
    | "attr"
    | "number"
    | "function"
    | "punctuation"
    | "command"
    | "plain";
  value: string;
}

const TS_KEYWORDS = new Set([
  "import",
  "export",
  "from",
  "default",
  "function",
  "return",
  "const",
  "let",
  "var",
  "type",
  "interface",
  "extends",
  "implements",
  "new",
  "true",
  "false",
  "null",
  "undefined",
  "if",
  "else",
  "as",
  "async",
  "await",
]);

const BASH_COMMANDS = new Set([
  "bun",
  "npm",
  "pnpm",
  "yarn",
  "npx",
  "bunx",
  "add",
  "install",
  "run",
  "dev",
  "build",
]);

function tokenizeLine(line: string, language: Language): Token[] {
  if (language === "bash" || language === "sh") {
    const tokens: Token[] = [];
    const regex = /(#.*$)|("[^"]*"|'[^']*')|(\s+)|(--?[\w-]+)|([^\s"']+)/g;
    let match: RegExpExecArray | null;
    let isFirstWord = true;
    while ((match = regex.exec(line)) !== null) {
      const [full, comment, str, space, flag, word] = match;
      if (comment) {
        tokens.push({ type: "comment", value: comment });
      } else if (str) {
        tokens.push({ type: "string", value: str });
      } else if (space) {
        tokens.push({ type: "plain", value: space });
      } else if (flag) {
        tokens.push({ type: "attr", value: flag });
        isFirstWord = false;
      } else if (word) {
        if (isFirstWord || BASH_COMMANDS.has(word)) {
          tokens.push({ type: isFirstWord ? "command" : "keyword", value: word });
          isFirstWord = false;
        } else {
          tokens.push({ type: "string", value: word });
        }
      } else {
        tokens.push({ type: "plain", value: full });
      }
    }
    return tokens;
  }

  if (language === "css") {
    const tokens: Token[] = [];
    const regex = /(\/\*.*?\*\/)|(@[\w-]+)|("[^"]*"|'[^']*')|(--[\w-]+)|([a-zA-Z-]+(?=\s*:))|([{}();:,])|(\s+)|([^\s{}();:,"']+)/g;
    let match: RegExpExecArray | null;
    while ((match = regex.exec(line)) !== null) {
      const [full, comment, atRule, str, customProp, prop, punct, space, other] = match;
      if (comment) tokens.push({ type: "comment", value: comment });
      else if (atRule) tokens.push({ type: "keyword", value: atRule });
      else if (str) tokens.push({ type: "string", value: str });
      else if (customProp) tokens.push({ type: "tag", value: customProp });
      else if (prop) tokens.push({ type: "attr", value: prop });
      else if (punct) tokens.push({ type: "punctuation", value: punct });
      else if (space) tokens.push({ type: "plain", value: space });
      else tokens.push({ type: "plain", value: other ?? full });
    }
    return tokens;
  }

  // TSX / TS / JSX / JSON tokenizer
  const tokens: Token[] = [];
  const regex =
    /(\/\/.*$|\/\*.*?\*\/)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`)|(<\/?[A-Za-z][A-Za-z0-9.]*)|(\b[A-Za-z_][\w-]*(?==))|(\b\d+(?:\.\d+)?\b)|(\b[A-Za-z_$][\w$]*(?=\s*\())|(\b[A-Za-z_$][\w$]*\b)|([{}()[\].,:;<>/?=+*&|!~-]+)|(\s+)/g;

  let match: RegExpExecArray | null;
  while ((match = regex.exec(line)) !== null) {
    const [full, comment, str, jsxTag, jsxAttr, num, fnCall, ident, punct, space] = match;
    if (comment) {
      tokens.push({ type: "comment", value: comment });
    } else if (str) {
      tokens.push({ type: "string", value: str });
    } else if (jsxTag) {
      const prefix = jsxTag.startsWith("</") ? "</" : "<";
      const name = jsxTag.slice(prefix.length);
      tokens.push({ type: "punctuation", value: prefix });
      tokens.push({ type: "tag", value: name });
    } else if (jsxAttr) {
      tokens.push({ type: "attr", value: jsxAttr });
    } else if (num) {
      tokens.push({ type: "number", value: num });
    } else if (fnCall) {
      if (TS_KEYWORDS.has(fnCall)) {
        tokens.push({ type: "keyword", value: fnCall });
      } else {
        tokens.push({ type: "function", value: fnCall });
      }
    } else if (ident) {
      if (TS_KEYWORDS.has(ident)) {
        tokens.push({ type: "keyword", value: ident });
      } else if (/^[A-Z]/.test(ident)) {
        tokens.push({ type: "tag", value: ident });
      } else {
        tokens.push({ type: "plain", value: ident });
      }
    } else if (punct) {
      tokens.push({ type: "punctuation", value: punct });
    } else if (space) {
      tokens.push({ type: "plain", value: space });
    } else {
      tokens.push({ type: "plain", value: full });
    }
  }
  return tokens;
}

const TOKEN_CLASSES: Record<Token["type"], string> = {
  keyword: "text-violet-600 dark:text-violet-400 font-medium",
  string: "text-emerald-600 dark:text-emerald-400",
  comment: "text-zinc-400 dark:text-zinc-500 italic",
  tag: "text-sky-600 dark:text-sky-400",
  attr: "text-amber-600 dark:text-amber-300",
  number: "text-rose-600 dark:text-rose-400",
  function: "text-indigo-600 dark:text-indigo-300",
  punctuation: "text-zinc-400 dark:text-zinc-500",
  command: "text-fuchsia-600 dark:text-fuchsia-400 font-semibold",
  plain: "text-zinc-800 dark:text-zinc-200",
};

export function CodeBlock({
  code,
  language = "tsx",
  filename,
  showLineNumbers = true,
  collapsible = false,
  maxHeight = 360,
  embedded = false,
  hideCopy = false,
  className = "",
}: CodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const [expanded, setExpanded] = useState(false);

  const trimmed = useMemo(() => code.replace(/^\n+|\n+$/g, ""), [code]);
  const lines = useMemo(() => trimmed.split("\n"), [trimmed]);
  const isLong = collapsible && lines.length > 14;

  const tokenizedLines = useMemo(
    () => lines.map((line) => tokenizeLine(line, language)),
    [lines, language]
  );

  const handleCopy = () => {
    navigator.clipboard?.writeText(trimmed);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const isShell = language === "bash" || language === "sh";

  return (
    <div
      className={`group relative overflow-hidden ${
        embedded
          ? "bg-zinc-50/90 dark:bg-[#09090d]"
          : "rounded-2xl border border-zinc-200/90 dark:border-zinc-800/90 bg-zinc-50/90 dark:bg-[#09090d] shadow-sm dark:shadow-none"
      } ${className}`}
    >
      {/* Code Header Bar */}
      {(filename || !embedded) && (
        <div className="flex items-center justify-between border-b border-zinc-200/80 dark:border-zinc-800/80 bg-white/70 dark:bg-zinc-900/50 px-4 py-2.5">
          <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
            {isShell ? (
              <Terminal className="h-3.5 w-3.5 text-violet-500" />
            ) : (
              <FileCode2 className="h-3.5 w-3.5 text-violet-500" />
            )}
            <span className="font-mono font-medium text-zinc-700 dark:text-zinc-300">
              {filename ?? language.toUpperCase()}
            </span>
            {filename && (
              <span className="rounded-md bg-zinc-100 dark:bg-zinc-800/80 px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                {language}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={handleCopy}
            aria-label="Copy code"
            className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-2.5 py-1 text-xs font-medium text-zinc-600 dark:text-zinc-300 hover:border-violet-500/40 hover:text-zinc-950 dark:hover:text-white transition-all cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-500" />
                <span className="text-emerald-600 dark:text-emerald-400">Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>
      )}

      {/* Floating copy button when embedded without header */}
      {embedded && !filename && !hideCopy && (
        <button
          type="button"
          onClick={handleCopy}
          aria-label="Copy code"
          className="absolute right-3 top-3 z-10 inline-flex items-center gap-1.5 rounded-lg border border-zinc-200/80 dark:border-zinc-800 bg-white/90 dark:bg-zinc-900/90 backdrop-blur-md px-2.5 py-1.5 text-xs font-medium text-zinc-600 dark:text-zinc-300 hover:border-violet-500/40 hover:text-zinc-950 dark:hover:text-white transition-all cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-500" />
              <span className="text-emerald-600 dark:text-emerald-400">Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              <span>Copy</span>
            </>
          )}
        </button>
      )}

      {/* Code Content */}
      <div
        className="relative overflow-x-auto transition-all"
        style={isLong && !expanded ? { maxHeight: `${maxHeight}px`, overflowY: "hidden" } : undefined}
      >
        <pre className="p-4 sm:p-5 font-mono text-[13px] leading-6">
          <code>
            {tokenizedLines.map((tokens, i) => (
              <div key={i} className="table-row">
                {showLineNumbers && !isShell && (
                  <span className="table-cell select-none pr-5 text-right text-xs text-zinc-400/70 dark:text-zinc-600">
                    {i + 1}
                  </span>
                )}
                {isShell && (
                  <span className="table-cell select-none pr-3 text-violet-500/80">$</span>
                )}
                <span className="table-cell whitespace-pre">
                  {tokens.length === 0
                    ? "\n"
                    : tokens.map((token, j) => (
                        <span key={j} className={TOKEN_CLASSES[token.type]}>
                          {token.value}
                        </span>
                      ))}
                </span>
              </div>
            ))}
          </code>
        </pre>

        {/* Bottom fade for collapsed code */}
        {isLong && !expanded && (
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-zinc-50 dark:from-[#09090d] to-transparent" />
        )}
      </div>

      {/* Expand / Collapse toggle */}
      {isLong && (
        <div className="flex justify-center border-t border-zinc-200/70 dark:border-zinc-800/70 bg-white/50 dark:bg-zinc-900/30 py-2">
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1 text-xs font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white transition-colors cursor-pointer"
          >
            {expanded ? (
              <>
                <ChevronUp className="h-3.5 w-3.5" />
                Collapse code
              </>
            ) : (
              <>
                <ChevronDown className="h-3.5 w-3.5" />
                Expand full code ({lines.length} lines)
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
}
