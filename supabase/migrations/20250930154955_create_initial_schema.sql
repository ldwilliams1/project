/*
  # Initial Database Schema for CARDAGN

  ## Overview
  This migration creates the foundational database structure for the CARDAGN AI greeting card platform.

  ## New Tables
  
  ### `art_styles`
  Stores predefined art styles for card generation:
  - `id` (uuid, primary key)
  - `name` (text) - Style name (e.g., "Watercolor", "Modern Minimalist")
  - `description` (text) - User-facing description
  - `preview_image_url` (text) - URL to style preview image
  - `prompt_addon` (text) - Additional prompt text for AI image generation
  - `style_data` (jsonb) - Additional style parameters and metadata
  - `is_active` (boolean) - Whether style is available for selection
  - `created_at` (timestamptz)
  
  ### `cards`
  Stores user-created greeting card designs:
  - `id` (uuid, primary key)
  - `user_id` (uuid) - References auth.users
  - `recipient_name` (text) - Who the card is for
  - `relationship` (text) - User's relationship to recipient
  - `occasion` (text) - Card occasion (birthday, anniversary, etc.)
  - `additional_details` (text) - Extra personalization context
  - `art_style_id` (uuid) - References art_styles
  - `cover_image_url` (text) - URL to generated cover image
  - `inside_left_image_url` (text) - URL to inside left panel image
  - `inside_right_image_url` (text) - URL to inside right panel image
  - `message_text` (text) - The greeting message content
  - `image_prompt` (text) - Prompt used for image generation
  - `status` (text) - 'draft', 'completed', or 'ordered'
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)
  
  ### `orders`
  Stores order information for physical card printing:
  - `id` (uuid, primary key)
  - `user_id` (uuid) - References auth.users
  - `card_id` (uuid) - References cards
  - `quantity` (integer) - Number of cards ordered
  - `shipping_name` (text)
  - `shipping_address` (text)
  - `shipping_city` (text)
  - `shipping_state` (text)
  - `shipping_zip` (text)
  - `shipping_country` (text)
  - `stripe_session_id` (text) - Stripe checkout session ID
  - `pdf_storage_path` (text) - Path to print-ready PDF in storage
  - `status` (text) - 'pending', 'processing', 'shipped', 'completed'
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)

  ## Security
  - Enable RLS on all tables
  - `art_styles`: Public read access (all users can view styles)
  - `cards`: Users can only CRUD their own cards
  - `orders`: Users can only read their own orders, insert on purchase
  
  ## Notes
  - All timestamps default to now()
  - UUIDs use gen_random_uuid() for primary keys
  - Foreign keys enforce referential integrity
  - Indexes added for common query patterns
*/

-- Create art_styles table (shared resource for all users)
CREATE TABLE IF NOT EXISTS art_styles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL UNIQUE,
  description text NOT NULL DEFAULT '',
  preview_image_url text,
  prompt_addon text NOT NULL DEFAULT '',
  style_data jsonb DEFAULT '{}'::jsonb,
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
);

-- Create cards table
CREATE TABLE IF NOT EXISTS cards (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  recipient_name text NOT NULL DEFAULT '',
  relationship text DEFAULT '',
  occasion text NOT NULL DEFAULT '',
  additional_details text DEFAULT '',
  art_style_id uuid REFERENCES art_styles(id) ON DELETE SET NULL,
  cover_image_url text,
  inside_left_image_url text,
  inside_right_image_url text,
  message_text text DEFAULT '',
  image_prompt text DEFAULT '',
  status text NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'completed', 'ordered')),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create orders table
CREATE TABLE IF NOT EXISTS orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  card_id uuid NOT NULL REFERENCES cards(id) ON DELETE CASCADE,
  quantity integer NOT NULL DEFAULT 1 CHECK (quantity > 0),
  shipping_name text NOT NULL,
  shipping_address text NOT NULL,
  shipping_city text NOT NULL,
  shipping_state text NOT NULL,
  shipping_zip text NOT NULL,
  shipping_country text NOT NULL DEFAULT 'US',
  stripe_session_id text,
  pdf_storage_path text,
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'processing', 'shipped', 'completed', 'cancelled')),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_cards_user_id ON cards(user_id);
CREATE INDEX IF NOT EXISTS idx_cards_status ON cards(status);
CREATE INDEX IF NOT EXISTS idx_cards_created_at ON cards(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_orders_user_id ON orders(user_id);
CREATE INDEX IF NOT EXISTS idx_orders_card_id ON orders(card_id);
CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);

-- Enable Row Level Security
ALTER TABLE art_styles ENABLE ROW LEVEL SECURITY;
ALTER TABLE cards ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

-- RLS Policies for art_styles (public read access)
CREATE POLICY "Anyone can view active art styles"
  ON art_styles FOR SELECT
  USING (is_active = true);

CREATE POLICY "Only admins can insert art styles"
  ON art_styles FOR INSERT
  WITH CHECK (false); -- Will be updated later for admin access

CREATE POLICY "Only admins can update art styles"
  ON art_styles FOR UPDATE
  USING (false); -- Will be updated later for admin access

-- RLS Policies for cards
CREATE POLICY "Users can view own cards"
  ON cards FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own cards"
  ON cards FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own cards"
  ON cards FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own cards"
  ON cards FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- RLS Policies for orders
CREATE POLICY "Users can view own orders"
  ON orders FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create own orders"
  ON orders FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own orders"
  ON orders FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Triggers to auto-update updated_at
CREATE TRIGGER update_cards_updated_at
  BEFORE UPDATE ON cards
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_orders_updated_at
  BEFORE UPDATE ON orders
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();