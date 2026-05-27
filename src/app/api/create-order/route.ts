import { NextResponse } from 'next/server';
import Razorpay from 'razorpay';
import { supabase } from '@/lib/supabase'; // NOTE: Should use server role key for backend DB operations generally.
import { randomUUID } from 'crypto';

// Initialize razorpay instance
const razorpay = new Razorpay({
  key_id: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || 'dummy_key',
  key_secret: process.env.RAZORPAY_SECRET || 'dummy_secret',
});

export async function POST(req: Request) {
  try {
    const { amount, currency, bookingId, customerId } = await req.json();

    if (!amount) {
      return NextResponse.json({ error: 'Amount is required' }, { status: 400 });
    }

    // Convert amount to paise as Razorpay expects the amount in the smallest subunit
    const amountInPaise = Math.round(amount * 100);

    const options = {
      amount: amountInPaise,
      currency: currency || 'INR',
      receipt: `RCPT_${randomUUID()}`,
      notes: {
        bookingId: bookingId || 'none',
        customerId: customerId || 'none',
      },
    };

    const order = await razorpay.orders.create(options);

    // If using Supabase Admin Client, you could insert the pending payment record right here.
    return NextResponse.json({ order }, { status: 200 });
  } catch (error: any) {
    console.error('Razorpay Order error:', error);
    return NextResponse.json({ error: error.message || 'Error generating order' }, { status: 500 });
  }
}
