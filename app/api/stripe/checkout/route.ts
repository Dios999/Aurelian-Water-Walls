import { NextResponse } from 'next/server';
import { createProductCheckout } from '@/lib/actions/contact';

export async function POST(request: Request) {
  const { productId, customerEmail } = await request.json();
  const result = await createProductCheckout(productId, customerEmail);
  return NextResponse.json(result);
}
