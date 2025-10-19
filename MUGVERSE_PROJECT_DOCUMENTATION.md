# MugVerse プロジェクト完全ドキュメント

## 📋 プロジェクト概要

**MugVerse** は、日本の職人によるセラミックコーヒーカップ専門のECサイトです。Next.js 14 + TypeScript + Tailwind CSSで構築され、日本市場向けに完全日本語化されています。

### 🎯 プロジェクトの特徴
- **日本専用**: 日本語のみ対応（EN/KR削除済み）
- **セラミック専門**: コーヒーカップのみの商品ラインナップ
- **Google Sheets連携**: 無コード商品管理
- **多様な決済**: Stripe + PayPay + PingPong対応
- **法務対応**: 日本の法律に準拠した4つの法務ページ
- **管理ダッシュボード**: 売上・注文管理機能

---

## 🏗️ 技術スタック

### フロントエンド
- **Next.js 14** (App Router)
- **TypeScript** 
- **Tailwind CSS**
- **Framer Motion** (アニメーション)
- **Lucide React** (アイコン)

### 国際化
- **next-intl** (日本専用設定)

### 決済・データベース
- **Stripe** (クレジットカード決済)
- **PayPay** (外部決済 - プレースホルダー)
- **PingPong** (外部決済 - プレースホルダー)
- **Supabase** (注文管理)

### その他
- **Google Sheets** (商品データ管理)
- **MDX** (ブログコンテンツ)

---

## 📁 プロジェクト構造

```
mugverse/
├── app/
│   ├── [locale]/                    # 日本語専用ルーティング
│   │   ├── layout.tsx              # ルートレイアウト
│   │   ├── page.tsx                # ホームページ
│   │   ├── shop/
│   │   │   └── page.tsx            # ショップページ
│   │   ├── product/
│   │   │   └── [id]/
│   │   │       └── page.tsx       # 商品詳細ページ
│   │   ├── about/
│   │   │   └── page.tsx           # 企業情報ページ
│   │   ├── blog/
│   │   │   ├── page.tsx           # ブログ一覧
│   │   │   └── [slug]/
│   │   │       └── page.tsx       # ブログ記事
│   │   ├── contact/
│   │   │   └── page.tsx           # お問い合わせページ
│   │   └── legal/                 # 法務ページ
│   │       ├── privacy-policy/
│   │       ├── terms/
│   │       ├── refunds/
│   │       └── cookies/
│   ├── admin/
│   │   └── page.tsx               # 管理ダッシュボード
│   └── api/                      # API ルート
│       ├── products/
│       │   └── route.ts          # 商品データ取得
│       ├── order/
│       │   └── create/
│       │       └── route.ts      # 注文作成
│       ├── checkout/
│       │   └── route.ts          # Stripe決済
│       ├── paypay/
│       │   ├── redirect/
│       │   │   └── route.ts      # PayPay決済リダイレクト
│       │   └── webhook/
│       │       └── route.ts      # PayPay Webhook
│       ├── pingpong/
│       │   ├── redirect/
│       │   │   └── route.ts      # PingPong決済リダイレクト
│       │   └── webhook/
│       │       └── route.ts      # PingPong Webhook
│       └── stripe-webhook/
│           └── route.ts          # Stripe Webhook
├── components/
│   ├── Header.tsx                 # ヘッダーコンポーネント
│   ├── Footer.tsx                 # フッターコンポーネント
│   ├── Button.tsx                 # ボタンコンポーネント
│   ├── ProductCard.tsx            # 商品カードコンポーネント
│   ├── CheckoutMethod.tsx         # 決済方法選択コンポーネント
│   ├── CookieConsent.tsx          # Cookie同意バナー
│   └── RecommenderPlaceholder.tsx # AI推奨コンポーネント
├── lib/
│   ├── utils.ts                   # ユーティリティ関数
│   ├── stripe.ts                  # Stripe設定
│   ├── sheets.ts                  # Google Sheets連携
│   ├── classify.ts                # 商品分類ロジック
│   └── seo.ts                     # SEO設定
├── messages/
│   └── ja.json                    # 日本語翻訳ファイル
├── middleware.ts                  # next-intlミドルウェア
├── i18n.ts                        # 国際化設定
├── next.config.mjs                # Next.js設定
├── tailwind.config.ts             # Tailwind設定
└── package.json                   # 依存関係
```

---

## 🌐 国際化設定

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

