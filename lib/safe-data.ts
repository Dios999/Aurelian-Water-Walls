import { EnvironmentType, Prisma } from '@prisma/client';
import { db } from '@/lib/db';

export const dynamic = 'force-dynamic';

function isMissingTableError(error: unknown) {
  return (
    error instanceof Prisma.PrismaClientKnownRequestError &&
    error.code === 'P2021'
  );
}

export async function safeDbQuery<T>(query: () => Promise<T>, fallback: T): Promise<T> {
  try {
    return await query();
  } catch (error) {
    if (isMissingTableError(error)) {
      console.warn('Database table missing during render. Falling back to placeholder data.');
      return fallback;
    }
    throw error;
  }
}

export const defaultTestimonials = [
  {
    id: 'fallback-1',
    name: 'Private Residence Owner',
    role: 'Homeowner',
    company: null,
    quote:
      'The water wall gave the patio a calm, architectural focal point without overwhelming the space.',
    sortOrder: 0,
    featured: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 'fallback-2',
    name: 'Landscape Designer',
    role: 'Designer',
    company: null,
    quote:
      'It looks custom, feels substantial in person, and photographs beautifully for client presentations.',
    sortOrder: 1,
    featured: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 'fallback-3',
    name: 'Boutique Property Team',
    role: 'Property Manager',
    company: null,
    quote:
      'Buyers immediately ask about it. It adds presence and atmosphere in a way flat landscaping never does.',
    sortOrder: 2,
    featured: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
];

export const defaultFaqs = [
  {
    id: 'fallback-faq-1',
    question: 'What sizes do you offer?',
    answer:
      'Most projects start with a standard size direction and then get adjusted based on your wall, patio, or entry dimensions.',
  },
  {
    id: 'fallback-faq-2',
    question: 'Is installation included?',
    answer:
      'Installation is quoted separately because access, delivery distance, and site conditions vary from project to project.',
  },
  {
    id: 'fallback-faq-3',
    question: 'How does winter maintenance work?',
    answer:
      'In freezing climates, the basin is drained and the pump is removed for indoor storage before hard freeze conditions.',
  },
  {
    id: 'fallback-faq-4',
    question: 'Can I request custom finishes or lighting?',
    answer:
      'Yes. Finish direction, lighting upgrades, and pump strength are all part of the custom quote process.',
  },
];

export const defaultHero = {
  title: 'Custom Rain Curtain Fountain',
  subtitle:
    'A premium outdoor water feature with architectural presence, custom sizing, refined finish options, and site-based quoting.',
  imageUrl: '/images/IMG_5386.png',
};

export const defaultCta = {
  title: 'Request a quote for your project.',
  subtitle:
    'Share your dimensions, finish direction, and installation needs to receive a custom quote.',
};

export const defaultProduct = {
  id: 'fallback-product',
  name: 'Custom Cement Rain Curtain Fountain',
  slug: 'custom-cement-rain-curtain',
  tagline: 'Architectural outdoor water feature',
  description:
    'A premium custom water wall designed for patios, landscape focal points, and entry courtyards. Final pricing depends on dimensions, finish direction, lighting, and installation scope.',
  shortDescription:
    'Premium custom rain curtain fountain with architectural presence and site-based quoting.',
  startingPrice: 1495,
  customQuoteOnly: false,
  stripePriceId: null,
  material: 'Cement-based architectural build',
  finish: 'Custom finish options available',
  waterFlowStyle: 'Recirculating rain curtain flow',
  pumpSystem: 'Hidden basin recirculating pump system',
  lighting: 'Optional LED lighting upgrades',
  dimensions: 'Common sizes start around 4×4 with custom sizing available',
  maintenanceNotes:
    'Drain the basin before freezing weather and store the pump indoors during winter when applicable.',
  installationNotes:
    'Installation is quoted separately based on placement, site access, and electrical proximity.',
  indoorOutdoor: EnvironmentType.BOTH,
  featured: true,
  active: true,
  seoTitle: 'Custom Cement Rain Curtain Fountain',
  seoDescription:
    'Premium custom rain curtain fountain with architectural sizing, finish options, and site-based quotes.',
  categoryId: null,
  createdAt: new Date(),
  updatedAt: new Date(),
};

export async function getHomePageData() {
  const [hero, cta, testimonials, gallery] = await Promise.all([
    safeDbQuery(() => db.siteContent.findUnique({ where: { key: 'home.hero' } }), null),
    safeDbQuery(() => db.siteContent.findUnique({ where: { key: 'cta.banner' } }), null),
    safeDbQuery(
      () => db.testimonial.findMany({ where: { featured: true }, orderBy: { sortOrder: 'asc' } }),
      defaultTestimonials,
    ),
    safeDbQuery(() => db.galleryImage.findMany({ orderBy: { sortOrder: 'asc' }, take: 1 }), []),
  ]);

  return {
    hero,
    cta,
    testimonials,
    gallery,
  };
}

export async function getFaqs() {
  return safeDbQuery(() => db.fAQ.findMany({ orderBy: { sortOrder: 'asc' } }), defaultFaqs);
}

export async function getProductBySlug(slug: string) {
  return safeDbQuery(
    () =>
      db.product.findUnique({
        where: { slug },
        include: { images: { orderBy: { sortOrder: 'asc' } }, options: true },
      }),
    slug === defaultProduct.slug
      ? {
          ...defaultProduct,
          images: [
            {
              id: 'fallback-image-1',
              url: '/images/products/IMG_5386.png',
              alt: 'Custom cement rain curtain fountain',
              sortOrder: 0,
              isPrimary: true,
              productId: defaultProduct.id,
              createdAt: new Date(),
            },
          ],
          options: [],
        }
      : null,
  );
}

export async function getProductMetadataBySlug(slug: string) {
  return safeDbQuery(() => db.product.findUnique({ where: { slug } }), slug === defaultProduct.slug ? defaultProduct : null);
}
