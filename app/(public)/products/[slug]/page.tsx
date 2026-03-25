import { notFound } from 'next/navigation';
import { db } from '@/lib/db';
import { buildMetadata } from '@/lib/metadata';
import { ProductGallery } from '@/components/product/gallery';
import { ProductOptions } from '@/components/product/product-options';
import { ProductTabs } from '@/components/product/product-tabs';
import { SectionHeading } from '@/components/marketing/section-heading';
import { Badge } from '@/components/ui/badge';
import { formatCurrency } from '@/lib/utils';
import { CtaBanner } from '@/components/marketing/cta-banner';
import { Reveal } from '@/components/motion/reveal';

const salesNotes = [
  'Built to order for premium outdoor residential and landscape settings.',
  'Best suited to buyers comparing size, finish, lighting, and installation scope rather than shopping from a generic catalog.',
  'Starting price reflects a standard build. Final quotes move with dimensions, detailing, and site conditions.',
  'The right size is usually confirmed after reviewing photos and rough measurements of the install area.',
];

const installExpectations = [
  'Share photos and rough dimensions before locking in size.',
  'Expect placement guidance if the first location has hardscape, plantings, or access constraints.',
  'Plan for nearby power and realistic installation access.',
  'Delivery and installation are quoted separately based on site conditions.',
];

const winterCare = [
  'Drain the hidden basin before freezing weather.',
  'Disconnect the hose and remove the pump for indoor winter storage.',
  'Leave the cement structure in place once the basin is empty.',
  'Routine maintenance is simple once the setup is understood.',
];

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const product = await db.product.findUnique({ where: { slug: params.slug } });
  if (!product) return buildMetadata({ title: 'Product not found' });
  return buildMetadata({ title: product.seoTitle || product.name, description: product.seoDescription || product.shortDescription, path: `/products/${product.slug}` });
}

export default async function ProductDetailPage({ params }: { params: { slug: string } }) {
  const product = await db.product.findUnique({
    where: { slug: params.slug },
    include: { images: { orderBy: { sortOrder: 'asc' } }, options: true },
  });
  const faqs = await db.fAQ.findMany({ orderBy: { sortOrder: 'asc' } });

  if (!product) notFound();

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.shortDescription,
    image: product.images.map((image) => image.url),
    brand: 'Aurelian Water Walls - Custom Cement Rain Curtains',
    offers: {
      '@type': 'Offer',
      priceCurrency: 'USD',
      price: product.startingPrice || undefined,
      availability: 'https://schema.org/InStock',
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <section className="section-space">
        <div className="container-shell grid gap-12 lg:grid-cols-[1.02fr_0.98fr] lg:items-start">
          <Reveal>
            <ProductGallery images={product.images} />
          </Reveal>
          <Reveal delay={100} className="space-y-7">
            <Badge>Custom Modern Rain Curtain Fountain</Badge>
            <div className="space-y-4">
              <h1 className="font-display text-5xl text-charcoal md:text-6xl">{product.name}</h1>
              <p className="text-lg leading-8 text-stone-600">{product.shortDescription}</p>
            </div>
            <div className="space-y-2 border-t border-stone-300/80 pt-6">
              <p className="text-xs uppercase tracking-[0.2em] text-stone-500">Starting price</p>
              <p className="text-4xl font-medium text-[#5A493D]">{product.customQuoteOnly ? 'Custom pricing available' : `Starting at ${formatCurrency(product.startingPrice || undefined)}`}</p>
              <p className="text-sm leading-7 text-stone-600">Custom-built pricing based on size, finish direction, lighting, pump setup, and installation scope.</p>
            </div>
            <ProductOptions product={product} options={product.options} />
          </Reveal>
        </div>
      </section>

      <Reveal as="section" className="section-space bg-sand/55">
        <div className="container-shell space-y-8">
          <SectionHeading eyebrow="Why Buyers Ask Questions First" title="This is a custom product, not a plug-and-play catalog item." description="The page should help a buyer understand the product, the quoting approach, and what affects the final project scope." />
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {salesNotes.map((note, index) => (
              <Reveal key={note} delay={index * 60} className="glass-card p-5 text-sm leading-7 text-stone-700">{note}</Reveal>
            ))}
          </div>
        </div>
      </Reveal>

      <Reveal as="section" className="section-space">
        <div className="container-shell grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-start">
          <div className="space-y-8">
            <SectionHeading eyebrow="Specifications" title="Premium construction details in a simpler single-product layout." description="With one real product image, the page focuses on material, finish, pump system, installation, and buyer questions instead of a fake gallery experience." />
            <ProductTabs product={product} faqs={faqs.map((faq) => ({ question: faq.question, answer: faq.answer }))} />
          </div>
          <div className="space-y-6">
            <Reveal delay={60} className="glass-card p-6">
              <h2 className="text-2xl font-medium text-charcoal">Installation expectations</h2>
              <div className="mt-4 space-y-3 text-sm leading-7 text-stone-600">
                {installExpectations.map((item) => <p key={item}>• {item}</p>)}
              </div>
            </Reveal>
            <Reveal delay={120} className="glass-card p-6">
              <h2 className="text-2xl font-medium text-charcoal">Winter pump care</h2>
              <div className="mt-4 space-y-3 text-sm leading-7 text-stone-600">
                {winterCare.map((item) => <p key={item}>• {item}</p>)}
              </div>
            </Reveal>
            <Reveal delay={180} className="glass-card p-6">
              <h2 className="text-2xl font-medium text-charcoal">Best next step</h2>
              <p className="mt-4 text-sm leading-7 text-stone-600">If you are deciding between sizes or want help understanding the right placement, the best move is to request pricing or book a consultation based on your actual space.</p>
            </Reveal>
          </div>
        </div>
      </Reveal>

      <Reveal>
        <CtaBanner title="Need a quote based on your actual yard or patio?" subtitle="Send photos, rough dimensions, and your preferred install area. We can help recommend a practical size, explain the winter routine, and estimate installation scope before you commit." primaryHref="/contact" primaryLabel="Request Pricing" secondaryHref="/consultation" secondaryLabel="Book a Consultation" />
      </Reveal>
    </>
  );
}
