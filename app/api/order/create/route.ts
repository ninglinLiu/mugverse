import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { randomUUID } from "crypto";

const supabase = createClient(
  process.env.SUPABASE_URL!, 
  process.env.SUPABASE_SERVICE_KEY!
);

export async function POST(req: Request) {
  try {
    const body = await req.json(); // { items:[{id, name, price, qty}], amount, payment_method, customer }
    
    if (!body.items || !Array.isArray(body.items) || body.items.length === 0) {
      return NextResponse.json({ error: "Items are required" }, { status: 400 });
    }
    
    if (!body.amount || body.amount <= 0) {
      return NextResponse.json({ error: "Valid amount is required" }, { status: 400 });
    }
    
    const orderId = randomUUID();
    const { error } = await supabase.from("orders").insert({
      id: orderId, 
      amount: body.amount, 
      currency: "JPY", 
      products: body.items,
      customer: body.customer || null, // ★ 保存客户信息
      status: "pending", 
      payment_method: body.payment_method, 
      country: "JP"
    });
    
    if (error) {
      console.error("Supabase error:", error);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }
    
    return NextResponse.json({ orderId });
  } catch (error) {
    console.error("Order creation error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
