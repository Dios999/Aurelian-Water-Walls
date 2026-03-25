'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { submitQuoteRequest } from '@/lib/actions/contact';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';

const initialState = { success: false, error: '' };

export function QuoteForm() {
  const [state, action] = useFormState(submitQuoteRequest, initialState);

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
      <Field label="Preferred size"><Input name="preferredSize" placeholder="4x4, 5x5, or not sure yet" /></Field>
      <Field label="Budget range"><Input name="budgetRange" placeholder="$600-$900, $1,200-$1,400, or custom" /></Field>
      <Field label="Timeline"><Input name="timeline" placeholder="As soon as possible / next month / flexible" /></Field>
      <div className="md:col-span-2">
        <Field label="Message"><Textarea name="message" required placeholder="Describe the space, rough width/height, where you want it placed, if digging/install is needed, and any questions about winter maintenance or payment." /></Field>
      </div>
      <div className="md:col-span-2 space-y-3">
        {state.error ? <p className="text-sm text-red-600">{state.error}</p> : null}
        {state.success ? <p className="text-sm text-emerald-700">Thanks — your request has been received.</p> : null}
        <SubmitButton>Request a Quote</SubmitButton>
      </div>
    </form>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return <div><Label>{label}</Label>{children}</div>;
}

function SubmitButton({ children }: { children: React.ReactNode }) {
  const { pending } = useFormStatus();
  return <Button type="submit" size="lg" disabled={pending}>{pending ? 'Submitting...' : children}</Button>;
}
