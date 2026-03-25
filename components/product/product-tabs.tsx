'use client';

import { useState } from 'react';
import { Product } from '@prisma/client';

const tabs = ['Description', 'Specs', 'Installation', 'FAQ'] as const;

export function ProductTabs({ product, faqs }: { product: Product; faqs: { question: string; answer: string }[] }) {
  const [active, setActive] = useState<(typeof tabs)[number]>('Description');

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-3">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActive(tab)}
            className={`rounded-full px-4 py-2 text-sm ${active === tab ? 'bg-charcoal text-white' : 'bg-white/70 text-stone-700'}`}
          >
            {tab}
          </button>
        ))}
      </div>
      <div className="glass-card p-8 text-stone-700">
        {active === 'Description' && <p className="leading-8">{product.description}</p>}
        {active === 'Specs' && (
          <div className="grid gap-4 md:grid-cols-2">
            <Spec label="Dimensions" value={product.dimensions} />
            <Spec label="Material" value={product.material} />
            <Spec label="Finish" value={product.finish} />
            <Spec label="Water Flow" value={product.waterFlowStyle} />
            <Spec label="Pump System" value={product.pumpSystem} />
            <Spec label="Lighting" value={product.lighting} />
            <Spec label="Compatibility" value={product.indoorOutdoor} />
            <Spec label="Maintenance" value={product.maintenanceNotes} />
          </div>
        )}
        {active === 'Installation' && <p className="leading-8">{product.installationNotes}</p>}
        {active === 'FAQ' && (
          <div className="space-y-4">
            {faqs.map((faq) => (
              <div key={faq.question} className="rounded-2xl border border-stone-200 bg-white/60 p-5">
                <p className="font-medium text-charcoal">{faq.question}</p>
                <p className="mt-2 text-sm leading-7">{faq.answer}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function Spec({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-stone-200 bg-white/70 p-4">
      <p className="text-xs uppercase tracking-[0.2em] text-stone-500">{label}</p>
      <p className="mt-2 text-sm leading-7 text-stone-700">{value}</p>
    </div>
  );
}
