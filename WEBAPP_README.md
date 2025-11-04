# 2026 SWE College Jobs - Interactive Web Application

A modern, fast, and responsive web application for browsing 2026 Software Engineering internship and new graduate positions.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Next.js](https://img.shields.io/badge/Next.js-14-black)
![React](https://img.shields.io/badge/React-18-blue)

## Quick Start

### Deploy Now (1-Click)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/Ayushnot41/2026-SWE-College-Jobs)

### Local Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Features

- **800+ Job Listings**: Internships and new grad positions from top companies
- **Real-time Search**: Instantly search by company, position, or location
- **Smart Filters**: Filter by FAANG+, Quant, or other categories
- **Multiple Views**: Separate tabs for USA/International, Intern/New Grad
- **Responsive Design**: Works beautifully on all devices
- **Dark Mode**: Automatic theme switching
- **Lightning Fast**: Static generation for instant page loads
- **No Database Required**: Data parsed from markdown files

## Technology

- **Frontend**: React 18 with Next.js 14 (App Router)
- **Styling**: Modern CSS with CSS Variables
- **Data**: Static JSON generated from markdown
- **Hosting**: Vercel (recommended), Netlify, or any static host

## Project Structure

```
├── app/
│   ├── page.tsx        # Main application
│   ├── layout.tsx      # Root layout
│   └── globals.css     # Styles
├── scripts/
│   └── parse-jobs.js   # Data parser
├── public/data/
│   └── jobs.json       # Generated data
└── [markdown files]    # Job listings source
```

## Data Updates

Job data is automatically parsed from markdown files during build:

1. **Update markdown files** (README.md, NEW_GRAD_USA.md, etc.)
2. **Rebuild**: `npm run build`
3. **Deploy**: `vercel --prod`

The `prebuild` script automatically runs the parser before each build.

## Deployment

### Vercel (Recommended)

```bash
npm install -g vercel
vercel login
vercel --prod
```

### Netlify

```bash
npm install -g netlify-cli
npm run build
netlify deploy --prod --dir=out
```

### Other Platforms

Build and upload the `out/` directory to any static hosting service.

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed instructions.

## Configuration

### Build Settings

- **Build Command**: `npm run build`
- **Output Directory**: `out`
- **Install Command**: `npm install`
- **Node Version**: 18+

### Environment Variables

None required for basic deployment.

Optional (create `.env.local`):
```env
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

## Customization

### Change Colors

Edit `app/globals.css`:

```css
:root {
  --primary: #2563eb;
  --secondary: #10b981;
}
```

### Modify Parser

Edit `scripts/parse-jobs.js` to customize data extraction.

### Add Features

The codebase uses modern React hooks and TypeScript for easy extension.

## Performance

- **First Contentful Paint**: < 1s
- **Time to Interactive**: < 2s
- **Bundle Size**: ~90 KB (gzipped)
- **Lighthouse Score**: 95+

## Browser Support

- Chrome/Edge: Last 2 versions
- Firefox: Last 2 versions
- Safari: Last 2 versions
- Mobile: iOS 12+, Android 5+

## Troubleshooting

**Build fails?**
```bash
rm -rf node_modules .next
npm install
npm run build
```

**Jobs not showing?**
- Check `public/data/jobs.json` exists
- Verify markdown files are in correct format
- Check browser console for errors

**Styling issues?**
- Hard refresh (Ctrl+Shift+R)
- Clear browser cache

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test locally
5. Submit a pull request

## License

MIT License - See LICENSE file for details

## Links

- **GitHub**: [Source Code](https://github.com/Ayushnot41/2026-SWE-College-Jobs)
- **Discord**: [Join Community](https://discord.gg/gaJnCmTHuN)
- **Website**: [SpeedyApply](https://speedyapply.com)

## Support

- Open an [issue](https://github.com/Ayushnot41/2026-SWE-College-Jobs/issues) for bugs
- Join our [Discord](https://discord.gg/gaJnCmTHuN) for help
- Star the repo if you find it useful!

---

**Built with ❤️ using Next.js and React**
