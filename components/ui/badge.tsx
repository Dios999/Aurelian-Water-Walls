import { cn } from '@/lib/utils';

export function Badge({ className, children }: { className?: string; children: React.ReactNode }) {
  return <span className={cn('inline-flex rounded-full border border-white/50 bg-white/70 px-3 py-1 text-xs uppercase tracking-[0.2em] text-stone-700', className)}>{children}</span>;
}
