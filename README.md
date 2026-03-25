# Aurelian Water Walls

Production-ready Next.js 14 starter for a luxury architectural water wall fountain brand.

## Stack

- Next.js 14 App Router
- TypeScript
- Tailwind CSS
- shadcn-style UI primitives
- Framer Motion-ready component structure
- Prisma ORM
- PostgreSQL
- NextAuth credentials admin auth
- Stripe Checkout for deposits / payments
- Resend email notifications
- UploadThing hook for admin image uploads
- Zod validation

## Features Included

### Public website
- Premium homepage with luxury positioning and CTA flow
- Product detail page with gallery, option selectors, pricing CTA, schema markup
- Gallery page with simple filtering
- About page
- Customization / services page
- Contact / quote request page
- Consultation booking page with deposit workflow
- FAQ page

### Admin dashboard
- Secure credentials-based login
- Dashboard overview with lead / booking / revenue stats
- Product listing management screen
- Gallery management screen
- Quote request inbox
- Consultation booking management
- Testimonial management
- FAQ management
- Site content block listing

### Backend flows
- Prisma schema for products, leads, bookings, orders, content, FAQs, testimonials, and media
- Contact / quote server action with DB persistence and email sends
- Consultation booking server action with DB persistence and optional Stripe checkout session
- Product checkout API route
- Stripe webhook to mark orders paid and confirm bookings
- Seed file with realistic sample content

## Project Structure

```text
luxury-water-wall/
├─ app/
│  ├─ (public)/
│  │  ├─ page.tsx
│  │  ├─ about/page.tsx
│  │  ├─ consultation/page.tsx
│  │  ├─ contact/page.tsx
│  │  ├─ faq/page.tsx
│  │  ├─ gallery/page.tsx
│  │  ├─ products/[slug]/page.tsx
│  │  └─ services/page.tsx
│  ├─ admin/
│  │  ├─ page.tsx
│  │  ├─ login/page.tsx
│  │  ├─ bookings/page.tsx
│  │  ├─ content/page.tsx
│  │  ├─ faqs/page.tsx
│  │  ├─ gallery/page.tsx
│  │  ├─ products/page.tsx
│  │  ├─ quotes/page.tsx
│  │  └─ testimonials/page.tsx
│  └─ api/
│     ├─ auth/[...nextauth]/route.ts
│     ├─ stripe/checkout/route.ts
│     ├─ stripe/webhook/route.ts
│     └─ uploadthing/route.ts
├─ auth.ts
├─ components/
│  ├─ admin/
│  ├─ forms/
│  ├─ layout/
│  ├─ marketing/
│  ├─ product/
│  └─ ui/
├─ lib/
│  ├─ actions/
│  ├─ email/
│  ├─ validators/
│  ├─ auth.ts
│  ├─ constants.ts
│  ├─ db.ts
│  ├─ metadata.ts
│  ├─ stripe.ts
│  ├─ uploadthing.ts
│  └─ utils.ts
├─ prisma/
│  ├─ schema.prisma
│  └─ seed.ts
├─ public/
├─ types/
├─ middleware.ts
├─ tailwind.config.ts
└─ package.json
```

## Setup

1. Copy environment file:
   - `cp .env.example .env` (or duplicate manually on Windows)

2. Fill required variables:
   - `DATABASE_URL`
   - `NEXTAUTH_SECRET`
   - `NEXTAUTH_URL`
   - `RESEND_API_KEY`
   - `ADMIN_EMAIL`
   - `STRIPE_SECRET_KEY`
   - `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`
   - `STRIPE_WEBHOOK_SECRET`
   - `UPLOADTHING_SECRET`
   - `UPLOADTHING_APP_ID`

3. Install dependencies:
   - `npm install`

4. Push Prisma schema:
   - `npx prisma db push`

5. Seed demo content:
   - `npm run db:seed`

6. Start development server:
   - `npm run dev`

7. Open:
   - Public site: `http://localhost:3000`
   - Admin login: `http://localhost:3000/admin/login`

## Default Seeded Admin

- Email: `admin@aurelianwaterwalls.com`
- Password: `ChangeMeNow123!`

Change this immediately in production.

## Stripe Flow

### Consultation deposit
1. User submits consultation form.
2. Booking is saved to `ConsultationBooking`.
3. If deposit amount is greater than 0, a Stripe Checkout session is created.
4. An `Order` record is created and tied to the booking.
5. Stripe webhook updates payment status to `PAID` and confirms the booking.

### Product checkout / deposit
1. User selects product options on the product page.
2. Frontend posts to `/api/stripe/checkout`.
3. Server creates Stripe Checkout session from product starting price.
4. `Order` record is created for downstream fulfillment.

## Contact / Quote Flow

1. Visitor completes quote form.
2. Zod validates inputs in a server action.
3. Submission is stored in `QuoteRequest`.
4. Confirmation email is sent to the customer.
5. Internal email is sent to admin.
6. Lead appears inside `/admin/quotes`.

## SEO Notes

- Central metadata helper in `lib/metadata.ts`
- Product schema markup on product detail page
- Open Graph and canonical support baked into metadata builder
- Fast image-first layouts with responsive rendering

## Production Recommendations

Before launch, you should still:
- Add real brand photography or premium rendered imagery
- Replace demo links and contact details
- Add stronger admin CRUD forms for create/edit/delete operations
- Add role-based authorization checks for admin write actions
- Add image optimization / CDN strategy
- Add error monitoring (Sentry, Logtail, etc.)
- Add analytics and event tracking
- Add tests for server actions and payment flows
- Add anti-spam protection for public forms

## Notes

The codebase is intentionally modular and ready for extension, but because I could not reliably run installs in this environment, treat this as a production-oriented scaffold that should be dependency-installed and linted locally before deployment.
