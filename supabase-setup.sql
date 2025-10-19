-- Supabase setup for MugVerse Japan MVP
-- Run this in your Supabase SQL editor

-- Create orders table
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

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_orders_created_at ON orders(created_at);
CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);
CREATE INDEX IF NOT EXISTS idx_orders_payment_method ON orders(payment_method);

-- Enable Row Level Security (RLS)
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

-- Create policy for service role (admin access)
CREATE POLICY "Service role can manage orders" ON orders
  FOR ALL USING (auth.role() = 'service_role');

-- Create policy for anonymous users to insert orders
CREATE POLICY "Anonymous users can create orders" ON orders
  FOR INSERT WITH CHECK (true);

-- Optional: Create a view for admin dashboard
CREATE OR REPLACE VIEW order_summary AS
SELECT 
  DATE(created_at) as order_date,
  COUNT(*) as order_count,
  SUM(amount) as total_revenue,
  AVG(amount) as avg_order_value,
  COUNT(CASE WHEN status = 'paid' THEN 1 END) as paid_orders,
  COUNT(CASE WHEN status = 'pending' THEN 1 END) as pending_orders
FROM orders
GROUP BY DATE(created_at)
ORDER BY order_date DESC;

-- Grant permissions
GRANT ALL ON orders TO service_role;
GRANT INSERT ON orders TO anon;
GRANT SELECT ON order_summary TO service_role;

