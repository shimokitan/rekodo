import React, { useEffect, useState } from "react";
import { Search, Github, Menu, X, ArrowRight } from "lucide-react";
import { SearchModal } from "./SearchModal";

interface Props {
  activeNav: "overview" | "docs";
}

export default function InteractiveNav({ activeNav }: Props) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setSearchOpen(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const navItems = [
    { href: "/docs/introduction", label: "Docs", id: "docs" },
  ];

  const isHome = activeNav === "overview";

  return (
    <>
      {isHome ? (
        /* Animated Navbar for Homepage: matches docs container width (max-w-[1400px]), smoothly animates to floating glass pill on scroll */
        <div className="sticky top-0 z-40 w-full transition-all duration-300 pointer-events-none">
          <div
            className={`mx-auto transition-all duration-300 pointer-events-auto ${
              isScrolled
                ? "pt-3 sm:pt-4 max-w-4xl px-3 sm:px-4"
                : "pt-0 max-w-[1400px] px-3 sm:px-6 lg:px-8"
            }`}
          >
            <header
              className={`relative flex items-center justify-between border transition-all duration-300 ${
                isScrolled
                  ? "h-13 sm:h-14 rounded-full border-white/10 bg-zinc-950/70 sm:bg-zinc-950/45 px-3.5 sm:px-6 backdrop-blur-2xl backdrop-saturate-150 shadow-[0_8px_32px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.08)]"
                  : "h-14 sm:h-16 rounded-none border-transparent bg-black/80 px-0 backdrop-blur-2xl shadow-none"
              }`}
            >
              {/* Top Accent Line */}
              {isScrolled && (
                <div className="pointer-events-none absolute top-0 inset-x-8 sm:inset-x-12 h-px bg-gradient-to-r from-transparent via-violet-400/50 to-transparent transition-all duration-300" />
              )}

              {/* Left: Brand (no hover color change on text) */}
              <div className="flex items-center min-w-[120px] sm:min-w-[160px]">
                <a
                  href="/"
                  className="flex items-center gap-2 text-left focus:outline-none cursor-pointer"
                >
                  <img
                    src="/assets/logo-duo-dark.svg"
                    alt="Rekodo"
                    className="h-5 w-5 sm:h-6 sm:w-6"
                  />
                  <span className="font-semibold text-sm sm:text-base tracking-tight text-white select-none">
                    Rekodo
                  </span>
                </a>
              </div>

              {/* Center: Docs Navigation Link */}
              <nav className="hidden md:flex items-center justify-center absolute left-1/2 -translate-x-1/2">
                {navItems.map((item) => {
                  const isActive = activeNav === item.id;
                  return (
                    <a
                      key={item.id}
                      href={item.href}
                      className={`rounded-full px-4 py-1.5 text-xs sm:text-sm font-medium transition-colors ${
                        isActive
                          ? "text-white bg-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]"
                          : "text-zinc-400 hover:text-white hover:bg-white/5"
                      }`}
                    >
                      {item.label}
                    </a>
                  );
                })}
              </nav>

              {/* Right controls */}
              <div className="flex items-center gap-1.5 sm:gap-2">
                <button
                  onClick={() => setSearchOpen(true)}
                  type="button"
                  aria-label="Quick search"
                  className="group flex h-8 items-center gap-2 rounded-full border border-white/10 bg-white/5 px-2.5 sm:px-3 text-xs text-zinc-300 hover:border-white/20 hover:bg-white/10 hover:text-white transition-all cursor-pointer"
                >
                  <Search className="h-3.5 w-3.5 text-zinc-400 group-hover:text-zinc-200" />
                  <span className="hidden sm:inline pr-1 text-zinc-400 group-hover:text-zinc-200">
                    Search...
                  </span>
                  <span className="hidden sm:inline-flex items-center gap-0.5 font-mono text-[10px]">
                    <kbd className="rounded-full border border-white/10 bg-white/5 px-1.5 py-0.5 text-zinc-300 font-semibold">
                      Ctrl
                    </kbd>
                    <kbd className="rounded-full border border-white/10 bg-white/5 px-1.5 py-0.5 text-zinc-300 font-semibold">
                      K
                    </kbd>
                  </span>
                </button>

                <a
                  href="https://github.com/rekodoui/react"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub repository"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/5 text-zinc-300 hover:border-violet-400/50 hover:bg-white/10 hover:text-white transition-all"
                >
                  <Github className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                </a>

                {/* Mobile Menu Button */}
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen((o) => !o)}
                  aria-label="Toggle navigation menu"
                  aria-expanded={mobileMenuOpen}
                  className="flex md:hidden h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/5 text-zinc-300 hover:text-white hover:bg-white/10 transition-colors"
                >
                  {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
                </button>
              </div>
            </header>

            {/* Mobile Collapsible Dropdown */}
            {mobileMenuOpen && (
              <div className="md:hidden mt-2 mx-3 sm:mx-4 rounded-2xl border border-white/10 bg-zinc-950/95 p-3 backdrop-blur-2xl shadow-2xl">
                <nav className="flex flex-col gap-1">
                  {navItems.map((item) => {
                    const isActive = activeNav === item.id;
                    return (
                      <a
                        key={item.id}
                        href={item.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`flex items-center justify-between rounded-xl px-3 py-2 text-sm font-medium transition-colors ${
                          isActive
                            ? "bg-violet-500/15 text-violet-400 font-semibold"
                            : "text-zinc-400 hover:bg-white/5 hover:text-white"
                        }`}
                      >
                        <span>{item.label}</span>
                        <ArrowRight className="h-3.5 w-3.5 text-zinc-600" />
                      </a>
                    );
                  })}
                </nav>
              </div>
            )}
          </div>
        </div>
      ) : (
        /* Full-Width Navbar for Docs (plain version, no badge) */
        <header className="sticky top-0 z-40 h-14 sm:h-16 w-full bg-black/80 backdrop-blur-2xl transition-colors">
          <div className="relative mx-auto flex h-full max-w-[1400px] items-center justify-between px-3 sm:px-6 lg:px-8">
            {/* Left: Brand (no hover on text) */}
            <div className="flex items-center min-w-[120px] sm:min-w-[160px]">
              <a
                href="/"
                className="flex items-center gap-2 sm:gap-2.5 text-left focus:outline-none cursor-pointer"
              >
                <img
                  src="/assets/logo-duo-dark.svg"
                  alt="Rekodo"
                  className="h-5 w-5 sm:h-6 sm:w-6"
                />

                <div className="flex items-baseline gap-2">
                  <span className="font-semibold text-sm sm:text-base tracking-tight text-white select-none">
                    Rekodo
                  </span>
                  <span className="font-mono text-[11px] sm:text-xs text-zinc-500">
                    v0.1.4
                  </span>
                </div>
              </a>
            </div>

            {/* Center: Nav links */}
            <nav className="hidden md:flex items-center justify-center absolute left-1/2 -translate-x-1/2">
              {navItems.map((item) => {
                const isActive = activeNav === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    className={`relative rounded-lg px-3.5 py-1.5 text-sm font-medium transition-colors ${
                      isActive
                        ? "text-white bg-zinc-800/80"
                        : "text-zinc-400 hover:text-white hover:bg-zinc-900/70"
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <span className="absolute inset-x-3 -bottom-[17px] sm:-bottom-[19px] h-0.5 rounded-full bg-violet-500" />
                    )}
                  </a>
                );
              })}
            </nav>

            {/* Right controls */}
            <div className="flex items-center gap-2 sm:gap-2.5">
              <button
                onClick={() => setSearchOpen(true)}
                type="button"
                className="group flex h-8 sm:h-9 items-center gap-2 sm:gap-3 rounded-lg border border-zinc-800 bg-zinc-900/70 px-2.5 sm:px-3 text-xs text-zinc-400 hover:border-zinc-700 hover:text-zinc-200 transition-all cursor-pointer"
              >
                <Search className="h-3.5 w-3.5" />
                <span className="hidden sm:inline pr-2">Quick search...</span>
                <span className="hidden sm:inline-flex items-center gap-1 font-mono text-[10px]">
                  <kbd className="rounded-[3px] border border-zinc-700 bg-zinc-800 px-1 py-0.5 text-zinc-300 shadow-[0_1.5px_0_0_#27272a] font-semibold">
                    Ctrl
                  </kbd>
                  <kbd className="rounded-[3px] border border-zinc-700 bg-zinc-800 px-1.5 py-0.5 text-zinc-300 shadow-[0_1.5px_0_0_#27272a] font-semibold">
                    K
                  </kbd>
                </span>
              </button>

              <a
                href="https://github.com/rekodoui/react"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub repository"
                className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900/70 text-zinc-400 hover:border-violet-500/50 hover:text-white transition-all"
              >
                <Github className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              </a>
            </div>
          </div>
        </header>
      )}

      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelect={(page, section) => {
          setSearchOpen(false);
          if (page === "overview") window.location.href = "/";
          else if (page === "docs") {
            window.location.href = section ? `/docs/${section}` : "/docs/introduction";
          }
        }}
      />
    </>
  );
}
