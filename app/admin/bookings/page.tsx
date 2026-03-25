import { db } from '@/lib/db';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { formatCurrency, formatDate } from '@/lib/utils';

export default async function AdminBookingsPage() {
  const bookings = await db.consultationBooking.findMany({ orderBy: { preferredDate: 'asc' } });

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm uppercase tracking-[0.3em] text-stone-500">Consultations</p>
        <h1 className="mt-2 font-display text-5xl text-charcoal">Booking management</h1>
      </div>
      <div className="grid gap-4">
        {bookings.map((booking) => (
          <Card key={booking.id}>
            <CardHeader>
              <h2 className="text-xl font-medium text-charcoal">{booking.name}</h2>
              <p className="text-sm text-stone-500">{booking.email} • {booking.phone}</p>
            </CardHeader>
            <CardContent className="space-y-2 text-sm text-stone-600">
              <p>{formatDate(booking.preferredDate)}</p>
              <p>Status: {booking.status} • Payment: {booking.paymentStatus}</p>
              <p>Deposit: {formatCurrency(booking.depositAmount ?? undefined)}</p>
              {booking.notes ? <p>{booking.notes}</p> : null}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
