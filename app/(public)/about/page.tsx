import { buildMetadata } from '@/lib/metadata';
import { SectionHeading } from '@/components/marketing/section-heading';
import { Card, CardContent } from '@/components/ui/card';

export const metadata = buildMetadata({ title: 'About', description: 'How these custom cement rain-curtain fountains are built and customized.', path: '/about' });

export default function AboutPage() {
  return (
    <div className="container-shell section-space space-y-16">
      <SectionHeading eyebrow="About Aurelian" title="Custom rain curtain fountains built around size, finish, and function." description="These fountains are made to order using a cement outer body, internal PVC water lines, and a recirculating pump system that pushes water from the basin to the top spill line." />
      <div className="grid gap-6 md:grid-cols-3">
        <Card><CardContent className="space-y-4 p-8"><h3 className="text-2xl font-medium text-charcoal">How it works</h3><p className="text-sm leading-8 text-stone-600">Water is collected in the bottom basin, pushed upward by the motor and pump, and released from the top so it falls in a clean rain curtain through the center opening.</p></CardContent></Card>
        <Card><CardContent className="space-y-4 p-8"><h3 className="text-2xl font-medium text-charcoal">Customization</h3><p className="text-sm leading-8 text-stone-600">Each build can be adjusted for size, finish, coating style, surface texture, and material direction depending on the customer’s budget and the final look they want.</p></CardContent></Card>
        <Card><CardContent className="space-y-4 p-8"><h3 className="text-2xl font-medium text-charcoal">Typical range</h3><p className="text-sm leading-8 text-stone-600">Most projects fall between about $600 for a 4x4 build and around $4,000 for a larger 6x6 build, depending on materials, finishes, and overall complexity.</p></CardContent></Card>
      </div>
    </div>
  );
}
