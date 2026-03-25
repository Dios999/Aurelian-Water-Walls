import * as React from 'react';
import { cn } from '@/lib/utils';

export const Textarea = React.forwardRef<HTMLTextAreaElement, React.TextareaHTMLAttributes<HTMLTextAreaElement>>(
  ({ className, ...props }, ref) => {
    return (
      <textarea
        ref={ref}
        className={cn('min-h-[140px] w-full rounded-2xl border border-border bg-white/80 px-4 py-3 text-sm shadow-sm outline-none placeholder:text-muted-foreground focus:ring-2 focus:ring-ring/20', className)}
        {...props}
      />
    );
  }
);

Textarea.displayName = 'Textarea';
