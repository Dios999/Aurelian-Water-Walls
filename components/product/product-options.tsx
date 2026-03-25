import Link from 'next/link';
import { Product, ProductOption } from '@prisma/client';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { formatCurrency } from '@/lib/utils';

function findOption(options: ProductOption[], group: string, includes?: string) {
  return options.find((option) => option.optionGroup === group && (!includes || option.name.toLowerCase().includes(includes.toLowerCase())));
}

export function ProductOptions({ product, options }: { product: Product; options: ProductOption[] }) {
  const popularSize = findOption(options, 'size', "4' x 4'")?.name || "4' x 4' Water Wall";
  const premiumFinish = findOption(options, 'finish', 'premium')?.name || 'Premium finish upgrades available';
  const lighting = findOption(options, 'lighting', 'LED')?.name || 'Integrated lighting available';
  const pump = findOption(options, 'pump', 'Higher')?.name || 'Higher-output pump upgrades available';

  const specList = [
    ['Popular size', popularSize],
    ['Finish options', premiumFinish],
    ['Lighting', lighting],
    ['Pump system', pump],
    ['Install quoting', 'Site-based and quoted separately'],
  ];

  const quoteHref = `/contact?product=${encodeURIComponent(product.name)}`;

  return (
    <Card>
      <CardContent className="space-y-7 p-8">
        <div className="grid gap-4 sm:grid-cols-2">
          {specList.map(([label, value]) => (
            <div key={label} className="rounded-2xl border border-stone-200 bg-white/65 p-4">
              <p className="text-xs uppercase tracking-[0.2em] text-stone-500">{label}</p>
              <p className="mt-2 text-sm leading-7 text-stone-700">{value}</p>
            </div>
          ))}
        </div>

        <div className="rounded-[1.75rem] border border-stone-200 bg-[#F8F3EC] p-6 shadow-soft">
          <p className="text-xs uppercase tracking-[0.2em] text-stone-500">Quote summary</p>
          <p className="mt-3 text-4xl font-medium text-[#5A493D]">Starting at {product.customQuoteOnly ? 'Custom pricing' : formatCurrency(product.startingPrice || undefined)}</p>
          <p className="mt-4 text-sm leading-7 text-stone-600">Final pricing depends on size, finish selection, lighting, pump strength, and the delivery or installation scope for your project.</p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <Link href={quoteHref} className="w-full"><Button className="w-full" size="lg">Request Pricing</Button></Link>
          <Link href="/consultation" className="w-full"><Button variant="outline" size="lg" className="w-full">Book a Consultation</Button></Link>
        </div>
      </CardContent>
    </Card>
  );
}
