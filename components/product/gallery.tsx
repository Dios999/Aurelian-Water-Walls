'use client';

import Image from 'next/image';
import { ProductImage } from '@prisma/client';
import { Card } from '@/components/ui/card';

export function ProductGallery({ images }: { images: ProductImage[] }) {
  const image = images[0];

  if (!image) return null;

  return (
    <div className="space-y-4">
      <Card className="overflow-hidden p-2">
        <div className="motion-image relative aspect-[4/4.6] overflow-hidden rounded-[1.6rem] border border-stone-200/80 bg-[#F8F3EC]">
          <Image src={image.url} alt={image.alt} fill className="object-cover" />
        </div>
      </Card>
      <p className="text-sm leading-7 text-stone-600">Shown in standard concrete finish with integrated lighting.</p>
    </div>
  );
}
