# 🔐 Butt Traders — Supabase Integration & Security Guide

> **This document contains every step, SQL query, security policy, and AI prompt needed to fully connect your admin panel and public website to Supabase.**

---

## 📋 Table of Contents

1. [Current Security Problems (CRITICAL)](#1-current-security-problems)
2. [Supabase Project Setup](#2-supabase-project-setup)
3. [Database Schema (SQL)](#3-database-schema)
4. [Row Level Security Policies (RLS)](#4-row-level-security)
5. [Storage Setup for Product Images](#5-storage-setup)
6. [Local Project Setup](#6-local-project-setup)
7. [File-by-File Implementation Plan](#7-file-by-file-implementation)
8. [Complete AI Prompt](#8-complete-ai-prompt)

---

## 1. Current Security Problems

### 🚨 CRITICAL ISSUES IN CURRENT CODE:

| File | Problem | Risk Level |
|------|---------|------------|
| `app/admin/page.tsx` | Credentials hardcoded in client-side JS (`admin@butttraders.com` / `admin123`) | **🔴 CRITICAL** |
| `app/admin/layout.tsx` | No auth check — anyone can visit `/admin/dashboard` directly | **🔴 CRITICAL** |
| `app/admin/dashboard/page.tsx` | No session verification, fully accessible without login | **🔴 HIGH** |
| `app/admin/products/page.tsx` | No auth guard, mock data only, no server-side validation | **🔴 HIGH** |
| `app/admin/categories/page.tsx` | No auth guard, mock data only | **🔴 HIGH** |
| `app/products/[category]/page.tsx` | Hardcoded mock product data, not from database | **🟡 MEDIUM** |
| `components/Products.tsx` | Hardcoded category list, not from database | **🟡 MEDIUM** |

### What needs to change:
- **Authentication**: Replace hardcoded credentials with Supabase Auth (email/password)
- **Route Protection**: Admin layout must check for a valid Supabase session before rendering
- **Data**: Replace ALL mock arrays with live Supabase queries
- **Image Upload**: Replace "paste URL" with actual file upload to Supabase Storage
- **RLS**: Database rows must be protected so only authenticated admin can write

---

## 2. Supabase Project Setup

### Step 1: Create Project
1. Go to [https://supabase.com](https://supabase.com) and sign up / log in
2. Click **"New Project"**
3. Fill in:
   - **Name**: `butttraders`
   - **Database Password**: (save this somewhere safe, you will need it)
   - **Region**: Choose closest to Pakistan (e.g., `South Asia (Mumbai)`)
4. Wait for the project to be created (~2 minutes)

### Step 2: Get Your Keys
1. Go to **Settings → API** in your Supabase dashboard
2. Copy these two values:
   - `Project URL` → this is your `NEXT_PUBLIC_SUPABASE_URL`
   - `anon/public` key → this is your `NEXT_PUBLIC_SUPABASE_ANON_KEY`
3. **NEVER** expose your `service_role` key in the frontend

### Step 3: Create Admin Account
1. Go to **Authentication → Users** in Supabase dashboard
2. Click **"Add User" → "Create New User"**
3. Enter:
   - **Email**: `admin@butttraders.com` (or your preferred admin email)
   - **Password**: A **strong** password (NOT `admin123`)
   - Check **"Auto Confirm User"**
4. This is the ONLY account that will have admin access

---

## 3. Database Schema

Go to **SQL Editor** in Supabase dashboard and run this ENTIRE script:

```sql
-- ============================================
-- BUTT TRADERS DATABASE SCHEMA
-- ============================================

-- 1. CATEGORIES TABLE
CREATE TABLE categories (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  description TEXT,
  icon TEXT DEFAULT '📦',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. PRODUCTS TABLE
CREATE TABLE products (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  category_id UUID REFERENCES categories(id) ON DELETE CASCADE NOT NULL,
  name TEXT NOT NULL,
  price NUMERIC(10, 2) NOT NULL DEFAULT 0,
  moq INTEGER NOT NULL DEFAULT 1,
  features TEXT[] DEFAULT '{}',
  image_url TEXT,
  status TEXT DEFAULT 'In Stock' CHECK (status IN ('In Stock', 'Low Stock', 'Out of Stock')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. AUTO-UPDATE `updated_at` TRIGGER
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER categories_updated_at
  BEFORE UPDATE ON categories
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER products_updated_at
  BEFORE UPDATE ON products
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- 4. SEED DATA (Your existing categories)
INSERT INTO categories (title, slug, description, icon) VALUES
  ('Fast Chargers', 'fast-chargers', 'Premium quality adapters for all mobile brands.', '⚡'),
  ('Durable Cables', 'durable-cables', 'Unbreakable Type-C, Lightning, and Micro USB cables.', '🔌'),
  ('Power Banks', 'power-banks', 'High capacity portable chargers for bulk supply.', '🔋'),
  ('Smart Gadgets', 'smart-gadgets', 'Smartwatches, Earbuds, and latest tech accessories.', '⌚'),
  ('Protection', 'protection', 'Tempered glass and premium mobile covers.', '🛡️'),
  ('Audio Gear', 'audio-gear', 'Wired and wireless headphones & earphones.', '🎧');

-- 5. SEED PRODUCTS (Sample)
INSERT INTO products (category_id, name, price, moq, features, status) VALUES
  (
    (SELECT id FROM categories WHERE slug = 'fast-chargers'),
    'Ultra-Fast 65W GaN Adapter', 1250, 20,
    ARRAY['3 Output Ports (2x Type-C, 1x USB-A)', 'Gallium Nitride Tech', 'Overheat Protection'],
    'In Stock'
  ),
  (
    (SELECT id FROM categories WHERE slug = 'fast-chargers'),
    'Dual Port 20W PD Charger', 480, 50,
    ARRAY['iPhone Fast Charging Support', 'Compact Design', 'Premium Build'],
    'In Stock'
  ),
  (
    (SELECT id FROM categories WHERE slug = 'fast-chargers'),
    'QC 3.0 Wall Charger', 290, 100,
    ARRAY['Quick Charge 3.0 Certified', 'Universal Compatibility', 'Durable Shell'],
    'In Stock'
  ),
  (
    (SELECT id FROM categories WHERE slug = 'durable-cables'),
    'Braided 6A Type-C Cable', 120, 200,
    ARRAY['Tangle-free Braiding', 'Fast Data Sync', 'Reinforced Connectors'],
    'Low Stock'
  );
```

---

## 4. Row Level Security (RLS)

This is the **MOST IMPORTANT** security layer. Run this in SQL Editor:

```sql
-- ============================================
-- ROW LEVEL SECURITY POLICIES
-- ============================================

-- Enable RLS on both tables
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;

-- PUBLIC READ: Anyone can view categories (for the landing page)
CREATE POLICY "Public can read categories"
  ON categories FOR SELECT
  USING (true);

-- PUBLIC READ: Anyone can view products (for the product pages)
CREATE POLICY "Public can read products"
  ON products FOR SELECT
  USING (true);

-- ADMIN ONLY: Only authenticated users can INSERT categories
CREATE POLICY "Admin can insert categories"
  ON categories FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- ADMIN ONLY: Only authenticated users can UPDATE categories
CREATE POLICY "Admin can update categories"
  ON categories FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- ADMIN ONLY: Only authenticated users can DELETE categories
CREATE POLICY "Admin can delete categories"
  ON categories FOR DELETE
  TO authenticated
  USING (true);

-- ADMIN ONLY: Only authenticated users can INSERT products
CREATE POLICY "Admin can insert products"
  ON products FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- ADMIN ONLY: Only authenticated users can UPDATE products
CREATE POLICY "Admin can update products"
  ON products FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- ADMIN ONLY: Only authenticated users can DELETE products
CREATE POLICY "Admin can delete products"
  ON products FOR DELETE
  TO authenticated
  USING (true);
```

### What this means:
- ✅ **Anyone** can READ categories and products (your website visitors)
- 🔒 **Only logged-in admin** can CREATE, UPDATE, or DELETE data
- 🚫 **Anonymous users** trying to modify data will get a `403 Forbidden` error

---

## 5. Storage Setup for Product Images

### In Supabase Dashboard:
1. Go to **Storage** → Click **"New Bucket"**
2. Name: `product-images`
3. Check **"Public bucket"** (so images load on the website without auth)
4. Click **Create**

### Storage Policies (run in SQL Editor):
```sql
-- Allow public to VIEW images
CREATE POLICY "Public can view product images"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'product-images');

-- Allow authenticated admin to UPLOAD images
CREATE POLICY "Admin can upload product images"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (bucket_id = 'product-images');

-- Allow authenticated admin to UPDATE images
CREATE POLICY "Admin can update product images"
  ON storage.objects FOR UPDATE
  TO authenticated
  USING (bucket_id = 'product-images');

-- Allow authenticated admin to DELETE images
CREATE POLICY "Admin can delete product images"
  ON storage.objects FOR DELETE
  TO authenticated
  USING (bucket_id = 'product-images');
```

---

## 6. Local Project Setup

### Step 1: Install Supabase Client
```bash
npm install @supabase/supabase-js
```

### Step 2: Create Environment File
Create `.env.local` in the project root (`c:\D\Github\butttraders\butttraders\.env.local`):
```env
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT_ID.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
```

### Step 3: Add `.env.local` to `.gitignore`
Make sure `.env.local` is in your `.gitignore` (Next.js does this by default, but verify).

### Step 4: Create Supabase Client Utility
Create file: `lib/supabase.ts`
```typescript
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
```

### Step 5: Restart Dev Server
```bash
# Stop current server (Ctrl+C), then:
npm run dev
```

---

## 7. File-by-File Implementation Plan

Here is EXACTLY what changes in each file:

### 🔐 `app/admin/page.tsx` (Login)
**BEFORE**: Hardcoded credentials in client JS
**AFTER**: Use `supabase.auth.signInWithPassword()` — credentials are validated server-side by Supabase

### 🔐 `app/admin/layout.tsx` (Auth Guard)
**BEFORE**: No auth check, anyone can access `/admin/*`
**AFTER**: 
- On mount, call `supabase.auth.getSession()`
- If NO session → redirect to `/admin` login page
- Listen for `onAuthStateChange` to handle session expiry
- Add a real "Logout" button that calls `supabase.auth.signOut()`

### 📊 `app/admin/dashboard/page.tsx`
**BEFORE**: Hardcoded statistics
**AFTER**: 
- Fetch real counts: `supabase.from('products').select('*', { count: 'exact', head: true })`
- Fetch recent products for activity feed

### 📦 `app/admin/products/page.tsx`
**BEFORE**: Hardcoded mock array of 3 products
**AFTER**:
- **READ**: `supabase.from('products').select('*, categories(title)')`
- **CREATE**: `supabase.from('products').insert({...})`
- **UPDATE**: `supabase.from('products').update({...}).eq('id', id)`
- **DELETE**: `supabase.from('products').delete().eq('id', id)`
- **IMAGE**: `supabase.storage.from('product-images').upload(fileName, file)`

### 📂 `app/admin/categories/page.tsx`
**BEFORE**: Hardcoded mock array of 3 categories
**AFTER**:
- **READ**: `supabase.from('categories').select('*, products(count)')`
- **CREATE**: `supabase.from('categories').insert({...})`
- **UPDATE**: `supabase.from('categories').update({...}).eq('id', id)`
- **DELETE**: `supabase.from('categories').delete().eq('id', id)`

### 🌐 `components/Products.tsx` (Public Landing Page)
**BEFORE**: Hardcoded 6-category array
**AFTER**: 
- Fetch from `supabase.from('categories').select('*, products(count)')` on mount
- Dynamically render category cards — new categories added in admin appear here automatically

### 🌐 `app/products/[category]/page.tsx` (Public Category Page)
**BEFORE**: Hardcoded `productData` mock object
**AFTER**: 
- Fetch from `supabase.from('products').select('*').eq('category_id', categoryId)`
- Look up category by slug: `supabase.from('categories').select('*').eq('slug', slug).single()`
- Product images load from Supabase Storage URLs

---

## 8. Complete AI Prompt

Copy and paste this ENTIRE prompt to your AI assistant when you're ready to implement:

---

> ### AI Prompt: Connect Butt Traders to Supabase
> 
> **Project**: Next.js 16 website at `c:\D\Github\butttraders\butttraders`
> **Stack**: React 19, Next.js 16, Tailwind CSS 4, TypeScript
> **Package already installed**: `@supabase/supabase-js`
> **Env vars configured**: `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` in `.env.local`
> **Supabase client**: Already created at `lib/supabase.ts`
> 
> **Database tables** (already created in Supabase):
> - `categories`: id (UUID), title, slug (unique), description, icon, created_at, updated_at
> - `products`: id (UUID), category_id (FK → categories.id), name, price (numeric), moq (int), features (text[]), image_url, status ('In Stock'|'Low Stock'|'Out of Stock'), created_at, updated_at
> 
> **Storage bucket**: `product-images` (public bucket)
> 
> **RLS is enabled**: Public can SELECT. Only authenticated users can INSERT/UPDATE/DELETE.
> 
> **Admin auth**: One admin user created in Supabase Auth (email/password). No signup needed.
> 
> ---
> 
> **TASK — Implement these changes in order:**
> 
> **1. `app/admin/page.tsx` — Secure Login**
> - Replace hardcoded credential check with `supabase.auth.signInWithPassword({ email, password })`
> - Show proper error messages from Supabase response
> - On successful login, redirect to `/admin/dashboard`
> - Add loading state during authentication
> - Do NOT allow signup — login only
> 
> **2. `app/admin/layout.tsx` — Auth Guard (SECURITY CRITICAL)**
> - On mount, call `supabase.auth.getSession()` to check if user is logged in
> - If NO valid session exists AND the current path is NOT `/admin` (the login page), redirect to `/admin`
> - Listen to `supabase.auth.onAuthStateChange()` for session expiry
> - Show a loading spinner while checking session
> - Update the "Logout to Site" link to call `supabase.auth.signOut()` then redirect to `/admin`
> - The login page (`/admin`) should NOT show the sidebar layout — only render `{children}` without the sidebar if pathname is exactly `/admin`
> 
> **3. `app/admin/categories/page.tsx` — Full CRUD**
> - Fetch categories on mount: `supabase.from('categories').select('*').order('created_at')`
> - Create: Insert new category with auto-generated slug from title (lowercase, hyphenated)
> - Update: Edit category title, description, icon in-place
> - Delete: Remove category with confirmation prompt
> - Show real product count per category using a join or separate query
> - Add loading and error states
> 
> **4. `app/admin/products/page.tsx` — Full CRUD with Image Upload**
> - Fetch products with category name: `supabase.from('products').select('*, categories(title)').order('created_at', { ascending: false })`
> - Fetch categories for the dropdown in the "Add Product" form
> - Create: Insert product with all fields. For image:
>   1. Upload file to `supabase.storage.from('product-images').upload(uniqueFileName, file)`
>   2. Get public URL: `supabase.storage.from('product-images').getPublicUrl(fileName)`
>   3. Save the public URL in the product's `image_url` field
> - Update: Edit product details in-place
> - Delete: Remove product and its image from storage
> - Add loading and error states
> - The "Image URL" input should be replaced with a file upload input (`<input type="file" accept="image/*">`) with a preview
> 
> **5. `app/admin/dashboard/page.tsx` — Live Stats**
> - Replace hardcoded stats with real counts from Supabase
> - Total Products count, Total Categories count
> - Recent products for the activity feed (last 5 created/updated)
> - Keep the Stock Alert card but base it on products with status 'Low Stock'
> 
> **6. `components/Products.tsx` — Dynamic Public Categories**
> - Replace the hardcoded `categories` array with a Supabase fetch on mount
> - Query: `supabase.from('categories').select('*, products(count)').order('created_at')`
> - Map the fetched data to the existing card structure
> - Keep the existing styling, animations, and i18n integration intact
> - Show a loading skeleton while fetching
> 
> **7. `app/products/[category]/page.tsx` — Dynamic Public Products**
> - Remove the hardcoded `productData` object entirely
> - First, look up the category by slug: `supabase.from('categories').select('*').eq('slug', categorySlug).single()`
> - Then fetch products: `supabase.from('products').select('*').eq('category_id', category.id).order('created_at')`
> - Display real `image_url` in the product card image area (replace the emoji placeholder with `<Image>` from next/image)
> - Keep the existing styling, animations, and i18n integration intact
> - Show loading skeletons while fetching
> 
> **IMPORTANT RULES:**
> - Do NOT modify any CSS classes or visual styling — only change data sources and add auth logic
> - Do NOT add a signup feature — admin login only
> - Do NOT expose the Supabase `service_role` key anywhere in the frontend
> - Use `useEffect` for data fetching and `useState` for loading/error states
> - Handle all Supabase errors gracefully with user-friendly error messages
> - Preserve ALL existing i18n/translation integration (the `useLanguage` hook and `t()` function)
> - Keep the responsive sidebar behavior exactly as it is

---

## ✅ Security Checklist (Verify After Implementation)

- [ ] Admin credentials are NOT in any source code file
- [ ] `.env.local` is in `.gitignore`
- [ ] Only `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` are in env (no service_role key)
- [ ] RLS is enabled on both `categories` and `products` tables
- [ ] Storage policies restrict uploads to authenticated users only
- [ ] `/admin/dashboard`, `/admin/products`, `/admin/categories` all redirect to login if no session
- [ ] Logout properly clears the Supabase session
- [ ] The login page does NOT have a "Sign Up" option
- [ ] All data mutations (create/update/delete) happen through Supabase client (protected by RLS)
- [ ] Product images are uploaded to Supabase Storage, not pasted as external URLs

---

## 🔑 Quick Reference: Supabase API Patterns

```typescript
// AUTH
await supabase.auth.signInWithPassword({ email, password })
await supabase.auth.signOut()
await supabase.auth.getSession()
supabase.auth.onAuthStateChange((event, session) => { ... })

// READ
const { data, error } = await supabase.from('products').select('*')
const { data, error } = await supabase.from('products').select('*, categories(title)')
const { data, error } = await supabase.from('categories').select('*').eq('slug', 'fast-chargers').single()

// CREATE
const { error } = await supabase.from('products').insert({ name, price, moq, ... })

// UPDATE
const { error } = await supabase.from('products').update({ name, price }).eq('id', productId)

// DELETE
const { error } = await supabase.from('products').delete().eq('id', productId)

// STORAGE UPLOAD
const { data, error } = await supabase.storage.from('product-images').upload(`products/${fileName}`, file)
const { data: { publicUrl } } = supabase.storage.from('product-images').getPublicUrl(`products/${fileName}`)

// COUNT
const { count } = await supabase.from('products').select('*', { count: 'exact', head: true })
```
