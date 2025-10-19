# MugVerse プロジェクト - 技術仕様書

## 🏗️ アーキテクチャ概要

### システム構成図
```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Frontend      │    │   Backend       │    │   External      │
│   (Next.js)     │◄──►│   (API Routes)  │◄──►│   Services      │
│                 │    │                 │    │                 │
│ • React 18      │    │ • Supabase      │    │ • Google Sheets │
│ • TypeScript    │    │ • Stripe        │    │ • PayPay        │
│ • Tailwind CSS  │    │ • Webhooks      │    │ • PingPong      │
│ • Framer Motion │    │ • Middleware    │    │ • Google Analytics│
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

---

## 📁 詳細ファイル構造

### アプリケーション層 (`app/`)
```
app/
├── [locale]/                          # 国際化ルーティング
│   ├── layout.tsx                     # ルートレイアウト
│   │   ├── Metadata設定
│   │   ├── NextIntlClientProvider
│   │   ├── Header/Footer統合
│   │   └── CookieConsent統合
│   │
│   ├── page.tsx                       # ホームページ
│   │   ├── Hero Section
│   │   ├── Collections Section
│   │   ├── Testimonials
│   │   └── Instagram Feed
│   │
│   ├── shop/
│   │   └── page.tsx                  # ショップページ
│   │       ├── 商品フィルター
│   │       ├── 商品グリッド
│   │       └── ソート機能
│   │
│   ├── product/
│   │   └── [id]/
│   │       └── page.tsx              # 商品詳細ページ
│   │           ├── 画像ギャラリー
│   │           ├── 商品情報
│   │           ├── 決済方法選択
│   │           └── AI推奨
│   │
│   ├── about/
│   │   └── page.tsx                  # 企業情報ページ
│   │
│   ├── blog/
│   │   ├── page.tsx                  # ブログ一覧
│   │   └── [slug]/
│   │       └── page.tsx              # ブログ記事詳細
│   │
│   ├── contact/
│   │   └── page.tsx                  # お問い合わせページ
│   │
│   └── legal/                        # 法務ページ群
│       ├── privacy-policy/
│       │   └── page.tsx             # 個人情報保護方針
│       ├── terms/
│       │   └── page.tsx             # 利用規約
│       ├── refunds/
│       │   └── page.tsx             # 返品・返金ポリシー
│       └── cookies/
│           └── page.tsx             # クッキーポリシー
│
├── admin/
│   └── page.tsx                      # 管理ダッシュボード
│       ├── 認証システム
│       ├── KPI表示
│       ├── グラフ・チャート
│       └── 注文管理テーブル
│
└── api/                              # API ルート群
    ├── products/
    │   └── route.ts                  # 商品データ取得API
    │       ├── Google Sheets連携
    │       ├── キャッシュ制御
    │       └── プレビューモード
    │
    ├── order/
    │   └── create/
    │       └── route.ts             # 注文作成API
    │           ├── Supabase連携
    │           ├── UUID生成
    │           └── エラーハンドリング
    │
    ├── checkout/
    │   └── route.ts                 # Stripe決済API
    │       ├── Stripe Session作成
    │       ├── 成功/キャンセルURL
    │       └── エラーハンドリング
    │
    ├── paypay/
    │   ├── redirect/
    │   │   └── route.ts            # PayPay決済リダイレクト
    │   └── webhook/
    │       └── route.ts            # PayPay Webhook
    │
    ├── pingpong/
    │   ├── redirect/
    │   │   └── route.ts            # PingPong決済リダイレクト
    │   └── webhook/
    │       └── route.ts            # PingPong Webhook
    │
    └── stripe-webhook/
        └── route.ts                # Stripe Webhook
