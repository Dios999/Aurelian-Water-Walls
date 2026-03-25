import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Reveal } from '@/components/motion/reveal';

export function CtaBanner({ title, subtitle, primaryHref = '/contact', primaryLabel = 'Request a Quote', secondaryHref = '/consultation', secondaryLabel = 'Book a Consultation' }: { title: string; subtitle?: string; primaryHref?: string; primaryLabel?: string; secondaryHref?: string; secondaryLabel?: string }) {
  return (
    <section className="section-space">
      <div className="container-shell">
        <Reveal className="surface-dark overflow-hidden rounded-[2rem] px-8 py-14 text-white shadow-luxe md:px-14">
          <div className="grid gap-8 md:grid-cols-[1.4fr_0.8fr] md:items-center">
            <div className="space-y-4">
              <p className="text-sm uppercase tracking-[0.3em] text-white/60">Next Step</p>
              <h2 className="font-display text-4xl md:text-5xl">{title}</h2>
              {subtitle ? <p className="max-w-2xl text-lg leading-8 text-white/75">{subtitle}</p> : null}
            </div>
            <div className="flex flex-col gap-4 md:items-end">
              <Link href={primaryHref}><Button size="lg">{primaryLabel}</Button></Link>
              <Link href={secondaryHref}><Button size="lg" variant="outline">{secondaryLabel}</Button></Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
