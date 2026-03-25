import { Testimonial } from '@prisma/client';
import { Card, CardContent } from '@/components/ui/card';
import { Reveal } from '@/components/motion/reveal';
import { SectionHeading } from './section-heading';

export function Testimonials({ testimonials }: { testimonials: Testimonial[] }) {
  return (
    <section className="section-space">
      <div className="container-shell space-y-10">
        <SectionHeading eyebrow="Testimonials" title="Chosen by designers, builders, and luxury property teams." />
        <div className="grid gap-6 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <Reveal key={testimonial.id} delay={index * 70}>
              <Card>
                <CardContent className="space-y-6 p-8">
                  <p className="text-lg leading-8 text-stone-700">“{testimonial.quote}”</p>
                  <div>
                    <p className="font-medium text-charcoal">{testimonial.name}</p>
                    <p className="text-sm text-stone-500">{testimonial.role}{testimonial.company ? `, ${testimonial.company}` : ''}</p>
                  </div>
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