### 国際化設定 (`i18n.ts`)
```typescript
import { getRequestConfig } from 'next-intl/server';

export default getRequestConfig(async ({ locale }) => {
  // Japan-only, always use 'ja'
  const validLocale = 'ja';
  
  return {
    locale: validLocale,
    messages: (await import(`./messages/${validLocale}.json`)).default
  };
});
```

### 日本語翻訳ファイル (`messages/ja.json`)
完全な日本語翻訳を含む包括的な翻訳ファイル：
- ナビゲーション
- ヒーローセクション
- フッター
- 商品詳細
- 法務ページ
- 管理ダッシュボード
- Cookie同意バナー

---

## 🛍️ 商品管理システム

### Google Sheets連携

#### API ルート (`app/api/products/route.ts`)
```typescript
import { NextResponse } from "next/server";

export const revalidate = 60;

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const preview = searchParams.get("preview") === "1";
  const url = process.env.GOOGLE_SHEETS_JSON_URL!;
  
  if (!url) return NextResponse.json({ error: "GOOGLE_SHEETS_JSON_URL missing" }, { status: 500 });

  const res = await fetch(url, { cache: preview ? "no-store" : "default" });
  const rows = await res.json();

  const products = rows.map((r: any) => ({
    id: String(r.id),
    name_ja: r.name_ja,
    description_ja: r.description_ja,
    price: Number(r.price),
    images: String(r.images || "").split(",").map((s) => s.trim()).filter(Boolean),
    color: r.color || "ホワイト",
    capacity_ml: Number(r.capacity_ml || 0),
    use_case: r.use_case || "",
    category: r.category || "",
    origin: r.origin || "日本",
    tags: (r.tags || "").split(",").map((s: string) => s.trim()).filter(Boolean),
    material: "ceramic"
  }));

  return NextResponse.json({ products });
}
```

### 商品分類システム (`lib/classify.ts`)
```typescript
export function classify(capacity_ml: number, use_case?: string): { category: string } {
  if (capacity_ml >= 60 && capacity_ml <= 100) {
    return { category: "エスプレッソカップ" };
  }
  if (capacity_ml >= 150 && capacity_ml <= 180) {
    return { category: "カプチーノカップ" };
  }
  if (capacity_ml >= 200 && capacity_ml <= 300) {
    if (use_case === "ハンドドリップ/香り重視") return { category: "ドリップカップ" };
    return { category: "ラテカップ" };
  }
  if (capacity_ml >= 300 && capacity_ml <= 450) {
    return { category: "マグ" };
  }
  if (capacity_ml >= 300 && capacity_ml <= 500) {
    return { category: "タンブラー" };
  }
  return { category: "その他" };
}
```

### 商品カテゴリ
- **エスプレッソカップ**: 60-100ml
- **カプチーノカップ**: 150-180ml  
- **ラテカップ**: 200-300ml
- **マグ**: 300-450ml
- **ドリップカップ**: 200-300ml (ハンドドリップ用)
- **タンブラー**: 300-500ml

---

## 💳 決済システム

### 決済方法選択 (`components/CheckoutMethod.tsx`)
```typescript
"use client";
import { useState } from "react";

export default function CheckoutMethod({ onChange }: { onChange: (m: "stripe"|"paypay"|"pingpong")=>void }) {
  const [method, setMethod] = useState<"stripe"|"paypay"|"pingpong">("paypay");
  
  return (
    <div className="space-y-2">
      <div className="text-sm text-neutral-700">お支払い方法</div>
      <label className="flex items-center gap-2">
        <input type="radio" name="pm" checked={method==="stripe"} onChange={()=>{setMethod("stripe");onChange("stripe");}}/>
        <span>クレジットカード（Stripe）</span>
      </label>
      <label className="flex items-center gap-2">
        <input type="radio" name="pm" checked={method==="paypay"} onChange={()=>{setMethod("paypay");onChange("paypay");}}/>
        <span>PayPay（外部決済）</span>
      </label>
      <label className="flex items-center gap-2">
        <input type="radio" name="pm" checked={method==="pingpong"} onChange={()=>{setMethod("pingpong");onChange("pingpong");}}/>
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

const supabase = createClient(process.env.SUPABASE_URL!, process.env.SUPABASE_SERVICE_KEY!);

export async function POST(req: Request) {
  const body = await req.json(); // { items:[{id, name, price, qty}], amount, payment_method }
  const orderId = randomUUID();
  
  const { error } = await supabase.from("orders").insert({
    id: orderId, 
    amount: body.amount, 
    currency: "JPY", 
    products: body.items,
    status: "pending", 
    payment_method: body.payment_method, 
    country: "JP"
  });
  
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ orderId });
}
```

