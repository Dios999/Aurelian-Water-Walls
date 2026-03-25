import Link from 'next/link';
import { buildMetadata } from '@/lib/metadata';
import { SectionHeading } from '@/components/marketing/section-heading';
import { Button } from '@/components/ui/button';

export const metadata = buildMetadata({ title: 'Gallery', description: 'Gallery is temporarily hidden while the site is being updated with real project photos.', path: '/gallery' });

export default function GalleryPage() {
  return (
    <section className="section-space">
      <div className="container-shell space-y-10">
        <SectionHeading eyebrow="Gallery" title="Gallery is temporarily hidden while real project photos are being updated." description="For now, the site is focused on the actual product page, practical pricing guidance, and quote requests based on your space." />
        <div className="glass-card p-8">
          <p className="text-sm leading-7 text-stone-600">If you want details about size, installation, winter care, or pricing, use the product page or request a quote with photos of the area where the fountain would go.</p>
          <div className="mt-6 flex flex-wrap gap-4">
            <Link href="/products/custom-cement-rain-curtain"><Button size="lg">View Product</Button></Link>
            <Link href="/contact"><Button size="lg" variant="outline">Request a Quote</Button></Link>
          </div>
        </div>
      </div>
    </section>
  );
}
