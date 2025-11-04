# 🏗️ Application Architecture

## System Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                        USER'S BROWSER                           │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │                  React Application                        │  │
│  │  ┌────────────┐  ┌──────────────┐  ┌──────────────┐     │  │
│  │  │   Search   │  │   Filters    │  │    Sorting   │     │  │
│  │  └────────────┘  └──────────────┘  └──────────────┘     │  │
│  │  ┌───────────────────────────────────────────────────┐   │  │
│  │  │         Interactive Job Listings Table            │   │  │
│  │  │  - 745+ positions                                 │   │  │
│  │  │  - Real-time filtering                            │   │  │
│  │  │  - Category badges                                │   │  │
│  │  │  - Apply buttons                                  │   │  │
│  │  └───────────────────────────────────────────────────┘   │  │
│  └──────────────────────────────────────────────────────────┘  │
│                           ↓                                     │
│                   Fetches: /data/jobs.json                      │
└─────────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────────┐
│                      STATIC HOSTING                             │
│                     (Vercel/Netlify/etc)                        │
│                                                                 │
│  out/                                                           │
│  ├── index.html         ← Pre-rendered HTML                    │
│  ├── data/                                                      │
│  │   └── jobs.json      ← 745 job listings (292 KB)           │
│  └── _next/             ← Optimized JS/CSS bundles            │
│      ├── static/css/    ← Styled components (~20 KB)          │
│      └── static/chunks/ ← React app chunks (~90 KB gzipped)   │
└─────────────────────────────────────────────────────────────────┘
                            ↑
                    Built from source:
                            ↓
┌─────────────────────────────────────────────────────────────────┐
│                      BUILD PROCESS                              │
│                                                                 │
│  Step 1: Parse Data                                            │
│  ┌─────────────────────────────────────────────────────┐       │
│  │  scripts/parse-jobs.js                              │       │
│  │  ├── Read markdown files                            │       │
│  │  │   • README.md (USA Internships)                  │       │
│  │  │   • NEW_GRAD_USA.md                              │       │
│  │  │   • INTERN_INTL.md                               │       │
│  │  │   • NEW_GRAD_INTL.md                             │       │
│  │  ├── Extract job data                               │       │
│  │  │   • Company, position, location                  │       │
│  │  │   • Salary, apply URL, age                       │       │
│  │  │   • Category (FAANG+, Quant, Other)              │       │
│  │  └── Output: public/data/jobs.json                  │       │
│  └─────────────────────────────────────────────────────┘       │
│                            ↓                                    │
│  Step 2: Next.js Build                                         │
│  ┌─────────────────────────────────────────────────────┐       │
│  │  next build                                          │       │
│  │  ├── Compile TypeScript → JavaScript                │       │
│  │  ├── Bundle React components                        │       │
│  │  ├── Optimize CSS                                   │       │
│  │  ├── Generate static HTML                           │       │
│  │  ├── Code splitting & tree shaking                  │       │
│  │  └── Output: out/ directory                         │       │
│  └─────────────────────────────────────────────────────┘       │
└─────────────────────────────────────────────────────────────────┘
```

## Component Architecture

```
┌───────────────────────────────────────────────────────────────┐
│                        app/layout.tsx                         │
│                     (Root Layout)                             │
│  ┌────────────────────────────────────────────────────────┐   │
│  │  • HTML structure                                      │   │
│  │  • Global metadata (SEO)                               │   │
│  │  • Font loading                                        │   │
│  │  • Global CSS injection                                │   │
│  └────────────────────────────────────────────────────────┘   │
│                            ↓                                   │
│  ┌────────────────────────────────────────────────────────┐   │
│  │                   app/page.tsx                         │   │
│  │               (Main Application)                       │   │
│  │                                                        │   │
│  │  State Management:                                     │   │
│  │  ├── jobData: Job[] (fetched from JSON)              │   │
│  │  ├── activeTab: 'intern-usa' | 'newgrad-usa' | ...   │   │
│  │  ├── searchQuery: string                              │   │
│  │  ├── categoryFilter: string                           │   │
│  │  └── sortBy: 'age' | 'company' | 'salary'            │   │
│  │                                                        │   │
│  │  Components:                                           │   │
│  │  ┌──────────────────────────────────────────────┐     │   │
│  │  │          Header + Navigation                 │     │   │
│  │  │  • Logo                                      │     │   │
│  │  │  • Tab buttons (4 tabs)                      │     │   │
│  │  │  • Sticky positioning                        │     │   │
│  │  └──────────────────────────────────────────────┘     │   │
│  │  ┌──────────────────────────────────────────────┐     │   │
│  │  │          Hero Section                        │     │   │
│  │  │  • Title & description                       │     │   │
│  │  │  • Statistics (745+ jobs, FAANG, Quant)      │     │   │
│  │  │  • Dynamic counts per tab                    │     │   │
│  │  └──────────────────────────────────────────────┘     │   │
│  │  ┌──────────────────────────────────────────────┐     │   │
│  │  │          Controls Section                    │     │   │
│  │  │  • Search input (real-time)                  │     │   │
│  │  │  • Category filter dropdown                  │     │   │
│  │  │  • Sort dropdown                             │     │   │
│  │  └──────────────────────────────────────────────┘     │   │
│  │  ┌──────────────────────────────────────────────┐     │   │
│  │  │          Job Listings Table                  │     │   │
│  │  │  • Company (with link)                       │     │   │
│  │  │  • Position                                  │     │   │
│  │  │  • Location                                  │     │   │
│  │  │  • Salary (if available)                     │     │   │
│  │  │  • Category badge                            │     │   │
│  │  │  • Age indicator                             │     │   │
│  │  │  • Apply button (external link)              │     │   │
│  │  │  • Hover effects                             │     │   │
│  │  └──────────────────────────────────────────────┘     │   │
│  │  ┌──────────────────────────────────────────────┐     │   │
│  │  │          Footer                              │     │   │
│  │  │  • Links (GitHub, SpeedyApply, Discord)      │     │   │
│  │  │  • Copyright                                 │     │   │
│  │  └──────────────────────────────────────────────┘     │   │
│  │                                                        │   │
│  │  Hooks Used:                                           │   │
│  │  • useState: Component state                           │   │
│  │  • useEffect: Data fetching                            │   │
│  │  • useMemo: Performance optimization                   │   │
│  └────────────────────────────────────────────────────────┘   │
└───────────────────────────────────────────────────────────────┘
```

## Data Flow

```
┌─────────────────────────────────────────────────────────────┐
│                    DATA LIFECYCLE                           │
└─────────────────────────────────────────────────────────────┘

