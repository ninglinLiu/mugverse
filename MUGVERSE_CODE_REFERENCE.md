# MugVerse プロジェクト - コードリファレンス

## 📋 目次
1. [API ルート](#api-ルート)
2. [コンポーネント](#コンポーネント)
3. [ライブラリ](#ライブラリ)
4. [設定ファイル](#設定ファイル)
5. [データベース](#データベース)
6. [環境変数](#環境変数)

---

## 🔌 API ルート

### 商品データ取得 (`app/api/products/route.ts`)
```typescript
import { NextResponse } from "next/server";

export const revalidate = 60;

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const preview = searchParams.get("preview") === "1";
  const url = process.env.GOOGLE_SHEETS_JSON_URL!;
  
  if (!url) {
    return NextResponse.json(
      { error: "GOOGLE_SHEETS_JSON_URL missing" }, 
      { status: 500 }
    );
  }

  const res = await fetch(url, { 
    cache: preview ? "no-store" : "default" 
  });
  const rows = await res.json();

  const products = rows.map((r: any) => ({
    id: String(r.id),
    name_ja: r.name_ja,
    description_ja: r.description_ja,
    price: Number(r.price),
    images: String(r.images || "")
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean),
    color: r.color || "ホワイト",
    capacity_ml: Number(r.capacity_ml || 0),
    use_case: r.use_case || "",
    category: r.category || "",
    origin: r.origin || "日本",
    tags: (r.tags || "")
      .split(",")
      .map((s: string) => s.trim())
      .filter(Boolean),
    material: "ceramic"
  }));

  return NextResponse.json({ products });
}
```

### 注文作成 (`app/api/order/create/route.ts`)
```typescript
import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { randomUUID } from "crypto";

const supabase = createClient(
  process.env.SUPABASE_URL!, 
  process.env.SUPABASE_SERVICE_KEY!
);

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { items, amount, payment_method } = body;

    if (!items || !Array.isArray(items) || items.length === 0) {
      return NextResponse.json(
        { error: "Items are required" }, 
        { status: 400 }
      );
    }

    if (!amount || amount <= 0) {
      return NextResponse.json(
        { error: "Valid amount is required" }, 
        { status: 400 }
      );
    }

    if (!payment_method) {
      return NextResponse.json(
        { error: "Payment method is required" }, 
        { status: 400 }
      );
    }

    const orderId = randomUUID();

    const { error } = await supabase.from("orders").insert({
      id: orderId,
      amount: amount,
      currency: "JPY",
      products: items,
      status: "pending",
      payment_method: payment_method,
      country: "JP"
    });

    if (error) {
      console.error("Supabase error:", error);
      return NextResponse.json(
        { error: error.message }, 
        { status: 500 }
      );
    }

    return NextResponse.json({ orderId });

  } catch (error) {
    console.error("Order creation error:", error);
    return NextResponse.json(
      { error: "Internal server error" }, 
      { status: 500 }
    );
  }
}
```

### Stripe決済 (`app/api/checkout/route.ts`)
```typescript
import { NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";

export async function POST(req: Request) {
  try {
    const { items, orderId } = await req.json();

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: items.map((item: any) => ({
        price_data: {
          currency: "jpy",
          product_data: {
            name: item.name,
            description: item.description,
          },
          unit_amount: item.price,
        },
        quantity: item.quantity,
      })),
      success_url: `${process.env.NEXT_PUBLIC_SITE_URL}/ja/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.NEXT_PUBLIC_SITE_URL}/ja/cancel`,
      metadata: {
        orderId: orderId,
      },
    });

    return NextResponse.json({ url: session.url });

  } catch (error) {
    console.error("Stripe error:", error);
    return NextResponse.json(
      { error: "Payment processing failed" }, 
      { status: 500 }
    );
  }
}
```

### PayPay決済リダイレクト (`app/api/paypay/redirect/route.ts`)
```typescript
import { NextResponse } from "next/server";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const orderId = searchParams.get("orderId");
  const amount = searchParams.get("amount");
  
  if (!orderId || !amount) {
    return NextResponse.json(
      { error: "Missing orderId or amount" }, 
      { status: 400 }
    );
  }

  const url = `${process.env.PAYPAY_CHECKOUT_URL}?orderId=${orderId}&amount=${amount}`;
  return NextResponse.redirect(url, { status: 302 });
}
```

### PayPay Webhook (`app/api/paypay/webhook/route.ts`)
```typescript
import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.SUPABASE_URL!, 
  process.env.SUPABASE_SERVICE_KEY!
);

export async function POST(req: Request) {
  try {
    const payload = await req.json();
    
    // TODO: PayPayの署名検証を実装
    // const signature = req.headers.get('x-paypay-signature');
    // if (!verifyPayPaySignature(payload, signature)) {
    //   return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
    // }

    const orderId = payload.orderId;
    if (!orderId) {
      return NextResponse.json({ error: "Missing orderId" }, { status: 400 });
    }

    await supabase
      .from("orders")
      .update({ status: "paid" })
      .eq("id", orderId);

    return NextResponse.json({ ok: true });

  } catch (error) {
    console.error("PayPay webhook error:", error);
    return NextResponse.json(
      { error: "Webhook processing failed" }, 
      { status: 500 }
    );
  }
}
```

### PingPong決済リダイレクト (`app/api/pingpong/redirect/route.ts`)
```typescript
import { NextResponse } from "next/server";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const orderId = searchParams.get("orderId");
  const amount = searchParams.get("amount");
  
  if (!orderId || !amount) {
    return NextResponse.json(
      { error: "Missing orderId or amount" }, 
      { status: 400 }
    );
  }

  const url = `${process.env.PINGPONG_PAYLINK_URL}?orderId=${orderId}&amount=${amount}`;
  return NextResponse.redirect(url, { status: 302 });
}
```

### PingPong Webhook (`app/api/pingpong/webhook/route.ts`)
```typescript
import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.SUPABASE_URL!, 
  process.env.SUPABASE_SERVICE_KEY!
);

export async function POST(req: Request) {
  try {
    const payload = await req.json();
    
    // TODO: PingPongの署名検証を実装
    // const signature = req.headers.get('x-pingpong-signature');
    // if (!verifyPingPongSignature(payload, signature)) {
    //   return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
    // }

    const orderId = payload.orderId;
    if (!orderId) {
      return NextResponse.json({ error: "Missing orderId" }, { status: 400 });
    }

    await supabase
      .from("orders")
      .update({ status: "paid" })
      .eq("id", orderId);

    return NextResponse.json({ ok: true });

  } catch (error) {
    console.error("PingPong webhook error:", error);
    return NextResponse.json(
      { error: "Webhook processing failed" }, 
      { status: 500 }
    );
  }
}
```

### Stripe Webhook (`app/api/stripe-webhook/route.ts`)
```typescript
import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import Stripe from "stripe";

const supabase = createClient(
  process.env.SUPABASE_URL!, 
  process.env.SUPABASE_SERVICE_KEY!
);

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

export async function POST(req: Request) {
  try {
    const payload = await req.text();
    const sig = req.headers.get("stripe-signature")!;

    let event: Stripe.Event;

    try {
      event = stripe.webhooks.constructEvent(
        payload, 
        sig, 
        process.env.STRIPE_WEBHOOK_SECRET!
      );
    } catch (err) {
      console.error("Webhook signature verification failed:", err);
      return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
    }

    if (event.type === "checkout.session.completed") {
      const session = event.data.object as Stripe.Checkout.Session;
      const orderId = session.metadata?.orderId;

      if (orderId) {
        await supabase
          .from("orders")
          .update({ status: "paid" })
          .eq("id", orderId);
      }
    }

    return NextResponse.json({ received: true });

  } catch (error) {
    console.error("Webhook error:", error);
    return NextResponse.json(
      { error: "Webhook processing failed" }, 
      { status: 500 }
    );
  }
}
```

---

## 🧩 コンポーネント

### ヘッダー (`components/Header.tsx`)
```typescript
"use client";

import Link from "next/link";
import { ShoppingCart, Menu, X, Globe } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslations } from "next-intl";

interface HeaderProps {
  locale: string;
}

const Header = ({ locale }: HeaderProps) => {
  const t = useTranslations('nav');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: `/${locale}`, label: t('home') },
    { href: `/${locale}/shop`, label: t('shop') },
    { href: `/${locale}/about`, label: t('about') },
    { href: `/${locale}/blog`, label: t('blog') },
    { href: `/${locale}/contact`, label: t('contact') },
  ];

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-cream">
      <nav className="container mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link href={`/${locale}`} className="text-2xl font-playfair font-bold text-dark hover:text-sand transition-colors">
          MugVerse
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-dark hover:text-sand transition-colors font-medium"
            >
              {link.label}
            </Link>
          ))}
          
          {/* Japan Only - No Locale Switcher */}
          <div className="flex items-center gap-1 text-dark font-medium">
            <Globe size={18} />
            日本語
          </div>

          <button className="p-2 hover:bg-cream rounded-full transition-colors relative">
            <ShoppingCart size={20} />
            <span className="absolute -top-1 -right-1 bg-sand text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
              0
            </span>
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 hover:bg-cream rounded-lg transition-colors"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-background border-b border-cream overflow-hidden"
          >
            <div className="container mx-auto px-4 py-4 space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="block text-dark hover:text-sand transition-colors font-medium py-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              
              {/* Mobile Locale Switcher - Japan Only */}
              <div className="pt-4 border-t border-cream">
                <p className="text-xs text-dark/60 mb-2">言語</p>
                <div className="flex gap-2">
                  <span className="px-3 py-1 rounded-full text-sm font-medium bg-sand text-white">
                    日本語
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
```

### フッター (`components/Footer.tsx`)
```typescript
"use client";

import Link from "next/link";
import { Instagram, Twitter, Mail } from "lucide-react";
import { useTranslations } from "next-intl";

interface FooterProps {
  locale: string;
}

const Footer = ({ locale }: FooterProps) => {
  const t = useTranslations('footer');

  return (
    <footer className="bg-cream text-dark py-12 mt-20">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-playfair font-bold mb-4">MugVerse</h3>
            <p className="text-sm mb-4">{t('tagline')}</p>
            <p className="text-xs text-dark/70">
              {t('description')}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">{t('quickLinks')}</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href={`/${locale}/shop`} className="hover:text-sand transition-colors">
                  {t('shopAll')}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/about`} className="hover:text-sand transition-colors">
                  {t('ourStory')}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/contact`} className="hover:text-sand transition-colors">
                  {t('contact')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-semibold mb-4">{t('legal')}</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href={`/${locale}/legal/privacy-policy`} className="hover:text-sand transition-colors">
                  {t('privacyPolicy')}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/legal/terms`} className="hover:text-sand transition-colors">
                  {t('terms')}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/legal/refunds`} className="hover:text-sand transition-colors">
                  {t('refunds')}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/legal/cookies`} className="hover:text-sand transition-colors">
                  {t('cookies')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-semibold mb-4">{t('stayConnected')}</h4>
            <p className="text-sm mb-4">{t('newsletter')}</p>
            <div className="flex space-x-4">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-sand transition-colors">
                <Instagram size={20} />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-sand transition-colors">
                <Twitter size={20} />
              </a>
              <a href="mailto:hello@mugverse.jp" className="hover:text-sand transition-colors">
                <Mail size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-dark/10 pt-8 text-center text-sm text-dark/70">
          <p>&copy; {new Date().getFullYear()} MugVerse. {t('allRightsReserved')}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
```

### ボタン (`components/Button.tsx`)
```typescript
import { ButtonHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "secondary" | "outline";
  size?: "sm" | "md" | "lg";
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "md", ...props }, ref) => {
    return (
      <button
        className={cn(
          "inline-flex items-center justify-center rounded-md font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none ring-offset-background",
          {
            "bg-sand text-white hover:bg-sand/90": variant === "default",
            "bg-cream text-dark hover:bg-cream/80": variant === "secondary",
            "border border-sand text-sand hover:bg-sand hover:text-white": variant === "outline",
          },
          {
            "h-9 px-3 text-sm": size === "sm",
            "h-10 px-4 py-2": size === "md",
            "h-12 px-8 text-lg": size === "lg",
          },
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);

Button.displayName = "Button";

export default Button;
```

### 商品カード (`components/ProductCard.tsx`)
```typescript
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Eye, Heart } from "lucide-react";

interface Product {
  id: string;
  name_ja: string;
  description_ja: string;
  price: number;
  images: string[];
  color: string;
  capacity_ml: number;
  use_case: string;
  category: string;
  origin: string;
  tags: string[];
  material: string;
}

interface ProductCardProps {
  product: Product;
  locale: string;
}

const ProductCard = ({ product, locale }: ProductCardProps) => {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      transition={{ duration: 0.2 }}
      className="group bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-lg transition-shadow"
    >
      <div className="relative aspect-square overflow-hidden">
        <Image
          src={product.images[0]}
          alt={product.name_ja}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />
        
        {/* Quick View Overlay */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
          <Link
            href={`/${locale}/product/${product.id}`}
            className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white/90 text-dark px-4 py-2 rounded-full flex items-center gap-2 hover:bg-white"
          >
            <Eye size={16} />
            クイックビュー
          </Link>
        </div>

        {/* Wishlist Button */}
        <button className="absolute top-3 right-3 p-2 bg-white/80 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-white">
          <Heart size={16} className="text-gray-600" />
        </button>
      </div>

      <div className="p-4">
        <h3 className="font-semibold text-dark mb-2 line-clamp-2">
          {product.name_ja}
        </h3>
        
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-gray-500">{product.category}</span>
          <span className="text-sm text-gray-500">{product.capacity_ml}ml</span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-lg font-bold text-dark">
            ¥{product.price.toLocaleString()}
          </span>
          <span className="text-xs text-gray-500">{product.origin}</span>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
```

### 決済方法選択 (`components/CheckoutMethod.tsx`)
```typescript
"use client";
import { useState } from "react";

interface CheckoutMethodProps {
  onChange: (method: "stripe" | "paypay" | "pingpong") => void;
}

export default function CheckoutMethod({ onChange }: CheckoutMethodProps) {
  const [method, setMethod] = useState<"stripe" | "paypay" | "pingpong">("paypay");

  const handleMethodChange = (newMethod: "stripe" | "paypay" | "pingpong") => {
    setMethod(newMethod);
    onChange(newMethod);
  };

  return (
    <div className="space-y-3">
      <div className="text-sm font-medium text-neutral-700">お支払い方法</div>
      
      <label className="flex items-center gap-3 cursor-pointer p-3 border rounded-lg hover:bg-gray-50 transition-colors">
        <input 
          type="radio" 
          name="payment-method" 
          checked={method === "stripe"} 
          onChange={() => handleMethodChange("stripe")}
          className="text-sand focus:ring-sand"
        />
        <div>
          <div className="font-medium">クレジットカード（Stripe）</div>
          <div className="text-sm text-gray-500">Visa、Mastercard、JCB対応</div>
        </div>
      </label>
      
      <label className="flex items-center gap-3 cursor-pointer p-3 border rounded-lg hover:bg-gray-50 transition-colors">
        <input 
          type="radio" 
          name="payment-method" 
          checked={method === "paypay"} 
          onChange={() => handleMethodChange("paypay")}
          className="text-sand focus:ring-sand"
        />
        <div>
          <div className="font-medium">PayPay（外部決済）</div>
          <div className="text-sm text-gray-500">PayPayアプリで簡単決済</div>
        </div>
      </label>
      
      <label className="flex items-center gap-3 cursor-pointer p-3 border rounded-lg hover:bg-gray-50 transition-colors">
        <input 
          type="radio" 
          name="payment-method" 
          checked={method === "pingpong"} 
          onChange={() => handleMethodChange("pingpong")}
          className="text-sand focus:ring-sand"
        />
        <div>
          <div className="font-medium">PingPong（外部決済）</div>
          <div className="text-sm text-gray-500">PingPongアプリで簡単決済</div>
        </div>
      </label>
    </div>
  );
}
```

### Cookie同意バナー (`components/CookieConsent.tsx`)
```typescript
"use client";
import { useEffect, useState } from "react";

interface CookieConsent {
  analytics: boolean;
}

export default function CookieConsent() {
  const [open, setOpen] = useState(false);
  const [analytics, setAnalytics] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("cookie-consent");
    if (!saved) {
      setOpen(true);
    } else {
      const consent: CookieConsent = JSON.parse(saved);
      setAnalytics(consent.analytics);
    }
  }, []);

  const acceptAll = () => {
    const consent: CookieConsent = { analytics: true };
    localStorage.setItem("cookie-consent", JSON.stringify(consent));
    setAnalytics(true);
    setOpen(false);
  };

  const essentialsOnly = () => {
    const consent: CookieConsent = { analytics: false };
    localStorage.setItem("cookie-consent", JSON.stringify(consent));
    setOpen(false);
  };

  useEffect(() => {
    const saved = localStorage.getItem("cookie-consent");
    const pref = saved ? JSON.parse(saved) : null;
    
    if (pref?.analytics && process.env.NEXT_PUBLIC_GA_ID) {
      const script = document.createElement("script");
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`;
      document.head.appendChild(script);

      (window as any).dataLayer = (window as any).dataLayer || [];
      function gtag(...args: any[]) {
        (window as any).dataLayer.push(args);
      }
      (window as any).gtag = gtag;
      
      gtag('js', new Date());
      gtag('config', process.env.NEXT_PUBLIC_GA_ID);
    }
  }, [analytics]);

  if (!open) return null;

  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 bg-white border rounded-xl shadow-lg p-4 max-w-lg w-[90%] z-50">
      <div className="text-sm mb-3">
        当サイトでは、体験向上のためクッキーを使用します。解析用クッキーの使用に同意しますか？
      </div>
      <div className="flex gap-2 justify-end">
        <button 
          onClick={essentialsOnly} 
          className="px-3 py-1 border rounded hover:bg-gray-50 transition-colors"
        >
          必須のみ
        </button>
        <button 
          onClick={acceptAll} 
          className="px-3 py-1 bg-black text-white rounded hover:bg-gray-800 transition-colors"
        >
          すべて許可
        </button>
      </div>
    </div>
  );
}
```

### AI推奨コンポーネント (`components/RecommenderPlaceholder.tsx`)
```typescript
"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";

interface Product {
  id: string;
  name_ja: string;
  description_ja: string;
  price: number;
  images: string[];
  color: string;
  capacity_ml: number;
  use_case: string;
  category: string;
  origin: string;
  tags: string[];
  material: string;
}

interface RecommenderPlaceholderProps {
  base: Product;
}

export default function RecommenderPlaceholder({ base }: RecommenderPlaceholderProps) {
  // ヒューリスティックロジックで類似商品を計算
  const calculateSimilarity = (product: Product) => {
    let score = 0;
    
    // 同じカテゴリ
    if (product.category === base.category) score += 3;
    
    // 同じ色
    if (product.color === base.color) score += 2;
    
    // 同じ産地
    if (product.origin === base.origin) score += 1;
    
    // 容量が近い（±50ml以内）
    if (Math.abs(product.capacity_ml - base.capacity_ml) <= 50) score += 2;
    
    // 同じタグ
    const commonTags = product.tags.filter(tag => base.tags.includes(tag));
    score += commonTags.length;
    
    return score;
  };

  // モック商品データ（実際の実装ではAPIから取得）
  const mockProducts: Product[] = [
    {
      id: "mv002",
      name_ja: "大阪リップルマグ",
      description_ja: "握りやすいリップルテクスチャー。食洗機対応。",
      price: 2400,
      images: ["/images/osaka-ripple-1.jpg"],
      color: "チャコール",
      capacity_ml: 330,
      use_case: "日常",
      category: "マグ",
      origin: "日本",
      tags: ["テクスチャ", "デイリー"],
      material: "ceramic"
    },
    {
      id: "mv003",
      name_ja: "東京ミニマルカップ",
      description_ja: "シンプルで美しいミニマルデザイン。",
      price: 2200,
      images: ["/images/tokyo-minimal-1.jpg"],
      color: "ホワイト",
      capacity_ml: 280,
      use_case: "ラテ",
      category: "ラテカップ",
      origin: "日本",
      tags: ["ミニマル", "シンプル"],
      material: "ceramic"
    },
    {
      id: "mv004",
      name_ja: "名古屋テクスチャマグ",
      description_ja: "独特なテクスチャが特徴的なマグカップ。",
      price: 2600,
      images: ["/images/nagoya-texture-1.jpg"],
      color: "アイボリー",
      capacity_ml: 350,
      use_case: "日常",
      category: "マグ",
      origin: "日本",
      tags: ["テクスチャ", "ユニーク"],
      material: "ceramic"
    }
  ];

  const similarProducts = mockProducts
    .filter(p => p.id !== base.id)
    .map(p => ({ product: p, score: calculateSimilarity(p) }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map(x => x.product);

  if (similarProducts.length === 0) return null;

  return (
    <div className="mt-12">
      <div className="flex items-center gap-2 mb-6">
        <div className="w-2 h-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"></div>
        <h3 className="text-lg font-semibold">AI推奨</h3>
        <span className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded-full">
          Beta
        </span>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {similarProducts.map((product, index) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="group"
          >
            <Link href={`/ja/product/${product.id}`}>
              <div className="bg-white rounded-lg border overflow-hidden hover:shadow-md transition-shadow">
                <div className="relative aspect-square">
                  <Image
                    src={product.images[0]}
                    alt={product.name_ja}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-3">
                  <h4 className="font-medium text-sm text-dark mb-1 line-clamp-2">
                    {product.name_ja}
                  </h4>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-dark">
                      ¥{product.price.toLocaleString()}
                    </span>
                    <span className="text-xs text-gray-500">
                      {product.capacity_ml}ml
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
```

---

## 📚 ライブラリ

### ユーティリティ (`lib/utils.ts`)
```typescript
import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(price: number, currency: string = "JPY"): string {
  return new Intl.NumberFormat("ja-JP", {
    style: "currency",
    currency: currency,
  }).format(price);
}

export function formatDate(date: Date | string): string {
  const d = typeof date === "string" ? new Date(date) : date;
  return new Intl.DateTimeFormat("ja-JP", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(d);
}

export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength) + "...";
}

export function generateSlug(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
```

### Stripe設定 (`lib/stripe.ts`)
```typescript
import Stripe from "stripe";

if (!process.env.STRIPE_SECRET_KEY) {
  throw new Error("STRIPE_SECRET_KEY is not set");
}

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: "2024-06-20",
  typescript: true,
});

export const formatAmountForStripe = (amount: number): number => {
  return Math.round(amount);
};

export const formatAmountFromStripe = (amount: number): number => {
  return amount / 100;
};
```

### Google Sheets連携 (`lib/sheets.ts`)
```typescript
export async function fetchProducts({ preview = false }: { preview?: boolean } = {}) {
  const url = process.env.GOOGLE_SHEETS_JSON_URL;
  if (!url) {
    throw new Error("GOOGLE_SHEETS_JSON_URL is not set");
  }

  const res = await fetch(url, { 
    cache: preview ? "no-store" : "default" 
  });
  
  if (!res.ok) {
    throw new Error(`Failed to fetch products: ${res.status}`);
  }
  
  const rows = await res.json();

  return rows.map((r: any) => ({
    id: String(r.id),
    name_ja: r.name_ja,
    description_ja: r.description_ja,
    price: Number(r.price),
    images: String(r.images || "")
      .split(",")
      .map((s: string) => s.trim())
      .filter(Boolean),
    color: r.color || "ホワイト",
    capacity_ml: Number(r.capacity_ml || 0),
    use_case: r.use_case || "",
    category: r.category || "",
    origin: r.origin || "日本",
    tags: (r.tags || "")
      .split(",")
      .map((s: string) => s.trim())
      .filter(Boolean),
    material: "ceramic"
  }));
}
```

### 商品分類 (`lib/classify.ts`)
```typescript
export function classify(capacity_ml: number, use_case?: string): { category: string } {
  // エスプレッソカップ: 60-100ml
  if (capacity_ml >= 60 && capacity_ml <= 100) {
    return { category: "エスプレッソカップ" };
  }
  
  // カプチーノカップ: 150-180ml
  if (capacity_ml >= 150 && capacity_ml <= 180) {
    return { category: "カプチーノカップ" };
  }
  
  // ラテカップ/ドリップカップ: 200-300ml
  if (capacity_ml >= 200 && capacity_ml <= 300) {
    if (use_case === "ハンドドリップ/香り重視") {
      return { category: "ドリップカップ" };
    }
    return { category: "ラテカップ" };
  }
  
  // マグ: 300-450ml
  if (capacity_ml >= 300 && capacity_ml <= 450) {
    return { category: "マグ" };
  }
  
  // タンブラー: 300-500ml
  if (capacity_ml >= 300 && capacity_ml <= 500) {
    return { category: "タンブラー" };
  }
  
  // その他
  return { category: "その他" };
}

export function getCapacityRange(category: string): { min: number; max: number } {
  const ranges: Record<string, { min: number; max: number }> = {
    "エスプレッソカップ": { min: 60, max: 100 },
    "カプチーノカップ": { min: 150, max: 180 },
    "ラテカップ": { min: 200, max: 300 },
    "ドリップカップ": { min: 200, max: 300 },
    "マグ": { min: 300, max: 450 },
    "タンブラー": { min: 300, max: 500 },
  };
  
  return ranges[category] || { min: 0, max: 1000 };
}
```

### SEO設定 (`lib/seo.ts`)
```typescript
import { Metadata } from "next";

interface SEOConfig {
  title: string;
  description: string;
  ogImage: string;
}

const seoConfig: Record<string, SEOConfig> = {
  "/": {
    title: "MugVerse - 日本の職人によるセラミックコーヒーカップ",
    description: "京都の伝統技術と現代デザインが融合した、特別な一杯のための器。日本の職人による手作りのセラミックコーヒーカップ。",
    ogImage: "/images/og-home.jpg"
  },
  "/shop": {
    title: "ショップ - MugVerse",
    description: "日本の職人による手作りのセラミックコーヒーカップをご覧ください。",
    ogImage: "/images/og-shop.jpg"
  },
  "/about": {
    title: "企業情報 - MugVerse",
    description: "MugVerseのストーリーと日本の職人技術について。",
    ogImage: "/images/og-about.jpg"
  },
  "/contact": {
    title: "お問い合わせ - MugVerse",
    description: "MugVerseへのお問い合わせはこちらから。",
    ogImage: "/images/og-contact.jpg"
  },
  "productTemplate": {
    title: "{name} - MugVerse",
    description: "{description}",
    ogImage: "{image}"
  }
};

export function getSeo(route: string, extras?: Record<string, string>): Metadata {
  if (route.startsWith("/product/")) {
    const template = seoConfig.productTemplate;
    return {
      title: template.title.replace("{name}", extras?.name || "商品"),
      description: template.description.replace("{description}", extras?.description || ""),
      openGraph: {
        title: template.title.replace("{name}", extras?.name || "商品"),
        description: template.description.replace("{description}", extras?.description || ""),
        images: [template.ogImage.replace("{image}", extras?.image || "")],
      },
    };
  }
  
  const config = seoConfig[route] || seoConfig["/"];
  
  return {
    title: config.title,
    description: config.description,
    openGraph: {
      title: config.title,
      description: config.description,
      images: [config.ogImage],
    },
  };
}
```

---

## ⚙️ 設定ファイル

### Next.js設定 (`next.config.mjs`)
```javascript
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./i18n.ts');

/** @type {import('next').NextConfig} */
const nextConfig = {
  pageExtensions: ['js', 'jsx', 'md', 'mdx', 'ts', 'tsx'],
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
    formats: ['image/webp', 'image/avif'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
  experimental: {
    optimizePackageImports: ['lucide-react'],
  },
};

export default withNextIntl(nextConfig);
```

### Tailwind設定 (`tailwind.config.ts`)
```typescript
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#F9F8F4",
        cream: "#E6E0D4",
        sand: "#C8A47E",
        dark: "#2C2C2C",
      },
      fontFamily: {
        playfair: ["var(--font-playfair)"],
        inter: ["var(--font-inter)"],
      },
      animation: {
        "fade-in": "fadeIn 0.5s ease-in-out",
        "slide-up": "slideUp 0.5s ease-out",
        "scale-in": "scaleIn 0.3s ease-out",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        scaleIn: {
          "0%": { opacity: "0", transform: "scale(0.9)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
```

### TypeScript設定 (`tsconfig.json`)
```json
{
  "compilerOptions": {
    "target": "es5",
    "lib": ["dom", "dom.iterable", "es6"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [
      {
        "name": "next"
      }
    ],
    "baseUrl": ".",
    "paths": {
      "@/*": ["./*"]
    }
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}
```

### 国際化設定 (`i18n.ts`)
```typescript
import { getRequestConfig } from 'next-intl/server';

export default getRequestConfig(async ({ locale }) => {
  // Japan-only configuration
  const validLocale = 'ja';
  
  return {
    locale: validLocale,
    messages: (await import(`./messages/${validLocale}.json`)).default
  };
});
```

### ミドルウェア (`middleware.ts`)
```typescript
import createMiddleware from 'next-intl/middleware';

export default createMiddleware({
  // Japan-only locale
  locales: ['ja'],
  defaultLocale: 'ja',
  localePrefix: 'always'
});

export const config = {
  // Match only Japanese pathnames
  matcher: ['/', '/(ja)/:path*']
};
```

---

## 🗄️ データベース

### Supabase テーブル構造
```sql
-- 注文テーブル
CREATE TABLE IF NOT EXISTS orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  amount INTEGER NOT NULL,
  currency TEXT NOT NULL DEFAULT 'JPY',
  country TEXT DEFAULT 'JP',
  products JSONB NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending',
  payment_method TEXT NOT NULL,
  customer_email TEXT,
  customer_name TEXT,
  shipping_address JSONB,
  notes TEXT
);

-- インデックス
CREATE INDEX IF NOT EXISTS idx_orders_created_at ON orders(created_at);
CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);
CREATE INDEX IF NOT EXISTS idx_orders_payment_method ON orders(payment_method);

-- RLS (Row Level Security) 設定
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

-- 管理者のみアクセス可能
CREATE POLICY "Admin can view all orders" ON orders
  FOR ALL USING (auth.role() = 'service_role');

-- 顧客は自分の注文のみ閲覧可能
CREATE POLICY "Users can view own orders" ON orders
  FOR SELECT USING (auth.uid()::text = customer_email);
```

### 商品データ構造 (Google Sheets)
```csv
id,name_ja,description_ja,price,images,color,capacity_ml,use_case,category,origin,tags,featured
mv001,京都の釉薬マグ,京都の茶屋に着想を得た手作業の釉薬セラミックマグ。,2800,"/images/kyoto-glaze-1.jpg,/images/kyoto-glaze-2.jpg",アイボリー,320,ラテ,ラテカップ,日本,"手作業,ワビサビ",true
mv002,大阪リップルマグ,握りやすいリップルテクスチャー。食洗機対応。,2400,"/images/osaka-ripple-1.jpg",チャコール,330,日常,マグ,日本,"テクスチャ,デイリー",true
mv003,東京ミニマルカップ,シンプルで美しいミニマルデザイン。,2200,"/images/tokyo-minimal-1.jpg",ホワイト,280,ラテ,ラテカップ,日本,"ミニマル,シンプル",false
mv004,名古屋テクスチャマグ,独特なテクスチャが特徴的なマグカップ。,2600,"/images/nagoya-texture-1.jpg",アイボリー,350,日常,マグ,日本,"テクスチャ,ユニーク",false
mv005,福岡グラデーションマグ,美しいグラデーションが特徴的なマグ。,3000,"/images/fukuoka-gradient-1.jpg",ネイビー,380,日常,マグ,日本,"グラデーション,アート",true
```

---

## 🔧 環境変数

### `.env.local.example`
```env
# Site Configuration
NEXT_PUBLIC_SITE_URL=http://localhost:3000

# Google Sheets Integration
GOOGLE_SHEETS_JSON_URL=https://sheet.best/api/your-sheet-id

# Google Analytics
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX

# Supabase Configuration
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_KEY=your-service-key

# Admin Authentication
ADMIN_PASS=your-admin-password

# Stripe Configuration
STRIPE_SECRET_KEY=sk_test_xxxxxxxxxxxxx
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_xxxxxxxxxxxxx
STRIPE_WEBHOOK_SECRET=whsec_xxxxxxxxxxxxx

# External Payment Gateways (Placeholder URLs)
PAYPAY_CHECKOUT_URL=https://paypay.ne.jp/checkout
PINGPONG_PAYLINK_URL=https://pingpong.ne.jp/paylink
```

### 本番環境変数
```env
# Production Environment Variables
NEXT_PUBLIC_SITE_URL=https://mugverse.vercel.app
GOOGLE_SHEETS_JSON_URL=https://sheet.best/api/production-sheet-id
NEXT_PUBLIC_GA_ID=G-PRODUCTION-ID
SUPABASE_URL=https://production-project.supabase.co
SUPABASE_ANON_KEY=production-anon-key
SUPABASE_SERVICE_KEY=production-service-key
ADMIN_PASS=secure-production-password
STRIPE_SECRET_KEY=sk_live_xxxxxxxxxxxxx
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_xxxxxxxxxxxxx
STRIPE_WEBHOOK_SECRET=whsec_production_xxxxxxxxxxxxx
PAYPAY_CHECKOUT_URL=https://paypay.ne.jp/checkout
PINGPONG_PAYLINK_URL=https://pingpong.ne.jp/paylink
```

---

## 📝 翻訳ファイル

### 日本語翻訳 (`messages/ja.json`)
```json
{
  "nav": {
    "home": "ホーム",
    "shop": "ショップ",
    "about": "企業情報",
    "blog": "ブログ",
    "contact": "お問い合わせ"
  },
  "hero": {
    "title": "Brew your moment.",
    "subtitle": "日本の職人による手作りのセラミックコーヒーカップ",
    "shopNow": "今すぐ購入",
    "exploreCollection": "コレクションを見る"
  },
  "footer": {
    "tagline": "Brew your moment.",
    "description": "日本の職人による手作りのセラミックコーヒーカップ",
    "quickLinks": "クイックリンク",
    "shopAll": "すべての商品",
    "ourStory": "私たちのストーリー",
    "contact": "お問い合わせ",
    "legal": "法務",
    "privacyPolicy": "個人情報保護方針",
    "terms": "利用規約",
    "refunds": "返品・返金ポリシー",
    "cookies": "クッキーポリシー",
    "stayConnected": "つながりを保つ",
    "newsletter": "ニュースレターに登録",
    "allRightsReserved": "All rights reserved."
  },
  "product": {
    "addToCart": "カートに追加",
    "checkoutNow": "今すぐ購入",
    "quantity": "数量",
    "description": "商品説明",
    "specifications": "仕様",
    "capacity": "容量",
    "material": "材質",
    "origin": "産地",
    "useCase": "用途",
    "color": "カラー",
    "category": "カテゴリ"
  },
  "shop": {
    "title": "ショップ",
    "subtitle": "日本の職人による手作りのセラミックコーヒーカップ",
    "filters": "フィルター",
    "sortBy": "並び順",
    "capacity": "容量",
    "useCase": "用途",
    "color": "カラー",
    "priceRange": "価格帯",
    "clearFilters": "フィルターをクリア",
    "noProducts": "商品が見つかりませんでした",
    "loading": "読み込み中..."
  },
  "legal": {
    "privacyPolicy": {
      "title": "個人情報保護方針",
      "lastUpdated": "最終更新日",
      "sections": {
        "dataCollection": "収集する情報",
        "dataUsage": "利用目的",
        "dataSharing": "共有先",
        "dataSecurity": "安全管理措置",
        "userRights": "お客様の権利",
        "contactInfo": "連絡窓口"
      }
    },
    "terms": {
      "title": "利用規約",
      "lastUpdated": "最終更新日"
    },
    "refunds": {
      "title": "返品・返金ポリシー",
      "lastUpdated": "最終更新日"
    },
    "cookies": {
      "title": "クッキーポリシー",
      "lastUpdated": "最終更新日"
    }
  },
  "admin": {
    "login": "管理ログイン",
    "password": "パスワード",
    "dashboard": "ダッシュボード",
    "revenue7Days": "売上（7日）",
    "orders7Days": "注文数（7日）",
    "aov": "AOV",
    "revenueTrend": "売上推移（30日）",
    "topProducts": "人気商品 Top 5",
    "recentOrders": "最新20件の注文",
    "logout": "ログアウト"
  },
  "cookieConsent": {
    "title": "クッキー使用について",
    "message": "当サイトでは、体験向上のためクッキーを使用します。解析用クッキーの使用に同意しますか？",
    "essentialsOnly": "必須のみ",
    "acceptAll": "すべて許可"
  },
  "checkout": {
    "paymentMethod": "お支払い方法",
    "creditCard": "クレジットカード（Stripe）",
    "paypay": "PayPay（外部決済）",
    "pingpong": "PingPong（外部決済）",
    "processing": "処理中...",
    "success": "決済が完了しました",
    "error": "決済に失敗しました"
  }
}
```

---

**最終更新**: 2024年12月  
**バージョン**: 1.0.0  
**ステータス**: 本番環境対応済み

