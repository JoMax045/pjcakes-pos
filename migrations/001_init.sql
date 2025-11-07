-- 001_init.sql
CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- Roles
CREATE TABLE IF NOT EXISTS roles (
  id SERIAL PRIMARY KEY,
  name TEXT UNIQUE NOT NULL
);

-- Users (metadata: link these to Supabase Auth user UUIDs after creating them)
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  role_id INT REFERENCES roles(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Products / inventory
CREATE TABLE IF NOT EXISTS products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  description TEXT,
  unit TEXT DEFAULT 'pcs',
  quantity NUMERIC(18,4) NOT NULL DEFAULT 0,
  unit_price_mwk NUMERIC(18,2) NOT NULL DEFAULT 0,
  stock_value_mwk NUMERIC(20,2) GENERATED ALWAYS AS (quantity * unit_price_mwk) STORED,
  sku TEXT UNIQUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Customers
CREATE TABLE IF NOT EXISTS customers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_id TEXT UNIQUE,
  name TEXT NOT NULL,
  phone TEXT,
  email TEXT,
  notes TEXT,
  balance_mwk NUMERIC(18,2) DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Register sessions
CREATE TABLE IF NOT EXISTS registers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  opened_by UUID REFERENCES users(id),
  opened_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  opening_float_mwk NUMERIC(18,2) NOT NULL DEFAULT 0,
  closed_by UUID REFERENCES users(id),
  closed_at TIMESTAMP WITH TIME ZONE,
  closing_float_mwk NUMERIC(18,2),
  notes TEXT
);

-- Sales
CREATE TABLE IF NOT EXISTS sales (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  register_id UUID REFERENCES registers(id),
  created_by UUID REFERENCES users(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  customer_id UUID REFERENCES customers(id),
  total_mwk NUMERIC(20,2) NOT NULL,
  status TEXT NOT NULL DEFAULT 'completed',
  reference TEXT
);

-- Sale items
CREATE TABLE IF NOT EXISTS sale_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  sale_id UUID REFERENCES sales(id) ON DELETE CASCADE,
  product_id UUID REFERENCES products(id),
  unit_price_mwk NUMERIC(18,2),
  quantity NUMERIC(18,4) NOT NULL,
  line_total_mwk NUMERIC(20,2) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Payments
CREATE TABLE IF NOT EXISTS payments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  sale_id UUID REFERENCES sales(id) ON DELETE CASCADE,
  amount_mwk NUMERIC(20,2) NOT NULL,
  method TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  reference TEXT
);

-- Stock transactions (audit)
CREATE TABLE IF NOT EXISTS stock_transactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id UUID REFERENCES products(id),
  change_qty NUMERIC(18,4) NOT NULL,
  reason TEXT,
  reference_id UUID,
  created_by UUID REFERENCES users(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Helper RPC for safe decrement (simple)
CREATE OR REPLACE FUNCTION decrement_product_qty(pid UUID, delta NUMERIC) RETURNS VOID AS $$
BEGIN
  UPDATE products SET quantity = quantity - delta, updated_at = now() WHERE id = pid;
END;
$$ LANGUAGE plpgsql;