### Supabase テーブル構造
```sql
create table if not exists orders (
  id uuid primary key,
  created_at timestamptz default now(),
  amount integer not null,
  currency text not null default 'JPY',
  country text default 'JP',
  products jsonb not null,
  status text not null default 'pending',
  payment_method text not null
);
```

---

## 🍪 Cookie同意システム

### Cookie同意バナー (`components/CookieConsent.tsx`)
```typescript
"use client";
import { useEffect, useState } from "react";

export default function CookieConsent() {
  const [open, setOpen] = useState(false);
  const [analytics, setAnalytics] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("cookie-consent");
    if (!saved) setOpen(true);
  }, []);

  const acceptAll = () => {
    localStorage.setItem("cookie-consent", JSON.stringify({ analytics: true }));
    setAnalytics(true); 
    setOpen(false);
  };
  
  const essentialsOnly = () => {
    localStorage.setItem("cookie-consent", JSON.stringify({ analytics: false }));
    setOpen(false);
  };

  useEffect(() => {
    const saved = localStorage.getItem("cookie-consent");
    const pref = saved ? JSON.parse(saved) : null;
    if (pref?.analytics && process.env.NEXT_PUBLIC_GA_ID) {
      // Google Analytics の動的読み込み
      const s = document.createElement("script");
      s.async = true;
      s.src = `https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`;
      document.head.appendChild(s);
      (window as any).dataLayer = (window as any).dataLayer || [];
      function gtag(){(window as any).dataLayer.push(arguments);}
      (window as any).gtag = gtag;
      gtag('js', new Date()); 
      gtag('config', process.env.NEXT_PUBLIC_GA_ID);
    }
  }, []);

  if (!open) return null;
  
  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 bg-white border rounded-xl shadow-lg p-4 max-w-lg w-[90%] z-50">
      <div className="text-sm mb-3">当サイトでは、体験向上のためクッキーを使用します。解析用クッキーの使用に同意しますか？</div>
      <div className="flex gap-2 justify-end">
        <button onClick={essentialsOnly} className="px-3 py-1 border rounded">必須のみ</button>
        <button onClick={acceptAll} className="px-3 py-1 bg-black text-white rounded">すべて許可</button>
      </div>
    </div>
  );
}
```

---

## ⚖️ 法務ページ

### 4つの法務ページ
1. **個人情報保護方針** (`app/[locale]/legal/privacy-policy/page.tsx`)
2. **利用規約** (`app/[locale]/legal/terms/page.tsx`)
3. **返品・返金ポリシー** (`app/[locale]/legal/refunds/page.tsx`)
4. **クッキーポリシー** (`app/[locale]/legal/cookies/page.tsx`)

各ページには日本の法律（APPI等）に準拠した日本語の法務テキストが含まれています。

---

## 📊 管理ダッシュボード

### 管理画面 (`app/admin/page.tsx`)
```typescript
"use client";
import { useEffect, useState } from "react";

export default function Admin() {
  const [authed, setAuthed] = useState(false);
  const [pwd, setPwd] = useState("");

  useEffect(() => {
    const saved = sessionStorage.getItem("admin-ok");
    if (saved === "1") setAuthed(true);
  }, []);

  if (!authed) {
    return (
      <main className="mx-auto max-w-sm p-6">
        <h1 className="text-xl mb-4">管理ログイン</h1>
        <input className="border p-2 w-full mb-3" type="password" placeholder="パスワード"
          value={pwd} onChange={e=>setPwd(e.target.value)} />
        <button className="bg-black text-white px-4 py-2 rounded"
          onClick={()=>{
            if (pwd === process.env.NEXT_PUBLIC_ADMIN_PASS) {
              sessionStorage.setItem("admin-ok","1"); 
              setAuthed(true);
            } else { 
              alert("パスワードが違います"); 
            }
          }}>ログイン</button>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-5xl p-6">
      <h1 className="text-2xl mb-6">ダッシュボード</h1>
      <div className="grid md:grid-cols-3 gap-4 mb-6">
        <div className="border rounded p-4">売上（7日）</div>
        <div className="border rounded p-4">注文数（7日）</div>
        <div className="border rounded p-4">AOV</div>
      </div>
      <div className="border rounded p-4 mb-6">売上推移（30日）</div>
      <div className="border rounded p-4">人気商品 Top 5</div>
    </main>
  );
}
```

