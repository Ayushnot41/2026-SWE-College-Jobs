# 🚀 Deploy Your Job Board in 5 Minutes

## Option 1: Vercel (Fastest - Recommended)

### Method A: One-Click Deploy

1. **Click this button**:

   [![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/Ayushnot41/2026-SWE-College-Jobs)

2. **Sign in** to Vercel (use GitHub account)

3. **Click "Deploy"** - That's it! Your site will be live in 60 seconds.

4. **Get your URL**: `https://your-project-name.vercel.app`

### Method B: Vercel CLI (Advanced)

```bash
# Install Vercel CLI
npm install -g vercel

# Login
vercel login

# Deploy (follow prompts)
vercel

# Deploy to production
vercel --prod
```

**Your site is now live!** Vercel will give you a URL like: `https://swe-college-jobs-xyz.vercel.app`

---

## Option 2: Netlify

### Via Dashboard (Easy)

1. Go to [netlify.com](https://netlify.com)
2. Click **"Add new site"** → **"Import an existing project"**
3. Connect your **GitHub** repository
4. Configure:
   - **Build command**: `npm run build`
   - **Publish directory**: `out`
5. Click **"Deploy site"**

Your site is live at: `https://your-site-name.netlify.app`

### Via CLI

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login
netlify login

# Build
npm run build

# Deploy
netlify deploy --prod --dir=out
```

---

## Option 3: GitHub Pages (Free)

1. **Update `next.config.js`**:

```javascript
const nextConfig = {
  output: 'export',
  basePath: '/2026-SWE-College-Jobs',
  images: { unoptimized: true }
}
module.exports = nextConfig
```

2. **Install gh-pages**:

```bash
npm install --save-dev gh-pages
```

3. **Add deploy script to `package.json`**:

```json
"scripts": {
  "deploy": "npm run build && gh-pages -d out"
}
```

4. **Deploy**:

```bash
npm run deploy
```

5. **Enable in GitHub Settings**:
   - Go to repo **Settings** → **Pages**
   - Source: **Deploy from branch**
   - Branch: **`gh-pages`** → **`/root`**
   - Click **Save**

Your site will be live at: `https://yourusername.github.io/2026-SWE-College-Jobs`

---

## Option 4: Cloudflare Pages

1. Go to [pages.cloudflare.com](https://pages.cloudflare.com)
2. Click **"Create a project"**
3. Connect your **GitHub** repository
4. Configure:
   - **Build command**: `npm run build`
   - **Build output directory**: `out`
5. Click **"Save and Deploy"**

Your site is live at: `https://your-project.pages.dev`

---

## Option 5: AWS S3 + CloudFront

```bash
# Build
npm run build

# Install AWS CLI
pip install awscli

# Configure AWS
aws configure

# Create S3 bucket
aws s3 mb s3://swe-jobs-board

# Enable static hosting
aws s3 website s3://swe-jobs-board --index-document index.html

# Upload files
aws s3 sync out/ s3://swe-jobs-board --delete

# Make public
aws s3api put-bucket-policy --bucket swe-jobs-board --policy '{
  "Version": "2012-10-17",
  "Statement": [{
    "Sid": "PublicReadGetObject",
    "Effect": "Allow",
    "Principal": "*",
    "Action": "s3:GetObject",
    "Resource": "arn:aws:s3:::swe-jobs-board/*"
  }]
}'
```

Your site: `http://swe-jobs-board.s3-website-us-east-1.amazonaws.com`

---

## Verification Checklist

After deployment, verify:

- [ ] Home page loads
- [ ] All 4 tabs work (USA Intern, USA New Grad, Intl Intern, Intl New Grad)
- [ ] Search functionality works
- [ ] Filters work (category, sort)
- [ ] "Apply" buttons open job applications
- [ ] Mobile responsive design works
- [ ] Dark mode switches automatically

---

## Custom Domain Setup

### Vercel

1. Go to your project **Settings** → **Domains**
2. Add your domain (e.g., `jobs.yourdomain.com`)
3. Update DNS records as instructed
4. Done! SSL is automatic.

### Netlify

1. Go to **Site settings** → **Domain management**
2. Click **"Add custom domain"**
3. Follow DNS configuration steps
4. SSL is automatic.

### Cloudflare Pages

1. Go to **Custom domains**
2. Click **"Set up a custom domain"**
3. Add your domain
4. Update DNS (if not already on Cloudflare)

---

## Automatic Updates (GitHub Actions)

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Vercel

on:
  push:
    branches: [main]
  schedule:
    - cron: '0 0 * * *'  # Daily updates

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3

      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'

      - name: Install dependencies
        run: npm ci

      - name: Build
        run: npm run build

      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
          vercel-args: '--prod'
```

**Get Vercel tokens**:
1. Go to [vercel.com/account/tokens](https://vercel.com/account/tokens)
2. Create a new token
3. Add as GitHub secret: `VERCEL_TOKEN`
4. Get org ID and project ID from Vercel project settings

---

## Troubleshooting

### Build fails

```bash
rm -rf node_modules .next package-lock.json
npm install
npm run build
```

### 404 errors on deployed site

- Verify `output: 'export'` is in `next.config.js`
- Check build output is set to `out/` directory

### Jobs not loading

- Verify `public/data/jobs.json` exists
- Check browser console for errors
- Ensure markdown files are present

### Slow build

- Builds take ~30 seconds normally
- Check network connection
- Try clearing build cache

---

## Support

- **Issues**: [GitHub Issues](https://github.com/Ayushnot41/2026-SWE-College-Jobs/issues)
- **Discord**: [Join Community](https://discord.gg/gaJnCmTHuN)
- **Email**: Check repository for contact info

---

## What's Next?

After deployment:

1. **Share your URL** with friends and on social media
2. **Star the repo** on GitHub
3. **Join Discord** community
4. **Contribute** by adding more jobs or features
5. **Set up analytics** (Google Analytics, Plausible, etc.)

---

**Congratulations! Your job board is now live and helping thousands of students find opportunities! 🎉**
