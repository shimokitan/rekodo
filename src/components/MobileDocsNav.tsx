import React, { useState } from "react";
import { Drawer } from "@rekodo/react";
import { Menu, ChevronRight } from "lucide-react";

interface NavItem {
  id: string;
  label: string;
  href: string;
  badge?: string;
}

interface NavGroup {
  title: string;
  items: NavItem[];
}

interface MobileDocsNavProps {
  groups: NavGroup[];
  activeSection: string;
}

export function MobileDocsNav({ groups, activeSection }: MobileDocsNavProps) {
  const [open, setOpen] = useState(false);

  const activeItem = groups
    .flatMap((g) => g.items)
    .find((i) => i.id === activeSection);

  const activeGroup = groups.find((g) =>
    g.items.some((i) => i.id === activeSection)
  );

  return (
    <>
      <div className="lg:hidden sticky top-16 z-30 border-b border-zinc-800/80 bg-zinc-950/85 backdrop-blur-xl px-4 py-2.5">
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="flex items-center gap-2.5 rounded-lg border border-zinc-800 bg-zinc-900/80 px-3 py-1.5 text-xs font-medium text-zinc-300 hover:border-violet-500/50 hover:text-white transition-all cursor-pointer"
          >
            <Menu className="h-4 w-4 text-violet-400" />
            <span>Menu</span>
            <span className="h-3 w-px bg-zinc-800" />
            <span className="text-zinc-500">{activeGroup?.title ?? "Components"}</span>
          </button>

          <span className="text-xs font-semibold text-white">
            {activeItem?.label ?? activeSection}
          </span>
        </div>
      </div>

      <Drawer
        open={open}
        onOpenChange={setOpen}
        side="left"
        size="sm"
        title="Navigation"
        description="Select a section or component"
      >
        <div className="overflow-y-auto max-h-[calc(100vh-8rem)] pr-1 py-2 space-y-6 rkd-scrollbar">
          {groups.map((group) => (
            <div key={group.title}>
              <div className="mb-2 px-2 text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
                <span>{group.title}</span>
              </div>
              <ul className="space-y-1">
                {group.items.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <li key={item.id}>
                      <a
                        href={item.href}
                        onClick={() => setOpen(false)}
                        className={`flex items-center justify-between rounded-lg px-2.5 py-2 text-sm transition-colors ${
                          isActive
                            ? "bg-violet-500/15 font-semibold text-violet-400"
                            : "text-zinc-400 hover:bg-zinc-900 hover:text-white"
                        }`}
                      >
                        <span className="flex items-center gap-2 min-w-0">
                          <span className="truncate">{item.label}</span>
                          {item.badge && (
                            <span className="shrink-0 rounded-full border border-violet-500/30 bg-violet-500/15 px-1.5 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-wider text-violet-300">
                              {item.badge}
                            </span>
                          )}
                        </span>
                        {!isActive && (
                          <ChevronRight className="h-3.5 w-3.5 text-zinc-600" />
                        )}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </Drawer>
    </>
  );
}
