# Migration from Vite to Next.js 14

## What Changed

### Build System
- ❌ **Removed:** Vite build system
- ✅ **Added:** Next.js 14 with App Router

### File Structure
- ❌ **Removed:** `index.html`, `vite.config.ts`, `src/main.tsx`
- ✅ **Added:** `src/app/` directory with route-based structure
- ✅ **Added:** `next.config.mjs` for Next.js configuration

### Routing
- ❌ **Removed:** React Router (`react-router-dom`)
- ✅ **Added:** Next.js App Router (file-system based)

### Pages Conversion
| Old (Vite) | New (Next.js) |
|------------|---------------|
| `src/pages/LandingPage.tsx` | `src/app/page.tsx` |
| `src/pages/create/DetailsPage.tsx` | `src/app/create/details/page.tsx` |
| `src/pages/create/DesignPage.tsx` | `src/app/create/design/page.tsx` |
| `src/pages/create/PreviewPage.tsx` | `src/app/create/preview/page.tsx` |
| `src/pages/DashboardPage.tsx` | `src/app/account/page.tsx` |

### API Routes
- ✅ **New:** API Route Handlers in `src/app/api/`
  - `/api/generate-card` - DALL-E image generation
  - `/api/generate-text` - GPT-4 text generation
  - `/api/upload-b64` - Base64 image upload
  - `/api/production-pdf` - PDF generation

### Supabase
- ❌ **Removed:** `src/lib/supabase.ts` (client-only)
- ✅ **Added:** Separate client/server utilities
  - `src/lib/supabase/client.ts` - Client-side (browser)
  - `src/lib/supabase/server.ts` - Server-side (API routes, Server Components)
  - `src/lib/supabase/types.ts` - Database types

### Environment Variables
- ❌ **Old:** `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`
- ✅ **New:** `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- ✅ **Added:** `OPENAI_API_KEY` (server-only)

### Components
- ✅ Server Components by default (better performance)
- ✅ Client Components marked with `'use client'` directive
- ✅ Automatic code splitting
- ✅ Streaming and Suspense support

### Styling
- ✅ Tailwind CSS (still configured)
- ✅ `globals.css` in `src/app/`
- ✅ CSS Modules support (if needed)

## Migration Checklist

- [x] Install Next.js dependencies
- [x] Create Next.js configuration files
- [x] Set up App Router structure
- [x] Convert pages to Next.js conventions
- [x] Create API route handlers
- [x] Set up Supabase SSR utilities
- [x] Update environment variables
- [x] Remove Vite-specific files
- [ ] Update `.env.local` with new variable names
- [ ] Run `npm install`
- [ ] Run `npm run dev` to test

## Key Differences to Note

### 1. Server vs Client Components
In Next.js 14, components are **Server Components by default**:
```tsx
// Server Component (default) - can fetch data directly
export default async function Page() {
  const data = await fetch('...');
  return <div>...</div>;
}

// Client Component - needs 'use client' directive
'use client';
export default function InteractivePage() {
  const [state, setState] = useState();
  return <button onClick={...}>...</button>;
}
```

### 2. Navigation
```tsx
// Old (React Router)
import { Link, useNavigate } from 'react-router-dom';

// New (Next.js)
import Link from 'next/link';
import { useRouter } from 'next/navigation'; // in client components
```

### 3. Environment Variables
```ts
// Old (Vite)
const url = import.meta.env.VITE_SUPABASE_URL;

// New (Next.js)
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
```

### 4. Data Fetching
```tsx
// Server Component (recommended)
async function Page() {
  const data = await fetch('https://...');
  return <div>{data}</div>;
}

// Client Component (when needed)
'use client';
function Page() {
  const [data, setData] = useState();
  useEffect(() => {
    fetch('https://...').then(setData);
  }, []);
  return <div>{data}</div>;
}
```

## Getting Started

1. **Install dependencies:**
```bash
npm install
```

2. **Update environment variables:**
```bash
cp .env.example .env.local
# Edit .env.local with your credentials
```

3. **Run development server:**
```bash
npm run dev
```

4. **Open browser:**
```
http://localhost:3000
```

## Benefits of Next.js

✅ **Better Performance** - Server Components reduce client-side JavaScript  
✅ **SEO Optimized** - Server-side rendering by default  
✅ **Built-in API Routes** - No separate backend needed  
✅ **Image Optimization** - Automatic with `next/image`  
✅ **Font Optimization** - Automatic with `next/font`  
✅ **Type Safety** - Better TypeScript integration  
✅ **Production Ready** - Vercel deployment, edge runtime support  

## Need Help?

- [Next.js Documentation](https://nextjs.org/docs)
- [App Router Guide](https://nextjs.org/docs/app)
- [Supabase with Next.js](https://supabase.com/docs/guides/getting-started/quickstarts/nextjs)
