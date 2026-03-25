import Link from 'next/link';
import { db } from '@/lib/db';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { formatCurrency } from '@/lib/utils';

export default async function AdminProductsPage() {
  const products = await db.product.findMany({ include: { images: true }, orderBy: { updatedAt: 'desc' } });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-stone-500">Products</p>
          <h1 className="mt-2 font-display text-5xl text-charcoal">Manage products</h1>
        </div>
        <Button>Create Product</Button>
      </div>
      <div className="grid gap-5">
        {products.map((product) => (
          <Card key={product.id}>
            <CardHeader className="flex flex-row items-start justify-between gap-4">
              <div>
                <h2 className="text-2xl font-medium text-charcoal">{product.name}</h2>
                <p className="text-sm text-stone-500">/{product.slug}</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-stone-500">Starting at</p>
                <p className="text-lg font-medium text-charcoal">{formatCurrency(product.startingPrice ?? undefined)}</p>
              </div>
            </CardHeader>
            <CardContent className="flex items-center justify-between gap-4">
              <p className="max-w-3xl text-sm leading-7 text-stone-600">{product.shortDescription}</p>
              <Link href={`/products/${product.slug}`}><Button variant="outline">View</Button></Link>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
