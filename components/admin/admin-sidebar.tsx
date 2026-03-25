import Link from 'next/link';

const items = [
  ['Overview', '/admin'],
  ['Products', '/admin/products'],
  ['Gallery', '/admin/gallery'],
  ['Quotes', '/admin/quotes'],
  ['Bookings', '/admin/bookings'],
  ['Testimonials', '/admin/testimonials'],
  ['FAQs', '/admin/faqs'],
  ['Content', '/admin/content'],
];

export function AdminSidebar() {
  return (
    <aside className="glass-card h-fit p-5">
      <p className="mb-5 text-xs uppercase tracking-[0.25em] text-stone-500">Admin</p>
      <nav className="space-y-2">
        {items.map(([label, href]) => (
          <Link key={href} href={href} className="block rounded-2xl px-4 py-3 text-sm text-stone-700 transition hover:bg-white/70">
            {label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
