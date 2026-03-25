'use server';

import { revalidatePath } from 'next/cache';
import { db } from '@/lib/db';
import { resend } from '@/lib/email/resend';
import { bookingConfirmationTemplate, quoteAdminTemplate, quoteConfirmationTemplate } from '@/lib/email/templates';
import { stripe } from '@/lib/stripe';
import { consultationSchema, quoteRequestSchema } from '@/lib/validators/contact';

export async function submitQuoteRequest(_: unknown, formData: FormData) {
  const parsed = quoteRequestSchema.safeParse(Object.fromEntries(formData.entries()));

  if (!parsed.success) {
    return { success: false, error: 'Please review the form fields and try again.' };
  }

  const quote = await db.quoteRequest.create({
    data: {
      ...parsed.data,
    },
  });

  if (resend) {
    await Promise.allSettled([
      resend.emails.send({
        from: 'Aurelian Water Walls <noreply@updates.aurelianwaterwalls.com>',
        to: parsed.data.email,
        subject: 'Your quote request has been received',
        html: quoteConfirmationTemplate(parsed.data.name),
      }),
      resend.emails.send({
        from: 'Aurelian Water Walls <noreply@updates.aurelianwaterwalls.com>',
        to: process.env.ADMIN_EMAIL || 'studio@aurelianwaterwalls.com',
        subject: 'New quote request',
        html: quoteAdminTemplate(parsed.data as Record<string, string>),
      }),
    ]);
  }

  revalidatePath('/admin/quotes');
  return { success: true, id: quote.id };
}

export async function submitConsultationBooking(
  _: { success: boolean; error: string; checkoutUrl: string | null; id?: string },
  formData: FormData
) {
  const parsed = consultationSchema.safeParse(Object.fromEntries(formData.entries()));

  if (!parsed.success) {
    return { success: false, error: 'Please complete all required booking details.', checkoutUrl: null };
  }

  const preferredDate = new Date(parsed.data.preferredDate);

  const booking = await db.consultationBooking.create({
    data: {
      name: parsed.data.name,
      email: parsed.data.email,
      phone: parsed.data.phone,
      company: parsed.data.company,
      projectType: parsed.data.projectType,
      environment: parsed.data.environment,
      preferredDate,
      notes: `${parsed.data.preferredTime}${parsed.data.notes ? ` | ${parsed.data.notes}` : ''}`,
      depositAmount: parsed.data.depositAmount,
    },
  });

  let checkoutUrl: string | null = null;
  const hasRealStripeKey = Boolean(
    process.env.STRIPE_SECRET_KEY &&
    process.env.STRIPE_SECRET_KEY !== 'sk_test_xxx' &&
    process.env.STRIPE_SECRET_KEY !== 'sk_live_xxx'
  );

  if (parsed.data.depositAmount > 0 && hasRealStripeKey) {
    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      customer_email: parsed.data.email,
      success_url: `${process.env.NEXTAUTH_URL}/consultation?success=1`,
      cancel_url: `${process.env.NEXTAUTH_URL}/consultation?canceled=1`,
      line_items: [
        {
          quantity: 1,
          price_data: {
            currency: 'usd',
            product_data: {
              name: 'Design Consultation Deposit',
              description: 'Deposit for architectural water feature consultation',
            },
            unit_amount: parsed.data.depositAmount * 100,
          },
        },
      ],
      metadata: {
        bookingId: booking.id,
        type: 'consultation',
      },
    });

    await db.consultationBooking.update({
      where: { id: booking.id },
      data: { stripeSessionId: session.id },
    });

    await db.order.create({
      data: {
        type: 'CONSULTATION',
        amount: parsed.data.depositAmount * 100,
        customerEmail: parsed.data.email,
        customerName: parsed.data.name,
        stripeSessionId: session.id,
        consultationBookingId: booking.id,
      },
    });

    checkoutUrl = session.url;
  }

  if (resend) {
    await resend.emails.send({
      from: 'Aurelian Water Walls <noreply@updates.aurelianwaterwalls.com>',
      to: parsed.data.email,
      subject: 'Consultation request received',
      html: bookingConfirmationTemplate(parsed.data.name, parsed.data.preferredDate, parsed.data.preferredTime),
    });
  }

  revalidatePath('/admin/bookings');
  return { success: true, error: '', id: booking.id, checkoutUrl };
}

export async function createProductCheckout(productId: string, customerEmail: string) {
  const product = await db.product.findUnique({ where: { id: productId } });
  const hasRealStripeKey = Boolean(
    process.env.STRIPE_SECRET_KEY &&
    process.env.STRIPE_SECRET_KEY !== 'sk_test_xxx' &&
    process.env.STRIPE_SECRET_KEY !== 'sk_live_xxx'
  );

  if (!product || !product.startingPrice) {
    return { success: false, error: 'Product is unavailable for direct checkout.' };
  }

  if (!hasRealStripeKey) {
    return { success: false, error: 'Online checkout is not configured yet. Please request pricing instead.' };
  }

  const session = await stripe.checkout.sessions.create({
    mode: 'payment',
    customer_email: customerEmail,
    success_url: `${process.env.NEXTAUTH_URL}/products/${product.slug}?paid=1`,
    cancel_url: `${process.env.NEXTAUTH_URL}/products/${product.slug}?canceled=1`,
    line_items: [
      {
        quantity: 1,
        price_data: {
          currency: 'usd',
          product_data: {
            name: product.name,
            description: product.shortDescription,
          },
          unit_amount: product.startingPrice * 100,
        },
      },
    ],
    metadata: {
      productId: product.id,
      type: 'product',
    },
  });

  await db.order.create({
    data: {
      type: 'FULL_PAYMENT',
      amount: product.startingPrice * 100,
      customerEmail,
      customerName: customerEmail,
      stripeSessionId: session.id,
      productId: product.id,
    },
  });

  return { success: true, checkoutUrl: session.url };
}
