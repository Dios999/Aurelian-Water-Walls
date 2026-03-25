import { buildMetadata } from '@/lib/metadata';
import { SectionHeading } from '@/components/marketing/section-heading';
import { ConsultationForm } from '@/components/forms/consultation-form';

export const metadata = buildMetadata({ title: 'Book a Consultation', description: 'Schedule a consultation for a custom cement rain-curtain fountain project.', path: '/consultation' });

export default function ConsultationPage() {
  return (
    <div className="container-shell section-space space-y-10">
      <SectionHeading eyebrow="Consultation Booking" title="Book a consultation for your custom fountain build." description="Choose a preferred date and time and tell us about the space, size range, and finish direction you have in mind. If online payments are not configured yet, your request will still go through." />
      <ConsultationForm />
    </div>
  );
}
