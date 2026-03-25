import { db } from '@/lib/db';
import { Card, CardContent, CardHeader } from '@/components/ui/card';

export default async function AdminFaqsPage() {
  const faqs = await db.fAQ.findMany({ orderBy: { sortOrder: 'asc' } });

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm uppercase tracking-[0.3em] text-stone-500">FAQs</p>
        <h1 className="mt-2 font-display text-5xl text-charcoal">Answer library</h1>
      </div>
      <div className="grid gap-4">
        {faqs.map((faq) => (
          <Card key={faq.id}>
            <CardHeader><h2 className="text-xl font-medium text-charcoal">{faq.question}</h2></CardHeader>
            <CardContent><p className="text-sm leading-7 text-stone-600">{faq.answer}</p></CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
