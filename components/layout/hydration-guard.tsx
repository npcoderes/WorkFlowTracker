'use client';

import { ReactNode, useEffect } from 'react';
import { useAppStore } from '@/store/use-app-store';

export const HydrationGuard = ({ children }: { children: ReactNode }) => {
  const hydrated = useAppStore((s) => s.hydrated);
  const setHydrated = useAppStore((s) => s.setHydrated);

  useEffect(() => {
    if (!hydrated) {
      const timer = setTimeout(() => setHydrated(true), 0);
      return () => clearTimeout(timer);
    }
  }, [hydrated, setHydrated]);

  if (!hydrated) {
    return <div className="p-8 text-sm text-slate-500">Loading your workspace…</div>;
  }

  return <>{children}</>;
};
