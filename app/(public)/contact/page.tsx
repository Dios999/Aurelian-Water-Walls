import { buildMetadata } from '@/lib/metadata';
import { SectionHeading } from '@/components/marketing/section-heading';
import { QuoteForm } from '@/components/forms/quote-form';

export const metadata = buildMetadata({ title: 'Request a Quote', description: 'Tell us about your project and request pricing for a custom cement rain-curtain fountain.', path: '/contact' });

export default function ContactPage() {
  return (
    <div className="container-shell section-space space-y-10">
      <SectionHeading eyebrow="Request a Quote" title="Tell us the size, finish, and look you want for your custom rain curtain fountain." description="Share the space, approximate dimensions, finish direction, budget, and timeline. We’ll review it and follow up with pricing based on size, materials, and customization." />
      <QuoteForm />
    </div>
  );
}
