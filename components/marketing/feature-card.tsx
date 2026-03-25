import type { LucideIcon } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

export function FeatureCard({ icon: Icon, title, description }: { icon: LucideIcon; title: string; description: string }) {
  return (
    <Card className="h-full border-white/60">
      <CardContent className="space-y-4 p-6">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-stone-900 text-white">
          <Icon className="h-5 w-5" />
        </div>
        <h3 className="text-xl font-medium text-charcoal">{title}</h3>
        <p className="text-sm leading-7 text-stone-600">{description}</p>
      </CardContent>
    </Card>
  );
}
