import { db } from '@/lib/db';
import { Card, CardContent, CardHeader } from '@/components/ui/card';

export default async function AdminContentPage() {
  const content = await db.siteContent.findMany({ orderBy: { key: 'asc' } });

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm uppercase tracking-[0.3em] text-stone-500">Site Content</p>
        <h1 className="mt-2 font-display text-5xl text-charcoal">CMS blocks</h1>
      </div>
      <div className="grid gap-4">
        {content.map((item) => (
          <Card key={item.id}>
            <CardHeader>
              <h2 className="text-xl font-medium text-charcoal">{item.key}</h2>
              <p className="text-sm text-stone-500">{item.title}</p>
            </CardHeader>
            <CardContent><p className="text-sm leading-7 text-stone-600">{item.body}</p></CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
