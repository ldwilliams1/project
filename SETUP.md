# CARDAGN Setup Guide

This guide will help you get CARDAGN up and running with full AI capabilities.

## Quick Start

The application is already set up with:
- ✅ Database schema (3 tables with RLS)
- ✅ 8 pre-seeded art styles
- ✅ Authentication configured
- ✅ 2 Supabase Edge Functions deployed
- ✅ Complete UI with 3-step card creation flow

## What You Need to Complete

### 1. Create Supabase Storage Bucket

The app needs a storage bucket for images and PDFs:

1. Go to [Supabase Dashboard](https://supabase.com/dashboard)
2. Select your project: `yfjyuihbmjjsyqlutjbw`
3. Navigate to **Storage** in the left sidebar
4. Click **New bucket**
5. Name it: `greeting-card-assets`
6. Set it to **Private** (not public)
7. Click **Create bucket**

### 2. Add OpenAI API Key (Required for AI Generation)

To enable AI image and text generation:

1. Get your OpenAI API key from [OpenAI Platform](https://platform.openai.com/api-keys)
2. The Edge Functions are already configured and will automatically use the `OPENAI_API_KEY` environment variable
3. The API key is securely stored in Supabase's environment

**Note:** The Edge Functions are already deployed. The OpenAI API key is automatically configured as an environment variable in Supabase.

### 3. Optional: Add Stripe Keys (For Future Payment Processing)

If you want to enable payment processing in the future:

1. Get API keys from [Stripe Dashboard](https://dashboard.stripe.com/apikeys)
2. Add to `.env` file:
   ```
   STRIPE_SECRET_KEY=sk_test_your-stripe-key
   VITE_STRIPE_PUBLIC_KEY=pk_test_your-stripe-key
   ```

## Testing the Application

### 1. Start Development Server

```bash
npm run dev
```

### 2. Create an Account

1. Visit `http://localhost:5173`
2. Click **Get Started** or **Sign Up**
3. Enter your email and password
4. You'll be automatically signed in

### 3. Create Your First Card

1. From the dashboard, click **Create New Card**
2. **Step 1:** Enter recipient details
   - Name: e.g., "Sarah"
   - Relationship: e.g., "Best Friend"
   - Occasion: Choose or enter custom
   - Additional details: Optional personalization
3. **Step 2:** Choose an art style
   - Select from 8 curated styles
   - Click **Generate Card** (note: requires OpenAI API key)
4. **Step 3:** Preview and finalize
   - Review your card
   - Click **Complete Card**

## Current Features

### Fully Functional
- ✅ User authentication (sign up, sign in, sign out)
- ✅ Dashboard with card management
- ✅ Draft card recovery ("Resume your last card")
- ✅ 3-step card creation workflow
- ✅ Art style selection (8 styles)
- ✅ Card preview interface
- ✅ Responsive mobile design

### Requires OpenAI API Key
- ⚠️ AI image generation (DALL-E 3)
- ⚠️ AI message text generation (GPT-4)
- ⚠️ Card regeneration

### Coming Soon
- 📦 PDF generation for printing
- 💳 Stripe payment integration
- 📧 Email delivery
- 🤖 AI Assistant chat interface

## Database Tables

The following tables are already created:

### `art_styles`
- 8 pre-seeded art styles
- Public read access (all authenticated users can view)
- Stores: name, description, prompt_addon, style_data

### `cards`
- User-created card designs
- RLS enabled (users can only access their own cards)
- Stores: recipient info, occasion, images, message, status

### `orders`
- Future order tracking
- RLS enabled
- Ready for payment integration

## Edge Functions

Two Supabase Edge Functions have been deployed:

### `generate-card-image`
- **URL:** `https://yfjyuihbmjjsyqlutjbw.supabase.co/functions/v1/generate-card-image`
- **Purpose:** Generate card artwork using DALL-E 3
- **Auth:** Requires JWT token
- **Parameters:**
  - `cardId`: Card UUID
  - `prompt`: Custom prompt additions
  - `stylePromptAddon`: Style-specific prompt
  - `recipientName`: Card recipient
  - `occasion`: Card occasion

### `generate-card-text`
- **URL:** `https://yfjyuihbmjjsyqlutjbw.supabase.co/functions/v1/generate-card-text`
- **Purpose:** Generate personalized messages using GPT-4
- **Auth:** Requires JWT token
- **Parameters:**
  - `cardId`: Card UUID
  - `recipientName`: Card recipient
  - `relationship`: Optional relationship
  - `occasion`: Card occasion
  - `tone`: Message tone (heartfelt, funny, formal, casual)

## Troubleshooting

### Cards not saving
- Ensure you're logged in (authentication required)
- Check browser console for errors

### AI generation not working
- Verify OpenAI API key is configured in Supabase
- Check that you have sufficient OpenAI credits
- Review Edge Function logs in Supabase Dashboard

### Storage upload errors
- Verify `greeting-card-assets` bucket exists
- Ensure bucket is set to **private**
- Check RLS policies on storage

### Authentication issues
- Clear browser cache and cookies
- Verify Supabase URL and anon key in `.env`
- Check that email confirmation is disabled in Supabase Auth settings

## Environment Variables Reference

```env
# Supabase (Required)
VITE_SUPABASE_URL=https://yfjyuihbmjjsyqlutjbw.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key

# OpenAI (Required for AI features)
OPENAI_API_KEY=sk-your-openai-api-key

# Stripe (Optional - for future use)
STRIPE_SECRET_KEY=sk_test_your-key
VITE_STRIPE_PUBLIC_KEY=pk_test_your-key
```

## Architecture Overview

```
User Browser
    ↓
React App (Vite + React Router)
    ↓
Supabase Client
    ↓
    ├─→ Supabase Auth (JWT tokens)
    ├─→ PostgreSQL Database (RLS enforced)
    ├─→ Supabase Storage (private bucket)
    └─→ Edge Functions
            ↓
        OpenAI API
            ├─→ DALL-E 3 (image generation)
            └─→ GPT-4 (text generation)
```

## Security Features

- **Row-Level Security (RLS):** All tables enforce user isolation
- **JWT Authentication:** Supabase Auth manages tokens
- **Private Storage:** Images stored securely with RLS
- **Environment Variables:** API keys never exposed to client
- **HTTPS Only:** All connections encrypted
- **CORS Configured:** Edge Functions properly secured

## Next Steps

1. **Complete Storage Setup** - Create the storage bucket
2. **Add OpenAI Key** - Enable AI generation features
3. **Test Card Creation** - Create a sample card end-to-end
4. **Customize Styles** - Add more art styles if desired
5. **Deploy to Production** - Use Vercel or similar platform

## Support & Resources

- **Supabase Docs:** https://supabase.com/docs
- **OpenAI Docs:** https://platform.openai.com/docs
- **Developer Guide:** See full PDF documentation
- **Edge Functions:** Check Supabase Dashboard → Edge Functions

---

**Ready to create beautiful AI-powered greeting cards!** 🎨✨

For questions or issues, review the main README.md or Developer Guide.