```

### コンポーネント層 (`components/`)
```
components/
├── Header.tsx                        # ヘッダーコンポーネント
│   ├── ナビゲーションメニュー
│   ├── 言語表示（日本語固定）
│   ├── ショッピングカート
│   └── モバイルメニュー
│
├── Footer.tsx                        # フッターコンポーネント
│   ├── ブランド情報
│   ├── クイックリンク
│   ├── 法務リンク
│   └── ソーシャルメディア
│
├── Button.tsx                        # ボタンコンポーネント
│   ├── サイズバリエーション
│   ├── バリアント（primary/secondary）
│   └── アニメーション効果
│
├── ProductCard.tsx                   # 商品カードコンポーネント
│   ├── 商品画像
│   ├── 商品名・価格
│   ├── ホバー効果
│   └── クイックビュー
│
├── CheckoutMethod.tsx                # 決済方法選択コンポーネント
│   ├── ラジオボタン群
│   ├── Stripe/PayPay/PingPong選択
│   └── 状態管理
│
├── CookieConsent.tsx                 # Cookie同意バナー
│   ├── 同意状態管理
│   ├── localStorage連携
│   ├── Google Analytics動的読み込み
│   └── アニメーション
│
└── RecommenderPlaceholder.tsx        # AI推奨コンポーネント
    ├── ヒューリスティックロジック
    ├── 類似商品計算
    └── 推奨表示
```

### ライブラリ層 (`lib/`)
```
lib/
├── utils.ts                          # ユーティリティ関数
│   ├── formatPrice()
│   ├── cn() (クラス名結合)
│   └── その他のヘルパー関数
│
├── stripe.ts                          # Stripe設定
│   ├── Stripeインスタンス作成
│   ├── API設定
│   └── エラーハンドリング
│
├── sheets.ts                          # Google Sheets連携
│   ├── fetchProducts()
│   ├── データ変換
│   └── エラーハンドリング
│
├── classify.ts                        # 商品分類ロジック
│   ├── classify()関数
│   ├── 容量ベース分類
│   └── 用途ベース分類
│
└── seo.ts                             # SEO設定
    ├── getSeo()関数
    ├── メタデータ生成
    └── OpenGraph設定
```

---

## 🔧 設定ファイル詳細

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
      },
    },
  },
  plugins: [],
};

export default config;
```

### パッケージ依存関係 (`package.json`)
```json
{
  "name": "mugverse",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint",
    "type-check": "tsc --noEmit"
  },
  "dependencies": {
    "next": "14.2.3",
    "react": "^18",
    "react-dom": "^18",
    "next-intl": "^3.0.0",
    "framer-motion": "^10.16.0",
    "lucide-react": "^0.263.0",
    "stripe": "^12.0.0",
    "@stripe/stripe-js": "^2.0.0",
    "@supabase/supabase-js": "^2.38.0",
    "@next/mdx": "^14.2.3",
    "@mdx-js/react": "^3.0.0"
  },
  "devDependencies": {
    "typescript": "^5",
    "@types/node": "^20",
    "@types/react": "^18",
    "@types/react-dom": "^18",
    "tailwindcss": "^3.3.0",
    "autoprefixer": "^10.0.1",
    "postcss": "^8",
    "eslint": "^8",
    "eslint-config-next": "14.2.3"
  }
}
```

---

## 🌐 国際化システム詳細

### ミドルウェア (`middleware.ts`)
```typescript
import createMiddleware from 'next-intl/middleware';

export default createMiddleware({
  // Japan-only locale configuration
  locales: ['ja'],
  defaultLocale: 'ja',
  localePrefix: 'always'  // Always show /ja prefix
});

export const config = {
  // Match only Japanese pathnames
  matcher: ['/', '/(ja)/:path*']
};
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

### 翻訳ファイル構造 (`messages/ja.json`)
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
    "useCase": "用途"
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
    "recentOrders": "最新20件の注文"
  },
  "cookieConsent": {
    "title": "クッキー使用について",
    "message": "当サイトでは、体験向上のためクッキーを使用します。解析用クッキーの使用に同意しますか？",
    "essentialsOnly": "必須のみ",
    "acceptAll": "すべて許可"
  }
}
```

---

## 🛍️ 商品管理システム詳細

### Google Sheets データ構造
```csv
id,name_ja,description_ja,price,images,color,capacity_ml,use_case,category,origin,tags
mv001,京都の釉薬マグ,京都の茶屋に着想を得た手作業の釉薬セラミックマグ。,2800,/images/kyoto-glaze-1.jpg,/images/kyoto-glaze-2.jpg,アイボリー,320,ラテ,ラテカップ,日本,"手作業,ワビサビ"
mv002,大阪リップルマグ,握りやすいリップルテクスチャー。食洗機対応。,2400,/images/osaka-ripple-1.jpg,,チャコール,330,日常,マグ,日本,"テクスチャ,デイリー"
```

