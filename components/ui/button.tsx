import { ButtonHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
}

export const Button = ({ className, variant = 'primary', ...props }: ButtonProps) => (
  <button
    className={cn(
      'rounded-lg px-4 py-2 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 disabled:opacity-50',
      variant === 'primary' && 'bg-primary text-white hover:opacity-90',
      variant === 'secondary' && 'bg-muted text-foreground hover:bg-muted/80',
      variant === 'ghost' && 'hover:bg-muted text-foreground',
      className,
    )}
    {...props}
  />
);
