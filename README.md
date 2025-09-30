# CARDAGN - Next.js 14 App

AI-powered personalized greeting card creation platform built with Next.js 14, App Router, Tailwind CSS, and Supabase.

## Tech Stack

- **Framework:** Next.js 14 with App Router
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Database & Auth:** Supabase
- **AI:** OpenAI (GPT-4 & DALL-E 3)
- **Font:** next/font with Google Fonts (Inter)

## Project Structure

```
src/
├── app/
│   ├── api/                      # API Route Handlers
│   │   ├── generate-card/        # POST - Generate card images with DALL-E
│   │   ├── generate-text/        # POST - Generate card messages with GPT-4
│   │   ├── upload-b64/           # POST - Upload base64 images to Supabase
│   │   └── production-pdf/       # POST - Generate production-ready PDFs
│   ├── create/                   # Multi-step card creation wizard
│   │   ├── details/              # Step 1: Card details form
│   │   ├── design/               # Step 2: AI art generation
│   │   └── preview/              # Step 3: Message & preview
│   ├── account/                  # User dashboard & card management
│   ├── layout.tsx                # Root layout with next/font
│   ├── page.tsx                  # Landing page
│   └── globals.css               # Global styles with Tailwind
├── lib/
│   └── supabase/
│       ├── client.ts             # Client-side Supabase instance
│       ├── server.ts             # Server-side Supabase instance
│       └── types.ts              # Database types
└── components/                   # Reusable React components
```

## Routes

### Pages
- `/` - Landing page
- `/create/details` - Card creation step 1 (details)
- `/create/design` - Card creation step 2 (AI design)
- `/create/preview` - Card creation step 3 (message & preview)
- `/account` - User account & saved cards

### API Routes
- `POST /api/generate-card` - Generate card image with DALL-E
- `POST /api/generate-text` - Generate card message with GPT-4
- `POST /api/upload-b64` - Upload base64 image to Supabase Storage
- `POST /api/production-pdf` - Generate production PDF (placeholder)

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Supabase account
- OpenAI API key

### Installation

1. Clone and install dependencies:
```bash
npm install
```

2. Set up environment variables:
```bash
cp .env.example .env.local
```

3. Add your credentials to `.env.local`:
```env
NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
OPENAI_API_KEY=your-openai-api-key
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000)

## Supabase Setup

Run the migration in `supabase/migrations/20250930154955_create_initial_schema.sql` to create the required tables:

- `art_styles` - Art style templates
- `cards` - User-created cards
- `orders` - Card orders and fulfillment

Create a storage bucket named `card-images` in Supabase for image uploads.

## Key Features

### Server Components (Default)
- All pages are server components by default
- Client components explicitly marked with `'use client'`
- Better performance and SEO

### API Routes
- Server-side API handlers using Next.js Route Handlers
- OpenAI integration for image and text generation
- Supabase integration for data persistence

### Supabase Integration
- Separate client and server instances
- Cookie-based authentication with SSR support
- Type-safe database queries

### Tailwind CSS
- Utility-first styling
- Custom color variables
- Responsive design

## Development

```bash
# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run type checking
npm run typecheck

# Run linting
npm run lint
```

## Environment Variables

Required environment variables:

- `NEXT_PUBLIC_SUPABASE_URL` - Your Supabase project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` - Your Supabase anonymous key
- `OPENAI_API_KEY` - Your OpenAI API key (server-side only)

## Notes

- This is a Next.js App Router application (not Pages Router)
- Server components are used by default for better performance
- Client components are used only where interactivity is needed
- API routes use the new Route Handlers pattern
- Supabase client is configured for SSR with cookie handling