1. BUILD TIME
   ┌──────────────────────────────────────────┐
   │  Markdown Files                          │
   │  • Tables with job data                  │
   │  • Company, position, location           │
   │  • Structured format                     │
   └──────────────┬───────────────────────────┘
                  ↓
   ┌──────────────────────────────────────────┐
   │  Parser (scripts/parse-jobs.js)          │
   │  • Regex extraction                      │
   │  • HTML tag removal                      │
   │  • Data structuring                      │
   └──────────────┬───────────────────────────┘
                  ↓
   ┌──────────────────────────────────────────┐
   │  JSON File (public/data/jobs.json)       │
   │  {                                       │
   │    "intern-usa": [...],                  │
   │    "newgrad-usa": [...],                 │
   │    "intern-intl": [...],                 │
   │    "newgrad-intl": [...]                 │
   │  }                                       │
   └──────────────┬───────────────────────────┘
                  ↓
   ┌──────────────────────────────────────────┐
   │  Next.js Build                           │
   │  • Copies to out/data/jobs.json          │
   │  • Bundles with static site              │
   └──────────────────────────────────────────┘

2. RUNTIME (Browser)
   ┌──────────────────────────────────────────┐
   │  Page Load                               │
   │  • Render loading state                  │
   │  • Show spinner                          │
   └──────────────┬───────────────────────────┘
                  ↓
   ┌──────────────────────────────────────────┐
   │  useEffect Hook                          │
   │  • fetch('/data/jobs.json')              │
   │  • Parse JSON response                   │
   │  • Update state: setJobData(data)        │
   └──────────────┬───────────────────────────┘
                  ↓
   ┌──────────────────────────────────────────┐
   │  State Update                            │
   │  • jobData populated                     │
   │  • Triggers re-render                    │
   └──────────────┬───────────────────────────┘
                  ↓
   ┌──────────────────────────────────────────┐
   │  useMemo Calculations                    │
   │  • Filter by search query                │
   │  • Filter by category                    │
   │  • Sort by selected field                │
   │  • Return filtered array                 │
   └──────────────┬───────────────────────────┘
                  ↓
   ┌──────────────────────────────────────────┐
   │  Render Table                            │
   │  • Map over filtered jobs                │
   │  • Create table rows                     │
   │  • Display to user                       │
   └──────────────────────────────────────────┘

3. USER INTERACTION
   ┌──────────────────────────────────────────┐
   │  User types in search box                │
   └──────────────┬───────────────────────────┘
                  ↓
   ┌──────────────────────────────────────────┐
   │  onChange → setSearchQuery(value)        │
   └──────────────┬───────────────────────────┘
                  ↓
   ┌──────────────────────────────────────────┐
   │  useMemo recalculates filtered jobs      │
   │  (instant, no API call needed)           │
   └──────────────┬───────────────────────────┘
                  ↓
   ┌──────────────────────────────────────────┐
   │  Table re-renders with new results       │
   └──────────────────────────────────────────┘
```

## Performance Optimizations

```
┌─────────────────────────────────────────────────────────────┐
│                  OPTIMIZATION STRATEGIES                     │
└─────────────────────────────────────────────────────────────┘

1. Static Site Generation (SSG)
   ├── Pre-renders HTML at build time
   ├── No server-side rendering needed
   ├── Instant page loads
   └── CDN-friendly

