"use client";
import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import { useCart } from "./cart/CartProvider";

export default function CartIcon({ locale }: { locale: string }) {
  const { count } = useCart();
  
  return (
    <Link 
      href={`/${locale}/cart`} 
      aria-label="カート" 
      className="relative inline-flex p-2 hover:bg-cream rounded-full transition-colors"
    >
      <ShoppingCart size={20} />
      {count > 0 && (
        <span className="absolute -top-1 -right-1 bg-sand text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
          {count}
        </span>
      )}
    </Link>
  );
}


