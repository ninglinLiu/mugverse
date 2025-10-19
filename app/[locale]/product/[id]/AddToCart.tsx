"use client";
import { useState } from "react";
import { useCart } from "@/components/cart/CartProvider";
import { useTranslations } from "next-intl";
import Button from "@/components/Button";

export default function AddToCart({ p }: { p?: any }) {
  const t = useTranslations("product");
  const { add } = useCart();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  if (!p) {
    return (
      <div className="space-y-4">
        <div className="text-center text-gray-500">
          商品情報が読み込めません
        </div>
      </div>
    );
  }

  const handleAdd = () => {
    if (!p) return;
    
    add(
      { 
        id: p.id || 'unknown', 
        name: p.name_ja || p.name_en || 'Unknown Product', 
        price: Number(p.price || 0), 
        image: p.images?.[0] || '', 
        capacity_ml: p.capacity_ml || 0, 
        category: p.category || 'Unknown', 
        color: p.color || 'Unknown' 
      }, 
      qty
    );
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-4">
        <div>
          <label className="text-sm text-gray-600 block mb-1">{t("quantity")}</label>
          <input
            type="number" 
            min={1} 
            value={qty}
            onChange={(e) => setQty(Math.max(1, Number(e.target.value || 1)))}
            className="w-20 border rounded px-3 py-2 text-center"
            aria-label="数量"
          />
        </div>
      </div>

      <Button
        onClick={handleAdd}
        size="lg"
        className="w-full"
      >
        {added ? "✓ カートに追加しました" : t("addToCart")}
      </Button>
    </div>
  );
}


