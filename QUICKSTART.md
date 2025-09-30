# Quick Start Guide

Get your Next.js 14 CARDAGN app running in 5 minutes.

## Step 1: Install Dependencies

```bash
npm install
```

## Step 2: Configure Environment

Create `.env.local` file in the project root:

```bash
# Copy example
cp .env.example .env.local
```

Edit `.env.local` and add your credentials:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
OPENAI_API_KEY=sk-your-openai-key-here
```

### Getting Supabase Credentials

1. Go to [supabase.com](https://supabase.com)
2. Create a new project
3. Go to Settings → API
4. Copy the Project URL and anon/public key

### Getting OpenAI API Key

1. Go to [platform.openai.com](https://platform.openai.com)
2. Create an account and add credits
3. Go to API Keys
4. Create a new secret key

## Step 3: Set Up Supabase Database

Run the migration file in your Supabase SQL Editor:

```sql
-- Copy contents from:
supabase/migrations/20250930154955_create_initial_schema.sql
```

Create a storage bucket:
1. Go to Storage in Supabase dashboard
2. Create new bucket: `card-images`
3. Set it to public

## Step 4: Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Step 5: Test the App

1. **Landing Page** - Visit `/`
2. **Create Card** - Click "Create Card"
3. **Fill Details** - Add recipient info and occasion
4. **Generate Design** - Select art style and generate AI image
5. **Add Message** - Write or generate AI message
6. **View Account** - See saved cards at `/account`

## Available Commands

```bash
# Development
npm run dev          # Start dev server on localhost:3000

# Production
npm run build        # Build for production
npm start            # Start production server

# Code Quality
npm run lint         # Run ESLint
npm run typecheck    # TypeScript type checking
```

## Project Structure Overview

```
src/app/
├── page.tsx                    # Landing page (/)
├── layout.tsx                  # Root layout
├── globals.css                 # Global styles
├── create/
│   ├── details/page.tsx       # Step 1: Card details
│   ├── design/page.tsx        # Step 2: AI design
│   └── preview/page.tsx       # Step 3: Preview
├── account/page.tsx           # User dashboard
└── api/
    ├── generate-card/route.ts # DALL-E image gen
    ├── generate-text/route.ts # GPT-4 text gen
    ├── upload-b64/route.ts    # Image upload
    └── production-pdf/route.ts # PDF generation
```

## Troubleshooting

### "Missing environment variables" error
- Check that `.env.local` exists
- Verify all variables are set correctly
- Restart the dev server after changing env vars

### Supabase connection errors
- Verify your project URL and anon key
- Check that your Supabase project is running
- Ensure tables are created from migration

### OpenAI API errors
- Verify your API key is valid
- Check you have credits in your OpenAI account
- Ensure the API key starts with `sk-`

### Port 3000 already in use
```bash
# Kill the process or use a different port
npm run dev -- -p 3001
```

## Next Steps

- [ ] Customize the UI in the page components
- [ ] Add more art styles to the design page
- [ ] Implement PDF generation in `/api/production-pdf`
- [ ] Add user authentication flow
- [ ] Set up Stripe for payments
- [ ] Deploy to Vercel

## Resources

- [Next.js Docs](https://nextjs.org/docs)
- [Supabase Docs](https://supabase.com/docs)
- [OpenAI API Docs](https://platform.openai.com/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
