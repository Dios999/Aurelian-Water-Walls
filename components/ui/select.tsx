'use client';

import * as React from 'react';

export function Select({ children, ...props }: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      className="flex h-11 w-full rounded-2xl border border-border bg-white/80 px-4 py-2 text-sm shadow-sm outline-none focus:ring-2 focus:ring-ring/20"
      {...props}
    >
      {children}
    </select>
  );
}
