import { buildMetadata } from '@/lib/metadata';
import { SectionHeading } from '@/components/marketing/section-heading';
import { Card, CardContent } from '@/components/ui/card';

const services = [
  ['Size options', 'Most builds range from around 4x4 to 6x6, with custom sizing available depending on the project.'],
  ['Coatings and finishes', 'Choose the surface look you want, from smoother sealed cement to more textured or decorative finish treatments.'],
  ['Water system setup', 'Each fountain uses internal PVC piping and a bottom recirculating motor and pump system sized to the build.'],
  ['Lighting add-ons', 'Integrated lighting can be included depending on placement, budget, and the visual effect you want.'],
  ['Consultation', 'Get help planning dimensions, placement, finish direction, and practical install needs before the build starts.'],
  ['Install planning', 'We can review power access, level placement, splash considerations, and the requirements for larger custom pieces.'],
];

export const metadata = buildMetadata({ title: 'Customization & Services', description: 'Customization, coatings, sizing, consultation, and installation planning for custom cement rain-curtain fountains.', path: '/services' });

export default function ServicesPage() {
  return (
    <div className="container-shell section-space space-y-16">
      <SectionHeading eyebrow="Customization & Services" title="Built around your size, finish, and material choices." description="From dimensions and coatings to pump setup and optional lighting, each fountain can be shaped around the space and the final look you want." />
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {services.map(([title, description]) => (
          <Card key={title}><CardContent className="space-y-4 p-8"><h3 className="text-2xl font-medium text-charcoal">{title}</h3><p className="text-sm leading-8 text-stone-600">{description}</p></CardContent></Card>
        ))}
      </div>
    </div>
  );
}