### 商品分類ロジック (`lib/classify.ts`)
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
```

### 商品API詳細 (`app/api/products/route.ts`)
```typescript
import { NextResponse } from "next/server";

export const revalidate = 60; // 60秒キャッシュ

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

  // プレビューモードではキャッシュを無効化
  const res = await fetch(url, { 
    cache: preview ? "no-store" : "default" 
  });
  const rows = await res.json();

  // データ変換・正規化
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

---

## 💳 決済システム詳細

### 決済フロー図
```
ユーザー → 商品選択 → 決済方法選択 → 注文作成 → 決済処理 → 完了
    ↓           ↓           ↓           ↓           ↓
  カート     CheckoutMethod   order/create  決済API    Webhook
```

### 決済方法選択コンポーネント (`components/CheckoutMethod.tsx`)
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
    <div className="space-y-2">
      <div className="text-sm text-neutral-700">お支払い方法</div>
      
      <label className="flex items-center gap-2 cursor-pointer">
        <input 
          type="radio" 
          name="payment-method" 
          checked={method === "stripe"} 
          onChange={() => handleMethodChange("stripe")}
          className="text-sand focus:ring-sand"
        />
        <span>クレジットカード（Stripe）</span>
      </label>
      
      <label className="flex items-center gap-2 cursor-pointer">
        <input 
          type="radio" 
          name="payment-method" 
          checked={method === "paypay"} 
          onChange={() => handleMethodChange("paypay")}
          className="text-sand focus:ring-sand"
        />
        <span>PayPay（外部決済）</span>
      </label>
      
      <label className="flex items-center gap-2 cursor-pointer">
        <input 
          type="radio" 
          name="payment-method" 
          checked={method === "pingpong"} 
          onChange={() => handleMethodChange("pingpong")}
          className="text-sand focus:ring-sand"
        />
        <span>PingPong（外部決済）</span>
      </label>
    </div>
  );
}
```

### 注文作成API (`app/api/order/create/route.ts`)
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

    // バリデーション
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

    // 注文ID生成
    const orderId = randomUUID();

    // Supabaseに注文を保存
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

### Stripe決済API (`app/api/checkout/route.ts`)
```typescript
import { NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";

export async function POST(req: Request) {
  try {
    const { items, orderId } = await req.json();

    // Stripe Checkout Session作成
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

### Webhook処理 (`app/api/stripe-webhook/route.ts`)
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

    // 決済完了イベントを処理
    if (event.type === "checkout.session.completed") {
      const session = event.data.object as Stripe.Checkout.Session;
      const orderId = session.metadata?.orderId;

      if (orderId) {
        // Supabaseで注文ステータスを更新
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

## 🍪 Cookie同意システム詳細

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

  // 初期化時に保存された同意状態を確認
  useEffect(() => {
    const saved = localStorage.getItem("cookie-consent");
    if (!saved) {
      setOpen(true);
    } else {
      const consent: CookieConsent = JSON.parse(saved);
      setAnalytics(consent.analytics);
    }
  }, []);

  // すべて許可
  const acceptAll = () => {
    const consent: CookieConsent = { analytics: true };
    localStorage.setItem("cookie-consent", JSON.stringify(consent));
    setAnalytics(true);
    setOpen(false);
  };

  // 必須のみ
  const essentialsOnly = () => {
    const consent: CookieConsent = { analytics: false };
    localStorage.setItem("cookie-consent", JSON.stringify(consent));
    setOpen(false);
  };

  // Google Analytics動的読み込み
  useEffect(() => {
    const saved = localStorage.getItem("cookie-consent");
    const pref = saved ? JSON.parse(saved) : null;
    
    if (pref?.analytics && process.env.NEXT_PUBLIC_GA_ID) {
      // Google Analytics スクリプトを動的に追加
      const script = document.createElement("script");
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`;
      document.head.appendChild(script);

      // gtag関数を設定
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

---

## ⚖️ 法務ページ詳細

### 個人情報保護方針 (`app/[locale]/legal/privacy-policy/page.tsx`)
```typescript
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "個人情報保護方針 | MugVerse",
  description: "MugVerseの個人情報保護方針について",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <h1 className="text-4xl font-playfair font-bold mb-8">個人情報保護方針</h1>
      
      <div className="prose prose-lg max-w-none">
        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">1. 収集する情報</h2>
          <p className="mb-4">
            当社は、以下の個人情報を収集する場合があります：
          </p>
          <ul className="list-disc pl-6 mb-4">
            <li>氏名、メールアドレス、電話番号</li>
            <li>配送先住所</li>
            <li>注文情報</li>
            <li>決済情報（第三者決済サービス経由）</li>
            <li>ウェブサイト利用履歴</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">2. 利用目的</h2>
          <p className="mb-4">
            収集した個人情報は、以下の目的で利用します：
          </p>
          <ul className="list-disc pl-6 mb-4">
            <li>商品の配送・決済処理</li>
            <li>お客様サポート</li>
            <li>サービス改善</li>
            <li>法令遵守</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">3. 共有先</h2>
          <p className="mb-4">
            個人情報は以下の第三者と共有する場合があります：
          </p>
          <ul className="list-disc pl-6 mb-4">
            <li>決済処理: Stripe、PayPay、PingPong</li>
            <li>配送業者</li>
            <li>ホスティングサービス: Vercel</li>
            <li>解析サービス: Google Analytics</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">4. お客様の権利</h2>
          <p className="mb-4">
            お客様は以下の権利を有します：
          </p>
          <ul className="list-disc pl-6 mb-4">
            <li>個人情報の開示請求</li>
            <li>個人情報の訂正・削除</li>
            <li>利用停止・消去</li>
            <li>苦情申立て</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">5. 連絡窓口</h2>
          <p className="mb-4">
            個人情報に関するお問い合わせは以下までご連絡ください：
          </p>
          <div className="bg-gray-50 p-4 rounded-lg">
            <p><strong>MugVerse 個人情報保護管理者</strong></p>
            <p>メール: privacy@mugverse.jp</p>
            <p>電話: 03-1234-5678</p>
          </div>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">6. 最終更新日</h2>
          <p>2024年12月1日</p>
        </section>
      </div>
    </div>
  );
}
```

---

## 📊 管理ダッシュボード詳細

### 管理画面 (`app/admin/page.tsx`)
```typescript
"use client";
import { useEffect, useState } from "react";

interface Order {
  id: string;
  amount: number;
  status: string;
  created_at: string;
  products: any[];
}

interface Metrics {
  revenue7Days: number;
  orders7Days: number;
  aov: number;
  revenueTrend: { date: string; revenue: number }[];
  topProducts: { name: string; sales: number }[];
  recentOrders: Order[];
}

export default function Admin() {
  const [authed, setAuthed] = useState(false);
  const [password, setPassword] = useState("");
  const [metrics, setMetrics] = useState<Metrics | null>(null);
  const [loading, setLoading] = useState(false);

  // 認証状態確認
  useEffect(() => {
    const saved = sessionStorage.getItem("admin-ok");
    if (saved === "1") {
      setAuthed(true);
      fetchMetrics();
    }
  }, []);

  // メトリクス取得
  const fetchMetrics = async () => {
    setLoading(true);
    try {
      // TODO: Supabaseから実際のデータを取得
      const mockMetrics: Metrics = {
        revenue7Days: 1250000,
        orders7Days: 45,
        aov: 27778,
        revenueTrend: [
          { date: "2024-11-25", revenue: 180000 },
          { date: "2024-11-26", revenue: 220000 },
          { date: "2024-11-27", revenue: 195000 },
          { date: "2024-11-28", revenue: 250000 },
          { date: "2024-11-29", revenue: 210000 },
          { date: "2024-11-30", revenue: 195000 },
        ],
        topProducts: [
          { name: "京都の釉薬マグ", sales: 15 },
          { name: "大阪リップルマグ", sales: 12 },
          { name: "東京ミニマルカップ", sales: 10 },
          { name: "名古屋テクスチャマグ", sales: 8 },
          { name: "福岡グラデーションマグ", sales: 6 },
        ],
        recentOrders: [
          {
            id: "ord-001",
            amount: 2800,
            status: "paid",
            created_at: "2024-12-01T10:30:00Z",
            products: [{ name: "京都の釉薬マグ", quantity: 1 }]
          },
          // その他の注文...
        ]
      };
      setMetrics(mockMetrics);
    } catch (error) {
      console.error("Failed to fetch metrics:", error);
    } finally {
      setLoading(false);
    }
  };

  // ログイン処理
  const handleLogin = () => {
    if (password === process.env.NEXT_PUBLIC_ADMIN_PASS) {
      sessionStorage.setItem("admin-ok", "1");
      setAuthed(true);
      fetchMetrics();
    } else {
      alert("パスワードが違います");
    }
  };

  // ログアウト処理
  const handleLogout = () => {
    sessionStorage.removeItem("admin-ok");
    setAuthed(false);
    setPassword("");
  };

  if (!authed) {
    return (
      <main className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
          <h1 className="text-2xl font-bold mb-6 text-center">管理ログイン</h1>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                パスワード
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-sand"
                placeholder="パスワードを入力"
                onKeyPress={(e) => e.key === "Enter" && handleLogin()}
              />
            </div>
            <button
              onClick={handleLogin}
              className="w-full bg-black text-white py-2 px-4 rounded-md hover:bg-gray-800 transition-colors"
            >
              ログイン
            </button>
          </div>
        </div>
      </main>
    );
  }

  if (loading) {
    return (
      <main className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-sand mx-auto mb-4"></div>
          <p>データを読み込み中...</p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <h1 className="text-2xl font-bold">ダッシュボード</h1>
            <button
              onClick={handleLogout}
              className="text-gray-500 hover:text-gray-700"
            >
              ログアウト
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* KPI カード */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <h3 className="text-sm font-medium text-gray-500 mb-2">売上（7日）</h3>
            <p className="text-3xl font-bold text-gray-900">
              ¥{metrics?.revenue7Days.toLocaleString()}
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <h3 className="text-sm font-medium text-gray-500 mb-2">注文数（7日）</h3>
            <p className="text-3xl font-bold text-gray-900">
              {metrics?.orders7Days}件
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <h3 className="text-sm font-medium text-gray-500 mb-2">AOV</h3>
            <p className="text-3xl font-bold text-gray-900">
              ¥{metrics?.aov.toLocaleString()}
            </p>
          </div>
        </div>

        {/* 売上推移グラフ */}
        <div className="bg-white p-6 rounded-lg shadow-sm mb-8">
          <h3 className="text-lg font-semibold mb-4">売上推移（30日）</h3>
          <div className="h-64 flex items-end space-x-2">
            {metrics?.revenueTrend.map((item, index) => (
              <div key={index} className="flex-1 flex flex-col items-center">
                <div
                  className="bg-sand w-full rounded-t"
                  style={{
                    height: `${(item.revenue / 250000) * 200}px`,
                  }}
                ></div>
                <span className="text-xs text-gray-500 mt-2">
                  {new Date(item.date).getMonth() + 1}/{new Date(item.date).getDate()}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* 人気商品 */}
        <div className="bg-white p-6 rounded-lg shadow-sm mb-8">
          <h3 className="text-lg font-semibold mb-4">人気商品 Top 5</h3>
          <div className="space-y-3">
            {metrics?.topProducts.map((product, index) => (
              <div key={index} className="flex justify-between items-center">
                <span className="font-medium">{product.name}</span>
                <span className="text-gray-500">{product.sales}件</span>
              </div>
            ))}
          </div>
        </div>

        {/* 最新注文 */}
        <div className="bg-white p-6 rounded-lg shadow-sm">
          <h3 className="text-lg font-semibold mb-4">最新20件の注文</h3>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    注文ID
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    金額
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    ステータス
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    日時
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {metrics?.recentOrders.map((order) => (
                  <tr key={order.id}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {order.id}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      ¥{order.amount.toLocaleString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                        order.status === 'paid' 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {order.status === 'paid' ? '支払い完了' : '支払い待ち'}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {new Date(order.created_at).toLocaleDateString('ja-JP')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </main>
  );
}
```

---

## 🎨 デザインシステム詳細

### カラーパレット
```css
:root {
  /* Primary Colors */
  --color-background: #F9F8F4;  /* 背景色 */
  --color-cream: #E6E0D4;        /* クリーム色（セラミック調） */
  --color-sand: #C8A47E;         /* サンドゴールド（アクセント） */
  --color-dark: #2C2C2C;         /* ダークグレー（テキスト） */
  
  /* Semantic Colors */
  --color-success: #10B981;      /* 成功 */
  --color-warning: #F59E0B;      /* 警告 */
  --color-error: #EF4444;        /* エラー */
  --color-info: #3B82F6;         /* 情報 */
}
```

### タイポグラフィ
```css
/* Font Families */
.font-playfair {
  font-family: 'Playfair Display', serif;  /* ヘッドライン用 */
}

.font-inter {
  font-family: 'Inter', sans-serif;        /* ボディテキスト用 */
}

/* Font Sizes */
.text-xs { font-size: 0.75rem; }      /* 12px */
.text-sm { font-size: 0.875rem; }     /* 14px */
.text-base { font-size: 1rem; }       /* 16px */
.text-lg { font-size: 1.125rem; }     /* 18px */
.text-xl { font-size: 1.25rem; }      /* 20px */
.text-2xl { font-size: 1.5rem; }      /* 24px */
.text-3xl { font-size: 1.875rem; }    /* 30px */
.text-4xl { font-size: 2.25rem; }     /* 36px */
.text-5xl { font-size: 3rem; }        /* 48px */
.text-6xl { font-size: 3.75rem; }     /* 60px */
.text-7xl { font-size: 4.5rem; }      /* 72px */
```

### アニメーション
```css
/* Custom Animations */
@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes slideUp {
  from { 
    opacity: 0; 
    transform: translateY(30px); 
  }
  to { 
    opacity: 1; 
    transform: translateY(0); 
  }
}

@keyframes scaleIn {
  from { 
    opacity: 0; 
    transform: scale(0.9); 
  }
  to { 
    opacity: 1; 
    transform: scale(1); 
  }
}

/* Animation Classes */
.animate-fade-in {
  animation: fadeIn 0.5s ease-in-out;
}

.animate-slide-up {
  animation: slideUp 0.5s ease-out;
}

.animate-scale-in {
  animation: scaleIn 0.3s ease-out;
}
```

---

## 📱 レスポンシブデザイン詳細

### ブレークポイント
```css
/* Mobile First Approach */
/* Default: Mobile (< 768px) */

/* Tablet */
@media (min-width: 768px) {
  .md\:grid-cols-2 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .md\:grid-cols-3 { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .md\:text-4xl { font-size: 2.25rem; }
  .md\:text-5xl { font-size: 3rem; }
}

/* Desktop */
@media (min-width: 1024px) {
  .lg\:grid-cols-3 { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .lg\:grid-cols-4 { grid-template-columns: repeat(4, minmax(0, 1fr)); }
  .lg\:text-6xl { font-size: 3.75rem; }
  .lg\:text-7xl { font-size: 4.5rem; }
}

/* Large Desktop */
@media (min-width: 1280px) {
  .xl\:max-w-7xl { max-width: 80rem; }
  .xl\:grid-cols-5 { grid-template-columns: repeat(5, minmax(0, 1fr)); }
}
```

### モバイル最適化
```css
/* Touch-friendly buttons */
.btn-mobile {
  min-height: 44px;  /* iOS推奨最小タッチサイズ */
  min-width: 44px;
  padding: 12px 16px;
}

/* Mobile navigation */
.mobile-nav {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  z-index: 50;
}

/* Swipe gestures */
.swipe-container {
  touch-action: pan-x;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
}

.swipe-item {
  scroll-snap-align: start;
  flex-shrink: 0;
}
```

---

## 🚀 デプロイメント詳細

### Vercel デプロイ設定
```json
{
  "version": 2,
  "builds": [
    {
      "src": "package.json",
      "use": "@vercel/next"
    }
  ],
  "env": {
    "NEXT_PUBLIC_SITE_URL": "https://mugverse.vercel.app",
    "GOOGLE_SHEETS_JSON_URL": "@google-sheets-json-url",
    "SUPABASE_URL": "@supabase-url",
    "SUPABASE_SERVICE_KEY": "@supabase-service-key",
    "ADMIN_PASS": "@admin-password",
    "STRIPE_SECRET_KEY": "@stripe-secret-key",
    "NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY": "@stripe-publishable-key"
  }
}
```

### 環境変数設定
```bash
# Production Environment Variables
NEXT_PUBLIC_SITE_URL=https://mugverse.vercel.app
GOOGLE_SHEETS_JSON_URL=https://sheet.best/api/your-sheet-id
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_KEY=your-service-key
ADMIN_PASS=your-secure-admin-password
STRIPE_SECRET_KEY=sk_live_xxxxxxxxxxxxx
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_xxxxxxxxxxxxx
STRIPE_WEBHOOK_SECRET=whsec_xxxxxxxxxxxxx
PAYPAY_CHECKOUT_URL=https://paypay.ne.jp/checkout
PINGPONG_PAYLINK_URL=https://pingpong.ne.jp/paylink
```

---

## 🔍 SEO最適化詳細

### メタデータ設定
```typescript
// app/[locale]/layout.tsx
export const metadata: Metadata = {
  title: {
    default: "MugVerse - 日本の職人によるセラミックコーヒーカップ",
    template: "%s | MugVerse"
  },
  description: "京都の伝統技術と現代デザインが融合した、特別な一杯のための器。日本の職人による手作りのセラミックコーヒーカップ。",
  keywords: [
    "コーヒーカップ",
    "セラミック", 
    "日本の職人",
    "京都",
    "手作り",
    "マグカップ",
    "エスプレッソカップ",
    "ラテカップ",
    "ドリップカップ"
  ],
  authors: [{ name: "MugVerse" }],
  creator: "MugVerse",
  publisher: "MugVerse",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  alternates: {
    canonical: '/',
    languages: {
      'ja-JP': '/ja',
    },
  },
  openGraph: {
    type: 'website',
    locale: 'ja_JP',
    url: '/',
    title: 'MugVerse - 日本の職人によるセラミックコーヒーカップ',
    description: '京都の伝統技術と現代デザインが融合した、特別な一杯のための器。',
    siteName: 'MugVerse',
    images: [
      {
        url: '/images/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'MugVerse - 日本の職人によるセラミックコーヒーカップ',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MugVerse - 日本の職人によるセラミックコーヒーカップ',
    description: '京都の伝統技術と現代デザインが融合した、特別な一杯のための器。',
    images: ['/images/twitter-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};
```

### 構造化データ
```typescript
// lib/structured-data.ts
export function generateProductStructuredData(product: any) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": product.name_ja,
    "description": product.description_ja,
    "image": product.images,
    "brand": {
      "@type": "Brand",
      "name": "MugVerse"
    },
    "offers": {
      "@type": "Offer",
      "price": product.price,
      "priceCurrency": "JPY",
      "availability": "https://schema.org/InStock"
    },
    "category": product.category,
    "material": product.material,
    "origin": product.origin
  };
}

export function generateOrganizationStructuredData() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "MugVerse",
    "url": process.env.NEXT_PUBLIC_SITE_URL,
    "logo": `${process.env.NEXT_PUBLIC_SITE_URL}/images/logo.png`,
    "description": "日本の職人による手作りのセラミックコーヒーカップ専門店",
    "address": {
      "@type": "PostalAddress",
      "addressCountry": "JP",
      "addressLocality": "東京"
    },
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+81-3-1234-5678",
      "contactType": "customer service",
      "email": "hello@mugverse.jp"
    }
  };
}
```

---

## 🧪 テスト・デバッグ詳細

### 開発スクリプト
```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint",
    "type-check": "tsc --noEmit",
    "test": "jest",
    "test:watch": "jest --watch",
    "test:coverage": "jest --coverage"
  }
}
```

### 型チェック設定 (`tsconfig.json`)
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

---

## 📈 パフォーマンス最適化詳細

### 画像最適化
```typescript
// next.config.mjs
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'your-cdn-domain.com',
      },
    ],
    formats: ['image/webp', 'image/avif'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
};
```

### コード分割
```typescript
// 動的インポート例
const AdminDashboard = dynamic(() => import('@/components/AdminDashboard'), {
  loading: () => <div>Loading...</div>,
  ssr: false
});

const ProductModal = dynamic(() => import('@/components/ProductModal'), {
  loading: () => <div>Loading...</div>
});
```

### キャッシュ戦略
```typescript
// API ルートでのキャッシュ設定
export const revalidate = 60; // 60秒

// 静的生成
export async function generateStaticParams() {
  const products = await fetchProducts();
  return products.map((product) => ({
    id: product.id,
  }));
}

// ISR (Incremental Static Regeneration)
export const revalidate = 3600; // 1時間
```

---

## 🔒 セキュリティ対策詳細

### 認証・認可
```typescript
// 管理画面認証
const ADMIN_PASSWORD = process.env.ADMIN_PASS;

export function verifyAdminPassword(password: string): boolean {
  return password === ADMIN_PASSWORD;
}

// API ルート保護
export function withAuth(handler: NextApiHandler) {
  return async (req: NextApiRequest, res: NextApiResponse) => {
    const token = req.headers.authorization?.replace('Bearer ', '');
    
    if (!token || !verifyToken(token)) {
      return res.status(401).json({ error: 'Unauthorized' });
    }
    
    return handler(req, res);
  };
}
```

### データ保護
```typescript
// 入力値サニタイゼーション
import DOMPurify from 'isomorphic-dompurify';

export function sanitizeInput(input: string): string {
  return DOMPurify.sanitize(input);
}

// CSRF保護
import { getCsrfToken } from 'next-auth/react';

export async function validateCSRF(req: Request): Promise<boolean> {
  const token = req.headers.get('x-csrf-token');
  const expectedToken = await getCsrfToken();
  return token === expectedToken;
}
```

---

## 📞 サポート・メンテナンス詳細

### ログ監視設定
```typescript
// lib/logger.ts
import { createLogger, format, transports } from 'winston';

const logger = createLogger({
  level: 'info',
  format: format.combine(
    format.timestamp(),
    format.errors({ stack: true }),
    format.json()
  ),
  transports: [
    new transports.File({ filename: 'error.log', level: 'error' }),
    new transports.File({ filename: 'combined.log' }),
  ],
});

if (process.env.NODE_ENV !== 'production') {
  logger.add(new transports.Console({
    format: format.simple()
  }));
}

export default logger;
```

### エラートラッキング
```typescript
// lib/error-tracking.ts
export function trackError(error: Error, context?: any) {
  // Sentry や LogRocket などのエラートラッキングサービスに送信
  console.error('Error tracked:', {
    message: error.message,
    stack: error.stack,
    context,
    timestamp: new Date().toISOString(),
  });
}

// グローバルエラーハンドラー
export function setupErrorHandling() {
  if (typeof window !== 'undefined') {
    window.addEventListener('error', (event) => {
      trackError(event.error, {
        filename: event.filename,
        lineno: event.lineno,
        colno: event.colno,
      });
    });
    
    window.addEventListener('unhandledrejection', (event) => {
      trackError(new Error(event.reason), {
        type: 'unhandledrejection',
      });
    });
  }
}
```

---

## 🎯 今後の拡張予定詳細

### 機能追加ロードマップ
```typescript
// フェーズ1: 基本機能強化
const Phase1 = [
  '商品レビューシステム',
  'お気に入り機能',
  '在庫管理システム',
  '配送追跡機能',
  'メール通知システム'
];

// フェーズ2: 高度な機能
const Phase2 = [
  'AI商品推奨システム',
  'パーソナライゼーション',
  'セグメント化メール配信',
  'A/Bテスト機能',
  '多言語対応（英語・韓国語）'
];

// フェーズ3: エンタープライズ機能
const Phase3 = [
  'B2B機能',
  '卸売価格設定',
  'カスタマーサポートチャット',
  '高度な分析ダッシュボード',
  'API公開'
];
```

### 技術改善計画
```typescript
// パフォーマンス改善
const PerformanceImprovements = [
  'PWA対応',
  'オフライン機能',
  'Service Worker実装',
  '画像最適化強化',
  'CDN導入'
];

// セキュリティ強化
const SecurityEnhancements = [
  '2FA認証',
  'レート制限',
  'DDoS保護',
  'データ暗号化',
  '監査ログ'
];

// 開発体験向上
const DeveloperExperience = [
  'Storybook導入',
  'E2Eテスト',
  'CI/CD改善',
  '型安全性強化',
  'ドキュメント整備'
];
```

---

## 📝 ライセンス・著作権

### ライセンス情報
```
MIT License

Copyright (c) 2024 MugVerse

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

---

**最終更新**: 2024年12月  
**バージョン**: 1.0.0  
**ステータス**: 本番環境対応済み  
**メンテナー**: MugVerse Development Team

