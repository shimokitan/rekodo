import React, { useEffect, useRef, useState } from "react";
import {
  Search,
  Github,
  Menu,
  X,
  ArrowRight,
  ChevronDown,
  Layers,
  Disc3,
} from "lucide-react";
import { SearchModal } from "./SearchModal";

interface Props {
  activeNav: "overview" | "docs" | "player";
}

const PRODUCTS = [
  {
    id: "ui",
    name: "Rekodo UI",
    href: "/",
    description: "Tactile React UI primitives for indie music & audio apps.",
    badge: null as string | null,
    icon: Layers,
  },
  {
    id: "player",
    name: "Rekodo Player",
    href: "/player",
    description:
      "Headless audio & video engine with streaming, chapters, and React hooks.",
    badge: "Experimental",
    icon: Disc3,
  },
];

const DOCS_LINKS = [
  {
    id: "ui-docs",
    name: "Rekodo UI",
    href: "/docs/introduction",
    description: "Components, theming, and API reference for @rekodo/react.",
    badge: null as string | null,
    icon: Layers,
  },
  {
    id: "player-docs",
    name: "Rekodo Player",
    href: "/docs/player/introduction",
    description: "Headless audio, video, HLS/DASH streaming, and React hooks.",
    badge: "Experimental",
    icon: Disc3,
  },
];