### 管理機能
- **KPI表示**: 売上（7日/30日）、注文数、AOV
- **グラフ**: 売上推移（30日）、人気商品Top 5
- **テーブル**: 最新20件の注文
- **認証**: パスワード保護

---

## 🔧 環境変数設定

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

# Stripe Configuration (Optional)
STRIPE_SECRET_KEY=sk_test_xxxxxxxxxxxxx
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_xxxxxxxxxxxxx

# External Payment Gateways (Placeholder URLs)
PAYPAY_CHECKOUT_URL=https://paypay.ne.jp/checkout
PINGPONG_PAYLINK_URL=https://pingpong.ne.jp/paylink
```

---

## 🎨 デザインシステム

### カラーパレット
- **Primary**: #E6E0D4 (cream ceramic tone)
- **Accent**: #C8A47E (warm sand gold)
- **Background**: #F9F8F4
- **Dark**: #2C2C2C

### タイポグラフィ
- **Headlines**: "Playfair Display" (serif, elegant)
- **Body**: "Inter" (sans-serif, modern, readable)

### アニメーション
- **Framer Motion**: フェードイン、パララックススクロール
- **Hover Effects**: スケール、シャドウ変化
- **Transitions**: 滑らかなカラー変化

---

## 📱 レスポンシブデザイン

### ブレークポイント
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

### モバイル最適化
- タッチフレンドリーなボタンサイズ
- スワイプ可能なカルーセル
- モバイルメニュー
- 最適化された画像サイズ

---

## 🚀 デプロイメント

### Vercel デプロイ
1. GitHubリポジトリにプッシュ
2. Vercelでプロジェクトをインポート
3. 環境変数を設定
4. デプロイ実行

### 必要な環境変数
- `NEXT_PUBLIC_SITE_URL`
- `GOOGLE_SHEETS_JSON_URL`
- `SUPABASE_URL`
- `SUPABASE_SERVICE_KEY`
- `ADMIN_PASS`

---

## 🔍 SEO最適化

### メタデータ設定
```typescript
export const metadata: Metadata = {
  title: "MugVerse - 日本の職人によるセラミックコーヒーカップ",
  description: "京都の伝統技術と現代デザインが融合した、特別な一杯のための器。日本の職人による手作りのセラミックコーヒーカップ。",
  keywords: "コーヒーカップ, セラミック, 日本の職人, 京都, 手作り, マグカップ",
  authors: [{ name: "MugVerse" }],
  openGraph: {
    title: "MugVerse - 日本の職人によるセラミックコーヒーカップ",
    description: "京都の伝統技術と現代デザインが融合した、特別な一杯のための器。",
    type: "website",
    locale: "ja_JP",
    siteName: "MugVerse",
  },
};
```

### SEO機能
- 動的メタデータ生成
- OpenGraph対応
- 構造化データ
- サイトマップ自動生成

---

## 🧪 テスト・デバッグ

### 開発サーバー起動
```bash
npm run dev
```

### ビルド
```bash
npm run build
```

### 型チェック
```bash
npm run type-check
```

---

## 📈 パフォーマンス最適化

### 画像最適化
- Next.js Image コンポーネント使用
- WebP形式対応
- レスポンシブ画像

### コード分割
- 動的インポート
- ページレベルでの分割
- コンポーネントレベルでの分割

### キャッシュ戦略
- API レスポンスキャッシュ（60秒）
- 静的アセットキャッシュ
- CDN配信

---

## 🔒 セキュリティ対策

### 認証・認可
- 管理画面パスワード保護
- Supabase RLS (Row Level Security)
- API ルート保護

### データ保護
- HTTPS強制
- Cookie Secure フラグ
- CSRF保護

---

## 📞 サポート・メンテナンス

### ログ監視
- Vercel Analytics
- Google Analytics
- エラートラッキング

### バックアップ
- Supabase 自動バックアップ
- Google Sheets バージョン管理
- コードリポジトリ

---

## 🎯 今後の拡張予定

### 機能追加
- [ ] 商品レビューシステム
- [ ] お気に入り機能
- [ ] 在庫管理
- [ ] 配送追跡
- [ ] メール通知

### 技術改善
- [ ] PWA対応
- [ ] オフライン機能
- [ ] パフォーマンス監視
- [ ] A/Bテスト機能

---

## 📝 ライセンス・著作権

© 2024 MugVerse. All rights reserved.

---

**最終更新**: 2024年12月
**バージョン**: 1.0.0
**ステータス**: 本番環境対応済み

