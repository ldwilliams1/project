# Components

This directory is for shared React components used across your Next.js app.

## Usage

Create reusable components here that can be imported into your pages and layouts.

### Example Structure

```
components/
├── ui/
│   ├── Button.tsx
│   ├── Card.tsx
│   └── Input.tsx
├── layout/
│   ├── Header.tsx
│   ├── Footer.tsx
│   └── Sidebar.tsx
└── features/
    ├── CardPreview.tsx
    └── StyleSelector.tsx
```

### Creating a Component

```tsx
// components/ui/Button.tsx
export function Button({ children, onClick }: { children: React.ReactNode; onClick?: () => void }) {
  return (
    <button 
      onClick={onClick}
      className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
    >
      {children}
    </button>
  );
}
```

### Using a Component

```tsx
// app/page.tsx
import { Button } from '@/components/ui/Button';

export default function Page() {
  return <Button>Click me</Button>;
}
```

## Server vs Client Components

- **Server Components** (default): Can be async, fetch data, no hooks
- **Client Components**: Add `'use client'` at top, can use useState, useEffect, etc.

```tsx
// Client Component Example
'use client';

import { useState } from 'react';

export function Counter() {
  const [count, setCount] = useState(0);
  return <button onClick={() => setCount(count + 1)}>{count}</button>;
}
```
