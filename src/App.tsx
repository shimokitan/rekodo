import React, { useEffect, useState } from "react";
import { Navbar, type ActivePage } from "./components/Navbar";
import { OverviewPage } from "./components/OverviewPage";
import { DocsPage } from "./components/DocsPage";
import { SearchModal } from "./components/SearchModal";

export default function App() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [activePage, setActivePage] = useState<ActivePage>("overview");
  const [docSection, setDocSection] = useState<string>("introduction");
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
      root.setAttribute("data-theme", "dark");
    } else {
      root.classList.remove("dark");
      root.setAttribute("data-theme", "light");
    }
  }, [theme]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setSearchOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleNavigate = (page: ActivePage, section?: string) => {
    setActivePage(page);
    if (section) setDocSection(section);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="relative min-h-screen flex flex-col bg-white dark:bg-black text-zinc-950 dark:text-zinc-50 transition-colors">
      {/* Subtle Film Noise Overlay */}
      <div className="rkd-noise hidden dark:block" />

      {/* Top Glassmorphic Navbar */}
      <Navbar
        activePage={activePage}
        onNavigate={(page) => handleNavigate(page)}
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
        onOpenSearch={() => setSearchOpen(true)}
      />

      {/* Main Content */}
      <div className="relative z-10 flex-1">
        {activePage === "overview" && <OverviewPage onNavigate={handleNavigate} />}
        {activePage === "docs" && <DocsPage initialSection={docSection} />}
      </div>

      {/* Footer */}
      <footer className="relative z-10 border-t border-zinc-200/80 dark:border-zinc-800/80 bg-zinc-50/70 dark:bg-zinc-950/60 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1400px] flex-col sm:flex-row items-center justify-between gap-4 px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center gap-2.5">
            <div className="h-2.5 w-2.5 rotate-45 rounded-[1px] bg-violet-600 dark:bg-violet-500" />
            <span className="text-xs font-semibold text-zinc-600 dark:text-zinc-400">
              Rekodo
            </span>
          </div>
          <div className="text-xs text-zinc-500">
            Apache-2.0 License
          </div>
        </div>
      </footer>

      {/* Quick Search Modal */}
      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelect={handleNavigate}
      />
    </div>
  );
}
