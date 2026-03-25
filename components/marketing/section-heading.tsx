import { Badge } from '@/components/ui/badge';
import { Reveal } from '@/components/motion/reveal';

export function SectionHeading({ eyebrow, title, description }: { eyebrow?: string; title: string; description?: string }) {
  return (
    <Reveal className="max-w-3xl space-y-4">
      {eyebrow ? <Badge>{eyebrow}</Badge> : null}
      <h2 className="font-display text-4xl leading-tight text-charcoal md:text-5xl">{title}</h2>
      {description ? <p className="text-lg leading-8 text-stone-600">{description}</p> : null}
    </Reveal>
  );
}
