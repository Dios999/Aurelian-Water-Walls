import { db } from '@/lib/db';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { formatDate } from '@/lib/utils';

export default async function AdminQuotesPage() {
  const quotes = await db.quoteRequest.findMany({ orderBy: { createdAt: 'desc' } });

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm uppercase tracking-[0.3em] text-stone-500">Quote Requests</p>
        <h1 className="mt-2 font-display text-5xl text-charcoal">Lead inbox</h1>
      </div>
      <div className="grid gap-4">
        {quotes.map((quote) => (
          <Card key={quote.id}>
            <CardHeader>
              <h2 className="text-xl font-medium text-charcoal">{quote.name}</h2>
              <p className="text-sm text-stone-500">{quote.email} • {quote.phone}</p>
            </CardHeader>
            <CardContent className="space-y-2 text-sm text-stone-600">
              <p>{quote.projectType} • {quote.environment} • {quote.budgetRange || 'Budget TBD'}</p>
              <p>{quote.message}</p>
              <p className="text-stone-500">Received {formatDate(quote.createdAt)}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
