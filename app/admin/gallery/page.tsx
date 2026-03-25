import { db } from '@/lib/db';
import { Card, CardContent, CardHeader } from '@/components/ui/card';

export default async function AdminGalleryPage() {
  const images = await db.galleryImage.findMany({ orderBy: { sortOrder: 'asc' } });

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm uppercase tracking-[0.3em] text-stone-500">Gallery</p>
        <h1 className="mt-2 font-display text-5xl text-charcoal">Manage gallery imagery</h1>
      </div>
      <Card>
        <CardHeader><h2 className="text-xl font-medium text-charcoal">Uploaded images</h2></CardHeader>
        <CardContent className="space-y-4">
          {images.map((image) => (
            <div key={image.id} className="rounded-2xl bg-white/70 p-4">
              <p className="font-medium text-charcoal">{image.title}</p>
              <p className="text-sm text-stone-500">{image.tag}</p>
              <p className="mt-2 text-sm text-stone-600">{image.imageUrl}</p>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
