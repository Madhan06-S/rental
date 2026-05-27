# RideCovai 🚗

RideCovai is a premium full-stack car rental platform for Coimbatore City, built with Next.js 14 App Router and Supabase.

## Tech Stack
- **Frontend**: Next.js 14 (App Router), React, Tailwind CSS v4, Lucide Icons
- **Backend / Database**: Supabase (PostgreSQL, Auth, Storage, Edge Functions)
- **Payments**: Razorpay (Integration Ready)

## Getting Started

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Set up Supabase**:
   - Go to [Supabase](https://supabase.com) and create a new project.
   - Access the **SQL Editor** in your Supabase dashboard.
   - Copy the contents from `../schema.sql` (located in the parent directory) and run it in the SQL Editor. This will set up all tables, enums, triggers, RLS policies, views, and some sample testing data.

3. **Configure Environment Variables**:
   Create a `.env.local` file in the root of your project:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
   
   # For Razorpay (Later)
   NEXT_PUBLIC_RAZORPAY_KEY_ID=your-razorpay-key
   RAZORPAY_SECRET=your-razorpay-secret
   ```

4. **Run the Development Server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) to see the stunning landing page.

## Database Schema Highlights
- `profiles`: Extends user auth with driver/customer flags.
- `vehicles`: Inventory, pricing, features, and specs.
- `bookings` & `payments`: Handling reservations and transactions safely.
- `tracking`: Live GPS feature using pg_cron / Edge Functions integration.

Enjoy building RideCovai!
