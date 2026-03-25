import { db } from '@/lib/db';
import { MetricCard } from '@/components/admin/metric-card';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { formatCurrency, formatDate } from '@/lib/utils';

export default async function AdminDashboardPage() {
  const [products, quotes, bookings, orders] = await Promise.all([
    db.product.count(),
    db.quoteRequest.findMany({ orderBy: { createdAt: 'desc' }, take: 5 }),
    db.consultationBooking.findMany({ orderBy: { createdAt: 'desc' }, take: 5 }),
    db.order.findMany({ orderBy: { createdAt: 'desc' } }),
  ]);

  const revenue = orders.filter((order) => order.status === 'PAID').reduce((sum, order) => sum + order.amount, 0) / 100;

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm uppercase tracking-[0.3em] text-stone-500">Dashboard</p>
        <h1 className="mt-2 font-display text-5xl text-charcoal">Studio overview</h1>
      </div>
      <div className="grid gap-4 md:grid-cols-4">
        <MetricCard label="Products" value={products} />
        <MetricCard label="Quote requests" value={quotes.length} />
        <MetricCard label="Bookings" value={bookings.length} />
        <MetricCard label="Revenue" value={formatCurrency(revenue)} />
      </div>
      <div className="grid gap-6 xl:grid-cols-2">
        <Card>
          <CardHeader><h2 className="text-xl font-medium text-charcoal">Recent quote requests</h2></CardHeader>
          <CardContent className="space-y-4">
            {quotes.map((quote) => (
              <div key={quote.id} className="rounded-2xl bg-white/70 p-4">
                <p className="font-medium text-charcoal">{quote.name}</p>
                <p className="text-sm text-stone-600">{quote.projectType} • {quote.environment}</p>
                <p className="mt-2 text-sm text-stone-500">{formatDate(quote.createdAt)}</p>
              </div>
            ))}
          </CardContent>
        </Card>
        <Card>
          <CardHeader><h2 className="text-xl font-medium text-charcoal">Upcoming consultations</h2></CardHeader>
          <CardContent className="space-y-4">
            {bookings.map((booking) => (
              <div key={booking.id} className="rounded-2xl bg-white/70 p-4">
                <p className="font-medium text-charcoal">{booking.name}</p>
                <p className="text-sm text-stone-600">{formatDate(booking.preferredDate)}</p>
                <p className="mt-2 text-sm text-stone-500">{booking.paymentStatus}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
