import Image from 'next/image';
import Link from 'next/link';
import { buildMetadata } from '@/lib/metadata';
import { getHomePageData } from '@/lib/safe-data';
import { featureCards } from '@/lib/constants';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { FeatureCard } from '@/components/marketing/feature-card';
import { Testimonials } from '@/components/marketing/testimonials';
import { CtaBanner } from '@/components/marketing/cta-banner';
import { SectionHeading } from '@/components/marketing/section-heading';
import { Reveal } from '@/components/motion/reveal';

export const metadata = buildMetadata({
  title: 'Custom Cement Rain Curtain Fountains',
  description: 'Premium custom rain curtain fountains with clear pricing, architectural sizing, and site-based quotes.',
  path: '/',
});

const heroSpecs = [
  ['Most popular size', "4' × 4'"],
  ['Quoting', 'Custom sizing / site-based quotes'],
  ['Placement', 'Patios, landscape walls, entry courts'],
];

const pricingCards = [
  {
    label: 'Starting Range',
    price: '$1,495-$1,895',
    points: ['For smaller standard builds', 'Includes core water feature system', 'Best for compact residential installs'],
  },
  {
    label: 'Most Popular Size',
    price: '$2,195-$2,795',
    points: ['Standard 4×4 architectural water wall', 'Ideal for most backyard feature walls', 'Popular with lighting upgrades'],
    featured: true,
  },
  {
    label: 'Larger Size Example',
    price: '$2,950-$3,650',
    points: ['For a 4×5 custom build', 'Greater visual impact', 'Pricing varies with finish and pump strength'],
  },
  {
    label: 'Full Custom Projects',
    price: '$3,995+',
    points: ['Oversized or fully tailored builds', 'Best for estate landscapes or commercial settings', 'Final quote depends on dimensions and options'],
  },
];

const trustPoints = [
  'Concrete-look architectural finish',
  'Hidden basin and recirculating pump system',
  'Optional LED lighting upgrades',
  'Premium finish upgrades available',
  'Custom dimensions quoted separately',
  'Delivery and installation quoted separately',
];