export default function InteractiveNav({ activeNav }: Props) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [docsOpen, setDocsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const productsRef = useRef<HTMLDivElement | null>(null);
  const docsRef = useRef<HTMLDivElement | null>(null);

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
        setProductsOpen(false);
        setDocsOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (!productsOpen && !docsOpen) return;
    const onPointerDown = (e: MouseEvent) => {
      const target = e.target as Node;
      if (productsRef.current && !productsRef.current.contains(target)) {
        setProductsOpen(false);
      }
      if (docsRef.current && !docsRef.current.contains(target)) {
        setDocsOpen(false);
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, [productsOpen, docsOpen]);

  const isHome = activeNav === "overview" || activeNav === "player";

  const productsDropdown = (pill: boolean) => (
    <div ref={productsRef} className="relative">
      <button
        type="button"
        onClick={() => {
          setDocsOpen(false);
          setProductsOpen((prev) => !prev);
        }}
        aria-expanded={productsOpen}
        aria-haspopup="menu"
        className={`inline-flex items-center gap-1.5 font-medium transition-colors cursor-pointer ${
          pill
            ? `rounded-full px-4 py-1.5 text-xs sm:text-sm ${
                productsOpen || activeNav === "overview" || activeNav === "player"
                  ? "text-white bg-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]"
                  : "text-zinc-400 hover:text-white hover:bg-white/5"
              }`
            : `rounded-lg px-3.5 py-1.5 text-sm ${
                productsOpen
                  ? "text-white bg-zinc-800/80"
                  : "text-zinc-400 hover:text-white hover:bg-zinc-900/70"
              }`
        }`}
      >
        <span>Products</span>
        <ChevronDown
          className={`h-3.5 w-3.5 transition-transform duration-200 ${
            productsOpen ? "rotate-180 text-violet-400" : "text-zinc-500"
          }`}
        />
      </button>

      {productsOpen && (
        <div
          role="menu"
          className="absolute left-1/2 -translate-x-1/2 top-full mt-3 w-[340px] rounded-2xl border border-zinc-800/90 bg-zinc-950/95 p-2 backdrop-blur-2xl shadow-[0_16px_48px_rgba(0,0,0,0.75)]"
        >
          <div className="px-2.5 pt-1.5 pb-2 font-mono text-[10px] uppercase tracking-widest text-zinc-500">
            Ecosystem
          </div>
          <div className="flex flex-col gap-1">
            {PRODUCTS.map((product) => {
              const Icon = product.icon;
              const isCurrent =
                (product.id === "ui" && activeNav === "overview") ||
                (product.id === "player" && activeNav === "player");
              return (
                <a
                  key={product.id}
                  href={product.href}
                  role="menuitem"
                  onClick={() => setProductsOpen(false)}
                  className={`group flex items-start gap-3 rounded-xl p-2.5 transition-colors ${
                    isCurrent
                      ? "bg-zinc-900/90 border border-zinc-800"
                      : "border border-transparent hover:bg-zinc-900/70 hover:border-zinc-800/80"
                  }`}
                >
                  <div
                    className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                      isCurrent
                        ? "border-violet-500/40 bg-violet-500/15 text-violet-300"
                        : "border-zinc-800 bg-zinc-900 text-zinc-400 group-hover:border-violet-500/30 group-hover:text-violet-300"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-zinc-100 group-hover:text-white">
                        {product.name}
                      </span>
                      {product.badge && (
                        <span className="rounded-full border border-violet-500/35 bg-violet-500/15 px-2 py-0.5 font-mono text-[10px] font-medium text-violet-300">
                          {product.badge}
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 text-xs leading-relaxed text-zinc-400">
                      {product.description}
                    </p>
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );

  const docsDropdown = (pill: boolean) => (
    <div ref={docsRef} className="relative">
      <button
        type="button"
        onClick={() => {
          setProductsOpen(false);
          setDocsOpen((prev) => !prev);
        }}
        aria-expanded={docsOpen}
        aria-haspopup="menu"
        className={`relative inline-flex items-center gap-1.5 font-medium transition-colors cursor-pointer ${
          pill
            ? `rounded-full px-4 py-1.5 text-xs sm:text-sm ${
                docsOpen || activeNav === "docs"
                  ? "text-white bg-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]"
                  : "text-zinc-400 hover:text-white hover:bg-white/5"
              }`
            : `rounded-lg px-3.5 py-1.5 text-sm ${
                docsOpen || activeNav === "docs"
                  ? "text-white bg-zinc-800/80"
                  : "text-zinc-400 hover:text-white hover:bg-zinc-900/70"
              }`
        }`}
      >
        <span>Docs</span>
        <ChevronDown
          className={`h-3.5 w-3.5 transition-transform duration-200 ${
            docsOpen ? "rotate-180 text-violet-400" : "text-zinc-500"
          }`}
        />
        {!pill && activeNav === "docs" && (
          <span className="absolute inset-x-3 -bottom-[17px] sm:-bottom-[19px] h-0.5 rounded-full bg-violet-500" />
        )}
      </button>

      {docsOpen && (
        <div
          role="menu"
          className="absolute left-1/2 -translate-x-1/2 top-full mt-3 w-[340px] rounded-2xl border border-zinc-800/90 bg-zinc-950/95 p-2 backdrop-blur-2xl shadow-[0_16px_48px_rgba(0,0,0,0.75)]"
        >
          <div className="px-2.5 pt-1.5 pb-2 font-mono text-[10px] uppercase tracking-widest text-zinc-500">
            Documentation
          </div>
          <div className="flex flex-col gap-1">
            {DOCS_LINKS.map((doc) => {
              const Icon = doc.icon;
              return (
                <a
                  key={doc.id}
                  href={doc.href}
                  role="menuitem"
                  onClick={() => setDocsOpen(false)}
                  className="group flex items-start gap-3 rounded-xl border border-transparent p-2.5 transition-colors hover:bg-zinc-900/70 hover:border-zinc-800/80"
                >
                  <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900 text-zinc-400 group-hover:border-violet-500/30 group-hover:text-violet-300 transition-colors">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-zinc-100 group-hover:text-white">
                        {doc.name}
                      </span>
                      {doc.badge && (
                        <span className="rounded-full border border-violet-500/35 bg-violet-500/15 px-2 py-0.5 font-mono text-[10px] font-medium text-violet-300">
                          {doc.badge}
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 text-xs leading-relaxed text-zinc-400">
                      {doc.description}
                    </p>
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );

  const searchButton = (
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
  );

  const githubLink = (
    <a
      href="https://github.com/rekododev/rekodo"
      target="_blank"
      rel="noreferrer"
      aria-label="GitHub repository"
      className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/5 text-zinc-300 hover:border-violet-400/50 hover:bg-white/10 hover:text-white transition-all"
    >
      <Github className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
    </a>
  );

  return (
    <>
      {isHome ? (
        /* Animated Navbar for Homepage & Product Pages */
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
                  ? "h-13 sm:h-14 rounded-full border-white/10 bg-zinc-950/95 md:bg-zinc-950/45 px-3.5 sm:px-6 md:backdrop-blur-2xl md:backdrop-saturate-150 shadow-[0_8px_32px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.08)]"
                  : "h-14 sm:h-16 rounded-none border-transparent bg-black/95 md:bg-black/80 px-0 md:backdrop-blur-2xl shadow-none"
              }`}
            >
              {/* Top Accent Line */}
              {isScrolled && (
                <div className="pointer-events-none absolute top-0 inset-x-8 sm:inset-x-12 h-px bg-gradient-to-r from-transparent via-violet-400/50 to-transparent transition-all duration-300" />
              )}

              {/* Left: Brand */}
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

              {/* Center: Products Dropdown + Docs Dropdown */}
              <nav className="hidden md:flex items-center justify-center gap-1 absolute left-1/2 -translate-x-1/2">
                {productsDropdown(true)}
                {docsDropdown(true)}
              </nav>

              {/* Right controls */}
              <div className="flex items-center gap-1.5 sm:gap-2">
                {searchButton}
                {githubLink}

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
              <div className="md:hidden mt-2 mx-3 sm:mx-4 rounded-2xl border border-white/10 bg-zinc-950/98 p-3 shadow-2xl">
                <div className="px-2 pb-1.5 font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                  Products
                </div>
                <nav className="flex flex-col gap-1">
                  {PRODUCTS.map((product) => {
                    const Icon = product.icon;
                    return (
                      <a
                        key={product.id}
                        href={product.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className="flex items-start gap-2.5 rounded-xl px-2.5 py-2 text-zinc-300 hover:bg-white/5 hover:text-white transition-colors"
                      >
                        <Icon className="mt-0.5 h-4 w-4 shrink-0 text-violet-400" />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-medium">{product.name}</span>
                            {product.badge && (
                              <span className="rounded-full border border-violet-500/35 bg-violet-500/15 px-1.5 py-0.5 font-mono text-[9px] text-violet-300">
                                {product.badge}
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-zinc-500">{product.description}</p>
                        </div>
                      </a>
                    );
                  })}

                  <div className="my-1 border-t border-zinc-800/80" />

                  <div className="px-2 pt-1 pb-1 font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                    Docs
                  </div>
                  {DOCS_LINKS.map((doc) => (
                    <a
                      key={doc.id}
                      href={doc.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center justify-between rounded-xl px-3 py-2 text-sm font-medium text-zinc-400 hover:bg-white/5 hover:text-white transition-colors"
                    >
                      <span>{doc.name} Docs</span>
                      <ArrowRight className="h-3.5 w-3.5 text-zinc-600" />
                    </a>
                  ))}
                </nav>
              </div>
            )}
          </div>
        </div>
      ) : (
        /* Full-Width Navbar for Docs */
        <header className="sticky top-0 z-40 h-14 sm:h-16 w-full bg-black/95 md:bg-black/80 md:backdrop-blur-2xl transition-colors">
          <div className="relative mx-auto flex h-full max-w-[1400px] items-center justify-between px-3 sm:px-6 lg:px-8">
            {/* Left: Brand */}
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

                <span className="font-semibold text-sm sm:text-base tracking-tight text-white select-none">
                  Rekodo
                </span>
              </a>
            </div>

            {/* Center: Products Dropdown + Docs Dropdown */}
            <nav className="hidden md:flex items-center justify-center gap-1 absolute left-1/2 -translate-x-1/2">
              {productsDropdown(false)}
              {docsDropdown(false)}
            </nav>

            {/* Right controls */}
            <div className="flex items-center gap-1.5 sm:gap-2">
              {searchButton}
              {githubLink}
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
