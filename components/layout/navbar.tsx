import Link from 'next/link';
import { siteConfig } from '@/lib/constants';
import { Button } from '@/components/ui/button';

const navItems = [
  { href: '/', label: 'Home' },
  { href: '/products/custom-cement-rain-curtain', label: 'Product' },
  { href: '/services', label: 'Customization' },
  { href: '/about', label: 'About' },
  { href: '/faq', label: 'FAQ' },
  { href: '/contact', label: 'Contact' },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-stone-200/70 bg-background/92 backdrop-blur-xl">
      <div className="container-shell flex h-20 items-center justify-between gap-6">
        <Link href="/" className="flex flex-col">
          <span className="font-display text-[2rem] font-semibold tracking-[0.01em] text-charcoal">Aurelian</span>
          <span className="text-[11px] uppercase tracking-[0.34em] text-stone-600">Water Walls</span>
        </Link>
        <nav className="hidden items-center gap-6 lg:flex">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="text-sm font-medium text-stone-700 transition hover:text-charcoal">
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-3 md:flex">
          <a href={`mailto:${siteConfig.email}`} className="text-sm text-stone-600">
            {siteConfig.email}
          </a>
          <Link href="/consultation">
            <Button>Book a Consultation</Button>
          </Link>
        </div>
      </div>
    </header>
  );
}
