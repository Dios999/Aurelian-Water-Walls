import { PrismaClient, BookingStatus, EnvironmentType, GalleryTag, LeadStatus, PaymentStatus, ProjectType, UserRole } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash('ChangeMeNow123!', 10);

  await prisma.user.upsert({
    where: { email: 'admin@aurelianwaterwalls.com' },
    update: {
      name: 'Studio Admin',
      role: UserRole.ADMIN,
      passwordHash,
    },
    create: {
      email: 'admin@aurelianwaterwalls.com',
      name: 'Studio Admin',
      role: UserRole.ADMIN,
      passwordHash,
    },
  });

  const category = await prisma.category.upsert({
    where: { slug: 'custom-cement-rain-curtains' },
    update: {
      name: 'Custom Cement Rain Curtains',
      description: 'Handmade cement rain-curtain fountains with premium sizing tiers, finish upgrades, and site-based installation planning.',
    },
    create: {
      name: 'Custom Cement Rain Curtains',
      slug: 'custom-cement-rain-curtains',
      description: 'Handmade cement rain-curtain fountains with premium sizing tiers, finish upgrades, and site-based installation planning.',
    },
  });

  const product = await prisma.product.upsert({
    where: { slug: 'custom-cement-rain-curtain' },
    update: {
      name: 'Custom Cement Rain Curtain Fountain',
      tagline: 'A custom-built recirculating rain curtain with premium architectural pricing.',
      shortDescription: 'Custom cement rain-curtain fountain with hidden PVC piping, a recirculating pump, optional LED lighting, and premium size-based pricing.',
      description: 'This product is a custom-built rain curtain fountain made from cement with internal PVC piping and a recirculating water system at the base. Water is pushed from the hidden lower basin up to the top manifold, then released in a smooth sheet that falls back into the basin below. Pricing is positioned more like an architectural landscape feature than a casual garden accessory, with clear starting ranges based on size and optional upgrades like LED lighting, finish packages, stronger pump systems, and site-specific installation requirements.',
      startingPrice: 1495,
      customQuoteOnly: false,
      material: 'Concrete-look cement exterior with internal PVC water lines, hidden basin, and recirculating pump hardware',
      finish: 'Standard concrete finish, premium finish upgrades, and custom detailing are available depending on the collection and quote',
      waterFlowStyle: 'Architectural top-fed rain curtain water sheet',
      pumpSystem: 'Core recirculating pump system with stronger-output upgrades available for larger builds',
      lighting: 'LED lighting available as an upgrade depending on project size and package',
      dimensions: 'Common website price examples include 3x4, 4x4, 4x5, and 5x5 builds, with custom dimensions quoted separately',
      maintenanceNotes: 'Drain the basin, disconnect the hose, and store the pump indoors during freezing weather. Regular cleaning and water-level checks help keep the curtain flow clean and consistent.',
      installationNotes: 'Delivery and installation are quoted separately. Final job pricing depends on access, site prep, excavation, hardscape conditions, and the complexity of the final placement.',
      indoorOutdoor: EnvironmentType.OUTDOOR,
      featured: true,
      active: true,
      seoTitle: 'Custom Cement Rain Curtain Fountain',
      seoDescription: 'Architectural concrete-look rain curtain fountains with premium website-friendly pricing from entry-size builds to full custom installations.',
      categoryId: category.id,
    },
    create: {
      name: 'Custom Cement Rain Curtain Fountain',
      slug: 'custom-cement-rain-curtain',
      tagline: 'A custom-built recirculating rain curtain with premium architectural pricing.',
      shortDescription: 'Custom cement rain-curtain fountain with hidden PVC piping, a recirculating pump, optional LED lighting, and premium size-based pricing.',
      description: 'This product is a custom-built rain curtain fountain made from cement with internal PVC piping and a recirculating water system at the base. Water is pushed from the hidden lower basin up to the top manifold, then released in a smooth sheet that falls back into the basin below. Pricing is positioned more like an architectural landscape feature than a casual garden accessory, with clear starting ranges based on size and optional upgrades like LED lighting, finish packages, stronger pump systems, and site-specific installation requirements.',
      startingPrice: 1495,
      customQuoteOnly: false,
      material: 'Concrete-look cement exterior with internal PVC water lines, hidden basin, and recirculating pump hardware',
      finish: 'Standard concrete finish, premium finish upgrades, and custom detailing are available depending on the collection and quote',
      waterFlowStyle: 'Architectural top-fed rain curtain water sheet',
      pumpSystem: 'Core recirculating pump system with stronger-output upgrades available for larger builds',
      lighting: 'LED lighting available as an upgrade depending on project size and package',
      dimensions: 'Common website price examples include 3x4, 4x4, 4x5, and 5x5 builds, with custom dimensions quoted separately',
      maintenanceNotes: 'Drain the basin, disconnect the hose, and store the pump indoors during freezing weather. Regular cleaning and water-level checks help keep the curtain flow clean and consistent.',
      installationNotes: 'Delivery and installation are quoted separately. Final job pricing depends on access, site prep, excavation, hardscape conditions, and the complexity of the final placement.',
      indoorOutdoor: EnvironmentType.OUTDOOR,
      featured: true,
      active: true,
      seoTitle: 'Custom Cement Rain Curtain Fountain',
      seoDescription: 'Architectural concrete-look rain curtain fountains with premium website-friendly pricing from entry-size builds to full custom installations.',
      categoryId: category.id,
    },
  });

  await prisma.productImage.deleteMany({ where: { productId: product.id } });
  await prisma.productImage.createMany({
    data: [
      { productId: product.id, url: '/images/IMG_5386.png', alt: 'Custom cement rain curtain fountain', sortOrder: 0, isPrimary: true },
      { productId: product.id, url: '/images/IMG_5386.png', alt: 'Concrete architectural water wall detail', sortOrder: 1, isPrimary: false },
      { productId: product.id, url: '/images/IMG_5386.png', alt: 'Architectural rain curtain fountain installed view', sortOrder: 2, isPrimary: false },
    ],
  });

  await prisma.productOption.deleteMany({ where: { productId: product.id } });
  await prisma.productOption.createMany({
    data: [
      { productId: product.id, name: "3' x 4' Water Wall", optionGroup: 'size', value: "3x4 ft", priceDelta: 0, sizeLabel: "3x4" },
      { productId: product.id, name: "4' x 4' Water Wall", optionGroup: 'size', value: "4x4 ft", priceDelta: 700, sizeLabel: "4x4" },
      { productId: product.id, name: "4' x 5' Water Wall", optionGroup: 'size', value: "4x5 ft", priceDelta: 1455, sizeLabel: "4x5" },
      { productId: product.id, name: "5' x 5' Water Wall", optionGroup: 'size', value: "5x5 ft", priceDelta: 2455, sizeLabel: "5x5" },
      { productId: product.id, name: 'Standard concrete finish', optionGroup: 'finish', value: 'standard-concrete-finish', priceDelta: 0 },
      { productId: product.id, name: 'Premium finish', optionGroup: 'finish', value: 'premium-finish', priceDelta: 350 },
      { productId: product.id, name: 'Higher-output pump', optionGroup: 'pump', value: 'higher-output-pump', priceDelta: 250 },
      { productId: product.id, name: 'LED lighting', optionGroup: 'lighting', value: 'led-lighting', priceDelta: 250 },
    ],
  });

  await prisma.galleryImage.deleteMany({});
  await prisma.galleryImage.createMany({
    data: [
      { title: 'Architectural Concrete Look', description: 'A premium outdoor water wall positioned as a true architectural landscape feature.', imageUrl: '/images/IMG_5386.png', alt: 'Architectural concrete rain curtain fountain', tag: GalleryTag.OUTDOOR, sortOrder: 0 },
      { title: 'Residential Statement Piece', description: 'Sized to act as a focal point in higher-end outdoor residential settings.', imageUrl: '/images/IMG_5386.png', alt: 'Residential architectural water wall', tag: GalleryTag.RESIDENTIAL, sortOrder: 1 },
      { title: 'Premium Size Upgrade', description: 'Larger builds create a stronger vertical presence and justify higher pricing tiers.', imageUrl: '/images/IMG_5386.png', alt: 'Larger premium rain curtain fountain', tag: GalleryTag.OUTDOOR, sortOrder: 2 },
      { title: 'Custom Project Direction', description: 'The final quote shifts with dimensions, finish selections, pump strength, and install conditions.', imageUrl: '/images/IMG_5386.png', alt: 'Custom project pricing fountain example', tag: GalleryTag.COMMERCIAL, sortOrder: 3 },
    ],
  });

  await prisma.testimonial.deleteMany({});
  await prisma.testimonial.createMany({
    data: [
      {
        name: 'Landscape Client',
        role: 'Residential Buyer',
        company: null,
        quote: 'The pricing felt much easier to understand once it was shown in clear size ranges instead of vague custom-only wording.',
        sortOrder: 0,
      },
      {
        name: 'Design-Focused Buyer',
        role: 'Homeowner',
        company: null,
        quote: 'It reads like a real premium outdoor product now. The pricing, finish upgrades, and custom options all feel believable.',
        sortOrder: 1,
      },
      {
        name: 'Project Lead',
        role: 'Custom Order Client',
        company: null,
        quote: 'The add-on pricing for lighting, finish, and pump upgrades helped us understand what moves the final quote higher.',
        sortOrder: 2,
      },
    ],
  });

  await prisma.fAQ.deleteMany({});
  await prisma.fAQ.createMany({
    data: [
      {
        question: 'What is the starting price for the smallest standard build?',
        answer: 'Smaller standard builds usually begin around $1,495-$1,895 depending on finish, pump setup, and the exact dimensions selected.',
        category: 'pricing',
        sortOrder: 0,
      },
      {
        question: 'What is the most popular size range?',
        answer: 'The standard 4x4 architectural water wall usually lands around $2,195-$2,795 and works well as a balanced centerpiece for many residential spaces.',
        category: 'pricing',
        sortOrder: 1,
      },
      {
        question: 'What does a larger 4x5 or 5x5 build cost?',
        answer: 'A 4x5 example can fall around $2,950-$3,650, while a 5x5 full statement installation can range from about $3,950-$4,950 depending on final options.',
        category: 'pricing',
        sortOrder: 2,
      },
      {
        question: 'What add-ons affect the final quote?',
        answer: 'LED lighting, premium finishes, higher-output pumps, custom dimensions, and delivery or installation are all quoted separately and can move the total up.',
        category: 'add-ons',
        sortOrder: 3,
      },
      {
        question: 'Is installation included in the listed website price?',
        answer: 'No. Delivery and installation are quoted separately because site access, prep work, excavation, and hardscape conditions vary from project to project.',
        category: 'installation',
        sortOrder: 4,
      },
      {
        question: 'Is this meant to feel more custom or more off-the-shelf?',
        answer: 'The site positions the fountain as a premium architectural feature with clear starting ranges, not a low-cost mass-market garden product.',
        category: 'branding',
        sortOrder: 5,
      },
    ],
  });

  await prisma.siteContent.upsert({
    where: { key: 'home.hero' },
    update: {
      title: 'Architectural rain curtain fountains with clearer premium pricing.',
      subtitle: 'Concrete-look statement water walls for outdoor spaces that need presence, not filler decor.',
      body: 'The site should feel easy to shop without losing the custom premium positioning. Clear pricing ranges help buyers understand what a smaller standard build costs, what the most popular 4x4 size looks like, and how larger custom projects step up from there.',
      ctaLabel: 'Request a Quote',
      ctaHref: '/contact',
      imageUrl: '/images/IMG_5386.png',
    },
    create: {
      key: 'home.hero',
      title: 'Architectural rain curtain fountains with clearer premium pricing.',
      subtitle: 'Concrete-look statement water walls for outdoor spaces that need presence, not filler decor.',
      body: 'The site should feel easy to shop without losing the custom premium positioning. Clear pricing ranges help buyers understand what a smaller standard build costs, what the most popular 4x4 size looks like, and how larger custom projects step up from there.',
      ctaLabel: 'Request a Quote',
      ctaHref: '/contact',
      imageUrl: '/images/IMG_5386.png',
    },
  });

  await prisma.siteContent.upsert({
    where: { key: 'home.why-choose-us' },
    update: {
      title: 'A better pricing story for a premium website.',
      subtitle: 'Higher-end ranges with believable upgrade logic.',
      body: 'The website pricing should feel more architectural and premium. Buyers should see smaller standard builds, the most popular mid-size option, a larger size example, and a clear path into full custom projects with add-ons quoted separately.',
    },
    create: {
      key: 'home.why-choose-us',
      title: 'A better pricing story for a premium website.',
      subtitle: 'Higher-end ranges with believable upgrade logic.',
      body: 'The website pricing should feel more architectural and premium. Buyers should see smaller standard builds, the most popular mid-size option, a larger size example, and a clear path into full custom projects with add-ons quoted separately.',
    },
  });

  await prisma.siteContent.upsert({
    where: { key: 'cta.banner' },
    update: {
      title: 'Need a quote for your size, finish, or install scope?',
      subtitle: 'Website pricing gives the starting range. Final quotes adjust for dimensions, finish upgrades, pump strength, and delivery or installation.',
      ctaLabel: 'Request a Quote',
      ctaHref: '/contact',
    },
    create: {
      key: 'cta.banner',
      title: 'Need a quote for your size, finish, or install scope?',
      subtitle: 'Website pricing gives the starting range. Final quotes adjust for dimensions, finish upgrades, pump strength, and delivery or installation.',
      ctaLabel: 'Request a Quote',
      ctaHref: '/contact',
    },
  });

  const existingQuote = await prisma.quoteRequest.findFirst({ where: { email: 'sophia@example.com' } });
  if (!existingQuote) {
    await prisma.quoteRequest.create({
      data: {
        name: 'Sophia Bennett',
        email: 'sophia@example.com',
        phone: '(312) 555-0198',
        company: '',
        projectType: ProjectType.RESIDENTIAL,
        environment: EnvironmentType.OUTDOOR,
        preferredSize: "4' x 4' Water Wall",
        budgetRange: '$2,195-$2,795',
        timeline: 'Spring install',
        message: 'Looking at the standard 4x4 pricing range and want to know what LED lighting and finish upgrades would do to the final quote.',
        status: LeadStatus.NEW,
      },
    });
  }

  const existingBooking = await prisma.consultationBooking.findFirst({ where: { email: 'marcus@example.com' } });
  if (!existingBooking) {
    await prisma.consultationBooking.create({
      data: {
        name: 'Marcus Hale',
        email: 'marcus@example.com',
        phone: '(615) 555-0119',
        projectType: ProjectType.RESIDENTIAL,
        environment: EnvironmentType.OUTDOOR,
        preferredDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 4),
        notes: 'Customer wants a consultation about size tier, finish upgrades, and installation pricing before choosing between 4x4 and 4x5.',
        depositAmount: 0,
        status: BookingStatus.CONFIRMED,
        paymentStatus: PaymentStatus.PAID,
      },
    });
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
