import { headers } from 'next/headers';
import { NextResponse } from 'next/server';
import Stripe from 'stripe';
import { stripe } from '@/lib/stripe';
import { db } from '@/lib/db';

export async function POST(req: Request) {
  const body = await req.text();
  const signature = headers().get('stripe-signature');

  if (!signature || !process.env.STRIPE_WEBHOOK_SECRET) {
    return new NextResponse('Missing webhook signature', { status: 400 });
  }

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(body, signature, process.env.STRIPE_WEBHOOK_SECRET);
  } catch (error) {
    return new NextResponse(`Webhook Error: ${(error as Error).message}`, { status: 400 });
  }

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object as Stripe.Checkout.Session;

    await db.order.updateMany({
      where: { stripeSessionId: session.id },
      data: {
        status: 'PAID',
        stripePaymentIntentId: session.payment_intent?.toString(),
      },
    });

    if (session.metadata?.bookingId) {
      await db.consultationBooking.update({
        where: { id: session.metadata.bookingId },
        data: { paymentStatus: 'PAID', status: 'CONFIRMED' },
      });
    }
  }

  return NextResponse.json({ received: true });
}
