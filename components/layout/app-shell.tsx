'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Moon, Plus, Search, Sun } from 'lucide-react';
import { ReactNode, useEffect, useMemo, useState } from 'react';
import { useAppStore } from '@/store/use-app-store';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { QuickAddModal } from '@/components/forms/quick-add-modal';
import { HydrationGuard } from '@/components/layout/hydration-guard';
import { cn } from '@/lib/utils';

const nav = [
  { href: '/', label: 'Dashboard' },
  { href: '/projects', label: 'Projects' },
  { href: '/tasks', label: 'Tasks' },
  { href: '/bugs', label: 'Bugs' },
  { href: '/notes', label: 'Notes' },
  { href: '/timeline', label: 'Timeline' },
  { href: '/settings', label: 'Settings' },
];

export const AppShell = ({ children }: { children: ReactNode }) => {
  const pathname = usePathname();
  const [search, setSearch] = useState('');
  const [openQuickAdd, setOpenQuickAdd] = useState(false);
  const { darkMode, toggleDarkMode, tasks, bugs, notes, projects } = useAppStore();

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  const resultCount = useMemo(() => {
    if (!search) return 0;
    const q = search.toLowerCase();
    return [...projects, ...tasks, ...bugs, ...notes].filter((entity) =>
      JSON.stringify(entity).toLowerCase().includes(q),
    ).length;
  }, [search, projects, tasks, bugs, notes]);

  return (
    <div className="min-h-screen">
      <div className="grid min-h-screen grid-cols-1 lg:grid-cols-[250px_1fr]">
        <aside className="border-r bg-card/50 p-4 backdrop-blur">
          <h1 className="mb-6 text-xl font-semibold">ProjectBrain</h1>
          <nav className="space-y-1">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'block rounded-lg px-3 py-2 text-sm transition hover:bg-muted',
                  pathname === item.href && 'bg-primary text-white hover:bg-primary',
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </aside>

        <main className="p-4 lg:p-6">
          <header className="mb-5 flex flex-col gap-3 rounded-xl border bg-card p-3 md:flex-row md:items-center">
            <div className="relative flex-1">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-slate-400" />
              <Input
                className="pl-8"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Global search across projects, tasks, bugs, notes"
              />
              {!!search && (
                <p className="mt-1 text-xs text-slate-500">{resultCount} matching items</p>
              )}
            </div>
            <div className="flex items-center gap-2">
              <Button variant="secondary" onClick={() => setOpenQuickAdd(true)}>
                <Plus className="mr-1 h-4 w-4" /> Quick add
              </Button>
              <Button variant="ghost" onClick={toggleDarkMode}>
                {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </Button>
            </div>
          </header>
          <HydrationGuard>{children}</HydrationGuard>
        </main>
      </div>
      <QuickAddModal open={openQuickAdd} onClose={() => setOpenQuickAdd(false)} />
    </div>
  );
};
