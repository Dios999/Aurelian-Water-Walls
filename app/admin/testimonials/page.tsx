import { db } from '@/lib/db';
import { Card, CardContent, CardHeader } from '@/components/ui/card';

export default async function AdminTestimonialsPage() {
  const testimonials = await db.testimonial.findMany({ orderBy: { sortOrder: 'asc' } });

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm uppercase tracking-[0.3em] text-stone-500">Testimonials</p>
        <h1 className="mt-2 font-display text-5xl text-charcoal">Manage social proof</h1>
      </div>
      <div className="grid gap-4">
        {testimonials.map((testimonial) => (
          <Card key={testimonial.id}>
            <CardHeader>
              <h2 className="text-xl font-medium text-charcoal">{testimonial.name}</h2>
              <p className="text-sm text-stone-500">{testimonial.role}</p>
            </CardHeader>
            <CardContent><p className="text-sm leading-7 text-stone-600">{testimonial.quote}</p></CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
