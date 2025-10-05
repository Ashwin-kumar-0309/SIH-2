# Next.js TypeScript Crypto Firmware Analyzer

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Environment Variables

Create a `.env.local` file:

```env
# Flask Backend API
NEXT_PUBLIC_API_URL=http://localhost:5000/api

# Clerk Authentication (get keys from https://clerk.com)
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...

# Optional: Analytics & Monitoring
NEXT_PUBLIC_SENTRY_DSN=
NEXT_PUBLIC_LOGROCKET_APP_ID=
```

### 3. Run Development Server

```bash
npm run dev
```

Visit **http://localhost:3000**

### 4. Make Sure Flask Backend is Running

The Next.js app connects to your Flask backend at `http://localhost:5000`

```bash
# In your main project directory
python flask_app.py
```

---

## Project Structure

```
nextjs-app/
├── src/
│   ├── app/                    # App Router pages
│   │   ├── layout.tsx          # Root layout
│   │   ├── page.tsx            # Landing page
│   │   └── dashboard/          # Dashboard pages (coming soon)
│   │
│   ├── components/             # React components
│   │   ├── providers.tsx       # React Query provider
│   │   └── ui/                 # Shadcn/UI components (coming soon)
│   │
│   ├── lib/                    # Utilities (coming soon)
│   ├── hooks/                  # Custom hooks (coming soon)
│   ├── store/                  # Zustand stores (coming soon)
│   └── types/                  # TypeScript types (coming soon)
│
├── public/                     # Static files
├── package.json
├── tsconfig.json
├── tailwind.config.js
└── next.config.js
```

---

## Features

✅ **Completed:**
- Next.js 14 with App Router
- TypeScript strict mode
- TailwindCSS with custom cyber theme
- Clerk authentication setup
- TanStack Query for data fetching
- Framer Motion animations
- Comprehensive global styles

🚧 **In Progress:**
- Dashboard pages
- Component library
- API integration
- State management
- Visualizations

---

## Available Scripts

```bash
# Development
npm run dev          # Start dev server at http://localhost:3000

# Production
npm run build        # Build for production
npm run start        # Start production server

# Code Quality
npm run lint         # Run ESLint
npm run type-check   # Run TypeScript type checking
```

---

## Tech Stack

- **Framework:** Next.js 14.1.0
- **Language:** TypeScript 5.3.3
- **Styling:** TailwindCSS 3.4.0
- **Animation:** Framer Motion 10.18.0
- **State:** Zustand 4.4.7
- **Data Fetching:** TanStack Query 5.17.0
- **Auth:** Clerk 4.29.0
- **Charts:** ECharts 5.4.3, Visx 3.8.0
- **i18n:** i18next 23.7.0

---

## Clerk Authentication Setup

1. Sign up at https://clerk.com
2. Create a new application
3. Copy your API keys to `.env.local`
4. Configure social login providers (optional)
5. Add redirect URLs:
   - http://localhost:3000
   - http://localhost:3000/dashboard

---

## API Integration

The Next.js app proxies requests to your Flask backend:

```typescript
// API calls automatically route to Flask
fetch('/api/analyze', {
  method: 'POST',
  body: formData,
});

// This hits: http://localhost:5000/api/analyze
```

---

## Customization

### Theme Colors

Edit `tailwind.config.js` to customize colors:

```javascript
colors: {
  'neon-blue': '#00d4ff',    // Primary accent
  'neon-green': '#00ff41',   // Success
  'neon-purple': '#b400ff',  // Secondary
  // ... more colors
}
```

### Global Styles

Edit `src/app/globals.css` for custom CSS classes:

```css
.cyber-card {
  /* Custom card styles */
}
```

---

## Deployment

### Vercel (Recommended)

```bash
npm install -g vercel
vercel
```

### Manual Deployment

```bash
npm run build
npm run start
```

---

## Troubleshooting

### TypeScript Errors

If you see import errors, ensure dependencies are installed:

```bash
npm install
```

### Port Already in Use

Change the port in `package.json`:

```json
"dev": "next dev -p 3001"
```

### Flask Connection Issues

Ensure Flask is running on port 5000 and update `.env.local` if needed.

---

## Documentation

- **Architecture:** See `NEXTJS_ARCHITECTURE.md`
- **Next.js Docs:** https://nextjs.org/docs
- **TailwindCSS:** https://tailwindcss.com/docs
- **Clerk:** https://clerk.com/docs

---

## Support

For issues or questions, refer to the main project README or contact the development team.

---

**Built with ❤️ for SIH 2024**
