import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

export const Card = ({ className, children }: { className?: string; children: ReactNode }) => (
  <section className={cn('rounded-xl border bg-card p-4 shadow-soft', className)}>{children}</section>
);
