import * as React from 'react';
import { cn } from '@/lib/utils';

export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => {
    return (
      <input
        ref={ref}
        className={cn('flex h-11 w-full rounded-2xl border border-border bg-white/80 px-4 py-2 text-sm shadow-sm transition-colors outline-none placeholder:text-muted-foreground focus:ring-2 focus:ring-ring/20', className)}
        {...props}
      />
    );
  }
);

Input.displayName = 'Input';
