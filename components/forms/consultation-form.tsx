'use client';

import { useEffect } from 'react';
import { useFormState, useFormStatus } from 'react-dom';
import { consultationSlots } from '@/lib/constants';
import { submitConsultationBooking } from '@/lib/actions/contact';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';

const initialState: { success: boolean; error: string; checkoutUrl: string | null; id?: string } = { success: false, error: '', checkoutUrl: null };

export function ConsultationForm() {
  const [state, action] = useFormState(submitConsultationBooking, initialState);

  useEffect(() => {
    if (state.checkoutUrl) {
      window.location.href = state.checkoutUrl;
    }
  }, [state.checkoutUrl]);

  return (
    <form action={action} className="glass-card grid gap-5 p-8 md:grid-cols-2">
      <Field label="Name"><Input name="name" required /></Field>
      <Field label="Email"><Input name="email" type="email" required /></Field>
      <Field label="Phone"><Input name="phone" required /></Field>
      <Field label="Company (optional)"><Input name="company" /></Field>
      <Field label="Project type">
        <Select name="projectType" required>
          <option value="RESIDENTIAL">Residential</option>
          <option value="COMMERCIAL">Commercial</option>
          <option value="HOSPITALITY">Hospitality</option>
          <option value="WELLNESS">Spa / Wellness</option>
          <option value="MULTIFAMILY">Multifamily</option>
        </Select>
      </Field>
      <Field label="Indoor or outdoor">
        <Select name="environment" required>
          <option value="INDOOR">Indoor</option>
          <option value="OUTDOOR">Outdoor</option>
          <option value="BOTH">Not sure / both</option>
        </Select>
      </Field>
      <Field label="Preferred date"><Input name="preferredDate" type="date" required /></Field>
      <Field label="Preferred time">
        <Select name="preferredTime" required>
          {consultationSlots.map((slot) => <option key={slot} value={slot}>{slot}</option>)}
        </Select>
      </Field>
      <Field label="Deposit amount (USD)"><Input name="depositAmount" type="number" defaultValue={0} min={0} /></Field>
      <div className="md:col-span-2">
        <Field label="Project notes"><Textarea name="notes" placeholder="Describe the space, rough measurements, preferred install area, and any questions about digging, winter pump care, or payment terms." /></Field>
      </div>
      <div className="md:col-span-2 space-y-3">
        {state.error ? <p className="text-sm text-red-600">{state.error}</p> : null}
        {state.success && !state.checkoutUrl ? <p className="text-sm text-emerald-700">Consultation requested successfully.</p> : null}
        <SubmitButton>Request Consultation</SubmitButton>
      </div>
    </form>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return <div><Label>{label}</Label>{children}</div>;
}

function SubmitButton({ children }: { children: React.ReactNode }) {
  const { pending } = useFormStatus();
  return <Button type="submit" size="lg" disabled={pending}>{pending ? 'Processing...' : children}</Button>;
}