2. Code Splitting
   ├── Automatic by Next.js
   ├── Only loads needed JavaScript
   ├── Lazy loading of components
   └── Reduced initial bundle size

3. Memoization (useMemo)
   ├── Caches expensive calculations
   ├── Filtering logic only runs when needed
   ├── Prevents unnecessary re-renders
   └── Smooth user experience

4. CSS Optimization
   ├── CSS Variables for theming
   ├── No runtime CSS-in-JS overhead
   ├── Minified in production
   └── Critical CSS inline

5. Data Optimization
   ├── JSON over API calls
   ├── Single fetch on mount
   ├── Client-side filtering
   └── No database queries

6. Asset Optimization
   ├── Next.js automatic image optimization
   ├── JavaScript minification
   ├── CSS minification
   └── Gzip compression
```

## Technology Stack

```
┌─────────────────────────────────────────────────────────────┐
│                     TECH STACK LAYERS                        │
└─────────────────────────────────────────────────────────────┘

┌───────────────────────────────────────────┐
│          Presentation Layer               │
│  • React 18 (UI components)               │
│  • CSS Modules (styling)                  │
│  • CSS Variables (theming)                │
└─────────────────┬─────────────────────────┘
                  │
┌─────────────────┴─────────────────────────┐
│          Application Layer                │
│  • Next.js 14 (framework)                 │
│  • TypeScript (type safety)               │
│  • React Hooks (state management)         │
└─────────────────┬─────────────────────────┘
                  │
┌─────────────────┴─────────────────────────┐
│          Build Layer                      │
│  • Node.js (runtime)                      │
│  • npm (package manager)                  │
│  • Custom parser script                   │
└─────────────────┬─────────────────────────┘
                  │
┌─────────────────┴─────────────────────────┐
│          Deployment Layer                 │
│  • Vercel (hosting - recommended)         │
│  • CDN (content delivery)                 │
│  • SSL/TLS (security)                     │
└───────────────────────────────────────────┘
```

## File Dependencies

```
┌─────────────────────────────────────────────────────────────┐
│                    DEPENDENCY GRAPH                          │
└─────────────────────────────────────────────────────────────┘

package.json
├── next@14.2.0
│   └── Depends on: react, react-dom
├── react@18.3.0
│   └── Core UI library
└── typescript@5.3.3
    └── Type checking

next.config.js
└── Configures Next.js build

tsconfig.json
└── Configures TypeScript

app/layout.tsx
├── Imports: globals.css
└── Wraps: app/page.tsx

app/page.tsx
├── Imports: React hooks
├── Fetches: /data/jobs.json
└── Uses: globals.css classes

scripts/parse-jobs.js
├── Reads: *.md files
└── Writes: public/data/jobs.json

vercel.json
└── Configures Vercel deployment
```

## Deployment Flow

```
┌─────────────────────────────────────────────────────────────┐
│                   DEPLOYMENT PIPELINE                        │
└─────────────────────────────────────────────────────────────┘

Developer
    ↓
┌────────────────────┐
│  Git Push          │
│  • Commits code    │
│  • Pushes to main  │
└─────────┬──────────┘
          ↓
┌────────────────────┐
│  Vercel Webhook    │
│  • Detects push    │
│  • Triggers build  │
└─────────┬──────────┘
          ↓
┌────────────────────┐
│  Install Deps      │
│  • npm install     │
└─────────┬──────────┘
          ↓
┌────────────────────┐
│  Parse Data        │
│  • Run parser      │
│  • Generate JSON   │
└─────────┬──────────┘
          ↓
┌────────────────────┐
│  Next.js Build     │
│  • Compile TS      │
│  • Bundle assets   │
│  • Generate HTML   │
└─────────┬──────────┘
          ↓
┌────────────────────┐
│  Deploy to CDN     │
│  • Upload files    │
│  • Invalidate cache│
│  • Update DNS      │
└─────────┬──────────┘
          ↓
┌────────────────────┐
│  Live Site         │
│  • Available       │
│  • Fast globally   │
└────────────────────┘
```

## Security Model

```
┌─────────────────────────────────────────────────────────────┐
│                    SECURITY LAYERS                           │
└─────────────────────────────────────────────────────────────┘

1. Static Site
   ├── No server-side code
   ├── No database
   ├── No authentication
   └── Minimal attack surface

2. External Links
   ├── Open in new tabs (target="_blank")
   ├── rel="noopener noreferrer"
   └── Prevents tabnabbing

3. XSS Protection
   ├── React automatic escaping
   ├── No dangerouslySetInnerHTML
   └── Content Security Policy ready

4. HTTPS
   ├── Automatic on Vercel
   ├── Free SSL certificates
   └── Encrypted connections

5. No Data Collection
   ├── No cookies
   ├── No tracking
   └── Privacy-friendly
```

---

**This architecture provides a fast, secure, and maintainable web application that scales effortlessly.**