const processSteps = [
  ['Share your space', 'Send a photo and rough dimensions.'],
  ['Choose size direction', 'We help narrow the right footprint.'],
  ['Finalize quote', 'Finish, pump, and installation scope are priced.'],
  ['Build and install', 'Your custom water wall is prepared for delivery.'],
];

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const { hero, cta, testimonials, gallery } = await getHomePageData();

  const heroImage = hero?.imageUrl || gallery[0]?.imageUrl || '/images/IMG_5386.png';

  return (
    <>
      <section className="relative overflow-hidden pt-16 md:pt-24">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(184,169,154,0.18),transparent_42%)]" />
        <div className="container-shell relative grid gap-14 lg:grid-cols-[1fr_0.92fr] lg:items-center">
          <Reveal className="space-y-8">
            <Badge>Architectural Water Wall</Badge>
            <div className="space-y-5">
              <h1 className="font-display text-5xl leading-[0.96] text-charcoal md:text-7xl">Custom Rain Curtain Fountain</h1>
              <p className="max-w-2xl text-lg leading-8 text-stone-700">A premium outdoor water feature with architectural presence, custom sizing, refined finish options, and site-based quoting.</p>
            </div>
            <div className="flex flex-wrap gap-4">
              <Link href="/contact"><Button size="lg">Request a Quote</Button></Link>
              <Link href="/products/custom-cement-rain-curtain"><Button size="lg" variant="outline">View Product Details</Button></Link>
            </div>
            <div className="flex flex-col gap-5 border-t border-stone-300/80 pt-6 xl:flex-row xl:items-end xl:justify-between">
              <div className="space-y-2 xl:pr-8">
                <p className="text-xs uppercase tracking-[0.24em] text-stone-500">Starting at</p>
                <p className="text-5xl font-medium leading-none text-[#4F4034] md:text-6xl">$1,495+</p>
              </div>
              <div className="grid gap-4 sm:grid-cols-3 xl:min-w-[62%] xl:border-l xl:border-stone-300/80 xl:pl-8">
                {heroSpecs.map(([label, value]) => (
                  <div key={label} className="space-y-2 xl:px-2">
                    <p className="text-[11px] uppercase tracking-[0.22em] text-[#9A8D82]">{label}</p>
                    <p className="text-sm font-medium leading-6 text-[#6F6258]">{value}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
          <Reveal delay={120} className="relative">
            <div className="absolute inset-0 -z-10 bg-stone-glow" />
            <div className="rounded-[2rem] bg-transparent p-1 shadow-luxe">
              <div className="motion-image relative aspect-[4/5] overflow-hidden rounded-[1.85rem] border border-stone-300/70 bg-[#F8F3EC]">
                <Image src={heroImage} alt="Custom cement rain curtain fountain" fill priority className="object-cover" />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <Reveal as="section" className="section-space bg-background text-charcoal">
        <div className="container-shell space-y-8">
          <SectionHeading eyebrow="Pricing & Sizing" title="Clear starting ranges for standard and custom builds." description="Choose a size direction first, then refine finish, pump strength, lighting, and installation scope." />
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {pricingCards.map((card, index) => (
              <Link key={card.label} href="/contact" className="block h-full focus:outline-none">
                <Reveal
                  delay={index * 70}
                  className="glass-card h-full cursor-pointer p-6 no-underline transition hover:border-[rgba(122,104,88,0.34)] hover:shadow-luxe focus:outline-none focus:ring-0"
                >
                  <p className="text-xs uppercase tracking-[0.2em] text-[#9A8D82]">{card.label}</p>
                  <p className="mt-4 text-4xl font-medium text-[#5A493D]">{card.price}</p>
                  <div className="mt-5 space-y-3 text-sm leading-7 text-[#6F6258]">
                    {card.points.map((point) => <p key={point}>• {point}</p>)}
                  </div>
                </Reveal>
              </Link>
            ))}
          </div>
        </div>
      </Reveal>

      <Reveal as="section" className="section-space bg-sand/55 text-charcoal">
        <div className="container-shell grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-start">
          <SectionHeading eyebrow="Product Details" title="What is included and what changes the final quote." description="The core system stays consistent. Final pricing moves with size, finish selection, pump strength, lighting, and installation scope." />
          <div className="grid gap-4 sm:grid-cols-2">
            {trustPoints.map((point, index) => (
              <Reveal key={point} delay={index * 60} className="glass-card p-5 text-sm leading-7 text-stone-700">{point}</Reveal>
            ))}
          </div>
        </div>
      </Reveal>

      <Reveal as="section" className="section-space bg-background text-charcoal">
        <div className="container-shell grid gap-8 lg:grid-cols-3">
          {featureCards.map((feature, index) => <Reveal key={feature.title} delay={index * 70}><FeatureCard {...feature} /></Reveal>)}
        </div>
      </Reveal>

      <Reveal as="section" className="section-space bg-sand/45 text-charcoal">
        <div className="container-shell grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <SectionHeading eyebrow="How It Works" title="A simple custom order process." description="Start with the space, confirm the size direction, and move into final project pricing." />
          <div className="grid gap-4 md:grid-cols-2">
            {processSteps.map(([title, text], index) => (
              <Reveal key={title} delay={index * 70} className="glass-card p-6">
                <p className="text-sm uppercase tracking-[0.2em] text-stone-600">{title}</p>
                <p className="mt-3 text-base text-charcoal">{text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </Reveal>

      <Reveal as="section" className="section-space bg-background text-charcoal">
        <Testimonials testimonials={testimonials} />
      </Reveal>
      <Reveal>
        <CtaBanner title={cta?.title || 'Request a quote for your project.'} subtitle={cta?.subtitle || 'Share your dimensions, finish direction, and installation needs to receive a custom quote.'} primaryHref="/contact" primaryLabel="Request a Quote" secondaryHref="/consultation" secondaryLabel="Book a Consultation" />
      </Reveal>
    </>
  );
}
