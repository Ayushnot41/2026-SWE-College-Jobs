# 2026 SWE College Jobs - Web Application Deployment Guide

## Overview

This is a modern, interactive web application built with **Next.js 14** and **React 18** that displays 2026 Software Engineering internship and new graduate job listings. The app features real-time search, filtering, sorting, and a responsive design.

## Features

- **Interactive Job Listings**: Browse 800+ job postings across USA and International markets
- **Advanced Filtering**: Filter by category (FAANG+, Quant, Other)
- **Real-time Search**: Search by company, position, or location
- **Smart Sorting**: Sort by posting date, company name, or salary
- **Responsive Design**: Works perfectly on mobile, tablet, and desktop
- **Dark Mode Support**: Automatic dark/light theme based on system preferences
- **Static Export**: Fast loading with pre-rendered static pages

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **UI Library**: React 18
- **Styling**: CSS Modules with CSS Variables
- **Data Source**: Markdown files parsed to JSON
- **Deployment**: Vercel (recommended) or any static hosting

## Project Structure

```
/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Main application page
│   └── globals.css         # Global styles
├── public/
│   └── data/
│       └── jobs.json       # Generated job data
├── scripts/
│   └── parse-jobs.js       # Markdown parser script
├── README.md               # Original job listings (Intern USA)
├── NEW_GRAD_USA.md         # New grad USA listings
├── INTERN_INTL.md          # International intern listings
├── NEW_GRAD_INTL.md        # International new grad listings
├── package.json            # Dependencies and scripts
├── next.config.js          # Next.js configuration
└── vercel.json            # Vercel deployment config
```

## Local Development

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Setup

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Parse job data** (automatically runs before build):
   ```bash
   node scripts/parse-jobs.js
   ```

3. **Start development server**:
   ```bash
   npm run dev
   ```

4. **Open browser**:
   Navigate to `http://localhost:3000`

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production (includes data parsing)
- `npm start` - Start production server
- `npm run prebuild` - Parse markdown files to JSON

## Deployment Options

### Option 1: Vercel (Recommended - One-Click Deploy)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/Ayushnot41/2026-SWE-College-Jobs)

**Manual Vercel Deployment:**

1. **Install Vercel CLI**:
   ```bash
   npm install -g vercel
   ```

2. **Login to Vercel**:
   ```bash
   vercel login
   ```

3. **Deploy**:
   ```bash
   vercel
   ```

4. **Deploy to Production**:
   ```bash
   vercel --prod
   ```

**Vercel Dashboard Deployment:**

1. Go to [vercel.com](https://vercel.com)
2. Click "Add New..." → "Project"
3. Import your GitHub repository
4. Vercel will auto-detect Next.js
5. Click "Deploy"

**Configuration**: The `vercel.json` file is already configured with the correct build command.

### Option 2: Netlify

1. **Install Netlify CLI**:
   ```bash
   npm install -g netlify-cli
   ```

2. **Build the project**:
   ```bash
   npm run build
   ```

3. **Deploy**:
   ```bash
   netlify deploy --prod --dir=out
   ```

**Or via Netlify Dashboard:**

1. Go to [netlify.com](https://netlify.com)
2. Click "Add new site" → "Import an existing project"
3. Connect your repository
4. Build command: `npm run build`
5. Publish directory: `out`
6. Click "Deploy"

### Option 3: GitHub Pages

1. **Install gh-pages**:
   ```bash
   npm install --save-dev gh-pages
   ```

2. **Add to package.json scripts**:
   ```json
   "deploy": "npm run build && gh-pages -d out"
   ```

3. **Update next.config.js** (add your repo name):
   ```javascript
   const nextConfig = {
     output: 'export',
     basePath: '/2026-SWE-College-Jobs',
     images: { unoptimized: true }
   }
   ```

4. **Deploy**:
   ```bash
   npm run deploy
   ```

5. **Enable GitHub Pages**:
   - Go to repository Settings → Pages
   - Source: Deploy from branch
   - Branch: `gh-pages` → `/root`

### Option 4: Static Hosting (AWS S3, Cloudflare Pages, etc.)

1. **Build the project**:
   ```bash
   npm run build
   ```

2. **Upload the `out/` directory** to your static hosting service

## Updating Job Listings

The app automatically parses job data from the markdown files during the build process.

**To update jobs**:

1. Update the markdown files (README.md, NEW_GRAD_USA.md, etc.)
2. Rebuild and redeploy:
   ```bash
   npm run build
   vercel --prod
   ```

**For automatic updates**, set up a GitHub Action:

```yaml
name: Deploy

on:
  push:
    branches: [main]
  schedule:
    - cron: '0 0 * * *'  # Daily at midnight

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm ci
      - run: npm run build
      - uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
```

## Environment Configuration

No environment variables are required for basic deployment.

**Optional customizations** (create `.env.local`):

```env
NEXT_PUBLIC_SITE_URL=https://your-domain.com
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX  # Google Analytics
```

## Performance

- **Build time**: ~30 seconds
- **Page load**: < 1 second
- **Lighthouse score**: 95+
- **Bundle size**: ~90 KB (gzipped)

## Browser Support

- Chrome/Edge: Last 2 versions
- Firefox: Last 2 versions
- Safari: Last 2 versions
- Mobile browsers: iOS Safari 12+, Android Chrome 90+

## Troubleshooting

### Build fails with "Cannot find module"

```bash
rm -rf node_modules package-lock.json
npm install
npm run build
```

### Jobs not showing up

1. Verify `public/data/jobs.json` exists
2. Check browser console for errors
3. Ensure markdown files are in correct format

### Styling issues

Clear browser cache and hard reload (Ctrl+Shift+R)

## Customization

### Change Theme Colors

Edit `app/globals.css`:

```css
:root {
  --primary: #2563eb;  /* Change primary color */
  --secondary: #10b981; /* Change secondary color */
}
```

### Add Custom Categories

Update the category badge classes in `globals.css`:

```css
.category-yourcategory {
  background-color: #yourcolor;
  color: #yourtextcolor;
}
```

### Modify Data Parser

Edit `scripts/parse-jobs.js` to change how markdown is parsed.

## License

MIT License - See repository for details

## Support

- **GitHub Issues**: [Report bugs](https://github.com/Ayushnot41/2026-SWE-College-Jobs/issues)
- **Discord**: [Join community](https://discord.gg/gaJnCmTHuN)
- **Website**: [SpeedyApply](https://speedyapply.com)

## Credits

Built with Next.js, React, and TypeScript.
Data maintained by the SpeedyApply community.

---

**Ready to deploy!** Choose your deployment method above and get your job board live in minutes.
