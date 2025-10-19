-- MugVerse Supabase データベース設定

-- 注文テーブル
CREATE TABLE IF NOT EXISTS orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  amount INTEGER NOT NULL,
  currency TEXT NOT NULL DEFAULT 'JPY',
  country TEXT DEFAULT 'JP',
  products JSONB NOT NULL,
  customer JSONB,  -- ★ 顧客情報を保存
  status TEXT NOT NULL DEFAULT 'pending',
  payment_method TEXT NOT NULL,
  notes TEXT
);

-- インデックス作成
CREATE INDEX IF NOT EXISTS idx_orders_created_at ON orders(created_at);
CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);
CREATE INDEX IF NOT EXISTS idx_orders_payment_method ON orders(payment_method);

-- RLS (Row Level Security) 設定
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

-- 管理者のみすべての注文を閲覧可能
CREATE POLICY "Admin can view all orders" ON orders
  FOR ALL USING (auth.role() = 'service_role');

-- 顧客は自分のメールアドレスの注文のみ閲覧可能（将来の拡張用）
CREATE POLICY "Users can view own orders" ON orders
  FOR SELECT USING (
    (customer->>'email')::text = auth.jwt()->>'email'
  );

-- サンプルデータ（テスト用）
INSERT INTO orders (id, amount, currency, products, customer, status, payment_method, country)
VALUES (
  gen_random_uuid(),
  2800,
  'JPY',
  '[{"id": "mv001", "name": "京都の釉薬マグ", "price": 2800, "qty": 1}]'::jsonb,
  '{"name": "田中太郎", "email": "tanaka@example.com", "phone": "090-1234-5678", "address": "東京都千代田区1-1-1", "locale": "ja"}'::jsonb,
  'paid',
  'stripe',
  'JP'
);


