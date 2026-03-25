import { Card, CardContent } from '@/components/ui/card';

export function MetricCard({ label, value, helper }: { label: string; value: string | number; helper?: string }) {
  return (
    <Card>
      <CardContent className="space-y-2 p-6">
        <p className="text-xs uppercase tracking-[0.2em] text-stone-500">{label}</p>
        <p className="font-display text-4xl text-charcoal">{value}</p>
        {helper ? <p className="text-sm text-stone-500">{helper}</p> : null}
      </CardContent>
    </Card>
  );
}
