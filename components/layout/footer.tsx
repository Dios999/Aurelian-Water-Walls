import Link from 'next/link';
import { siteConfig } from '@/lib/constants';

export function Footer() {
  return (
    <footer className="surface-dark mt-20 text-white">
      <div className="container-shell grid gap-10 py-14 md:grid-cols-4">
        <div>
          <p className="font-display text-2xl">Aurelian</p>
          <p className="mt-3 text-sm leading-6 text-white/70">Custom cement rain-curtain fountains with recirculating pump systems, finish options, and made-to-order sizing.</p>
        </div>
        <div>
          <p className="mb-4 text-sm uppercase tracking-[0.25em] text-white/60">Navigate</p>
          <div className="space-y-3 text-sm text-white/80">
            <Link href="/services">Customization</Link><br />
            <Link href="/about">About</Link><br />
            <Link href="/contact">Request a Quote</Link>
          </div>
        </div>
        <div>
          <p className="mb-4 text-sm uppercase tracking-[0.25em] text-white/60">Contact</p>
          <div className="space-y-3 text-sm text-white/80">
            <p>{siteConfig.phone}</p>
            <p>{siteConfig.email}</p>
            <p>{siteConfig.address}</p>
          </div>
        </div>
        <div>
          <p className="mb-4 text-sm uppercase tracking-[0.25em] text-white/60">Social</p>
          <div className="space-y-3 text-sm text-white/80">
            <a href={siteConfig.social.instagram}>Instagram</a><br />
            <a href={siteConfig.social.pinterest}>Pinterest</a><br />
            <a href={siteConfig.social.linkedin}>LinkedIn</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
