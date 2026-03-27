import { buildMetadata } from '@/lib/metadata';
import { getFaqs } from '@/lib/safe-data';
import { SectionHeading } from '@/components/marketing/section-heading';
import { Card, CardContent } from '@/components/ui/card';

export const metadata = buildMetadata({ title: 'FAQ', description: 'Size guidance, installation, winter maintenance, payment terms, and practical buying questions.', path: '/faq' });

export const dynamic = 'force-dynamic';

export default async function FaqPage() {
  const faqs = await getFaqs();

  return (
    <div className="container-shell section-space space-y-10">
      <SectionHeading eyebrow="FAQ" title="Common questions about size, installation, winter care, and payment." description="This page should answer the practical questions buyers ask before they commit: what size fits, how install pricing works, how to winterize the pump, and what payment terms look like." />
      <div className="grid gap-4">
        {faqs.map((faq) => (
          <Card key={faq.id}><CardContent className="space-y-3 p-8"><h2 className="text-xl font-medium text-charcoal">{faq.question}</h2><p className="text-sm leading-8 text-stone-600">{faq.answer}</p></CardContent></Card>
        ))}
      </div>
    </div>
  );
}
