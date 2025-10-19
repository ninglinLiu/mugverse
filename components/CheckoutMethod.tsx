"use client";
import { useState } from "react";

interface CheckoutMethodProps {
  onChange: (method: "stripe" | "paypay" | "pingpong") => void;
}

export default function CheckoutMethod({ onChange }: CheckoutMethodProps) {
  const [method, setMethod] = useState<"stripe" | "paypay" | "pingpong">("paypay");

  const handleChange = (newMethod: "stripe" | "paypay" | "pingpong") => {
    setMethod(newMethod);
    onChange(newMethod);
  };

  return (
    <div className="space-y-3">
      <div className="text-sm font-medium text-dark">お支払い方法</div>
      <div className="space-y-2">
        <label className="flex items-center gap-3 cursor-pointer p-3 border border-cream rounded-lg hover:bg-cream/50 transition-colors">
          <input 
            type="radio" 
            name="paymentMethod" 
            checked={method === "stripe"} 
            onChange={() => handleChange("stripe")}
            className="accent-sand"
          />
          <span className="text-sm">クレジットカード（Stripe）</span>
        </label>
        
        <label className="flex items-center gap-3 cursor-pointer p-3 border border-cream rounded-lg hover:bg-cream/50 transition-colors">
          <input 
            type="radio" 
            name="paymentMethod" 
            checked={method === "paypay"} 
            onChange={() => handleChange("paypay")}
            className="accent-sand"
          />
          <span className="text-sm">PayPay（外部決済）</span>
        </label>
        
        <label className="flex items-center gap-3 cursor-pointer p-3 border border-cream rounded-lg hover:bg-cream/50 transition-colors">
          <input 
            type="radio" 
            name="paymentMethod" 
            checked={method === "pingpong"} 
            onChange={() => handleChange("pingpong")}
            className="accent-sand"
          />
          <span className="text-sm">PingPong（外部決済）</span>
        </label>
      </div>
    </div>
  );
}


