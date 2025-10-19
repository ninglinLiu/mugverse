import { NextResponse } from "next/server";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const orderId = searchParams.get("orderId");
  const amount = searchParams.get("amount");
  
  if (!orderId || !amount) {
    return NextResponse.json({ error: "Missing orderId or amount" }, { status: 400 });
  }

  const url = `${process.env.PAYPAY_CHECKOUT_URL}?orderId=${orderId}&amount=${amount}`;
  
  // TODO: Replace with official PayPay Online API once merchant onboarded
  return NextResponse.redirect(url, { status: 302 });
}


