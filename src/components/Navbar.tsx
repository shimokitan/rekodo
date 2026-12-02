import React from "react";
import { Search, Sun, Moon, Github, Command } from "lucide-react";

export type ActivePage = "overview" | "docs";

interface NavbarProps {
  activePage: ActivePage;
  onNavigate: (page: ActivePage) => void;
  theme: "dark" | "light";
  onToggleTheme: () => void;
  onOpenSearch: () => void;
}

export function Navbar({
  activePage,
  onNavigate,
  theme,
  onToggleTheme,
  onOpenSearch,
}: NavbarProps) {
  const navItems: { id: ActivePage; label: string }[] = [
    { id: "docs", label: "Docs" },
  ];

  return (
    <header className="sticky top-0 z-40 h-16 w-full bg-white/80 dark:bg-black/80 backdrop-blur-2xl transition-colors">
      <div className="relative mx-auto flex h-full max-w-[1400px] items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left: Brand Identity (no hover on text) */}
        <div className="flex items-center min-w-[120px] sm:min-w-[160px]">
          <button
            onClick={() => onNavigate("overview")}
            className="flex items-center gap-2.5 text-left focus:outline-none cursor-pointer"
          >
            <img
              src="/assets/logo-duo-dark.svg"
              alt="Rekodo"
              className="h-5 w-5 sm:h-6 sm:w-6"
            />

            <div className="flex items-center gap-2">
              <span className="font-semibold text-base sm:text-lg tracking-tight text-zinc-950 dark:text-white select-none">
                Rekodo
              </span>
              <span className="rounded-full border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 px-2 py-0.5 font-mono text-[10px] font-medium text-zinc-600 dark:text-zinc-400">
                v0.1.7
              </span>
            </div>
          </button>
        </div>

        {/* Center: Navigation Links */}
        <nav className="hidden md:flex items-center justify-center absolute left-1/2 -translate-x-1/2">
          {navItems.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`relative rounded-lg px-3.5 py-1.5 text-sm font-medium transition-colors cursor-pointer ${
                  isActive
                    ? "text-zinc-950 dark:text-white bg-zinc-100 dark:bg-zinc-800/80"
                    : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white hover:bg-zinc-100/70 dark:hover:bg-zinc-900/70"
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute inset-x-3 -bottom-[17px] h-0.5 rounded-full bg-violet-500" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right: Search, Theme, GitHub */}
        <div className="flex items-center gap-2.5">
          <button
            onClick={onOpenSearch}
            className="group flex h-9 items-center gap-3 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-100/70 dark:bg-zinc-900/70 px-3 text-xs text-zinc-500 dark:text-zinc-400 hover:border-zinc-300 dark:hover:border-zinc-700 hover:text-zinc-900 dark:hover:text-zinc-200 transition-all cursor-pointer"
          >
            <Search className="h-3.5 w-3.5" />
            <span className="hidden sm:inline pr-4">Quick search...</span>
            <kbd className="hidden sm:inline-flex items-center gap-0.5 rounded border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 px-1.5 py-0.5 font-mono text-[10px] font-medium text-zinc-500 dark:text-zinc-400">
              <Command className="h-2.5 w-2.5" />K
            </kbd>
          </button>

          <button
            onClick={onToggleTheme}
            aria-label="Toggle theme"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/70 text-zinc-600 dark:text-zinc-400 hover:border-violet-500/50 hover:text-zinc-950 dark:hover:text-white transition-all cursor-pointer"
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </button>

          <a
            href="https://github.com/shimokitan/rekodo"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub repository"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/70 text-zinc-600 dark:text-zinc-400 hover:border-violet-500/50 hover:text-zinc-950 dark:hover:text-white transition-all"
          >
            <Github className="h-4 w-4" />
          </a>
        </div>
      </div>

      {/* Mobile Nav Bar */}
      <div className="flex md:hidden items-center justify-center gap-2 border-t border-zinc-200 dark:border-zinc-800 bg-white/95 dark:bg-zinc-950/95 px-4 py-2">
        {navItems.map((item) => {
          const isActive = activePage === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`rounded-md px-3 py-1 text-xs font-medium transition-colors cursor-pointer ${
                isActive
                  ? "bg-violet-500/15 text-violet-600 dark:text-violet-300 border border-violet-500/30"
                  : "text-zinc-500 hover:text-zinc-900 dark:hover:text-white"
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>
    </header>
  );
}
