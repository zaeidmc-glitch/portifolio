# Quick Deployment Guide

## Option 1: Deploy via Vercel Dashboard (Easiest - No Node.js Required)

### Step 1: Push to GitHub

1. **Create a new repository on GitHub**
   - Go to https://github.com/new
   - Name it `dark-portfolio` (or any name you prefer)
   - Don't initialize with README, .gitignore, or license
   - Click "Create repository"

2. **Push your code to GitHub**

Run these commands in your terminal:

```bash
cd /Users/dark/Documents/portifolio
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git branch -M main
git push -u origin main
```

Replace `YOUR_USERNAME` and `YOUR_REPO_NAME` with your actual GitHub username and repository name.

### Step 2: Deploy on Vercel

1. **Go to Vercel**
   - Visit https://vercel.com
   - Sign in with your GitHub account

2. **Import Project**
   - Click "Add New..." → "Project"
   - Select your `dark-portfolio` repository
   - Click "Import"

3. **Configure Project**
   - Framework Preset: **Next.js** (auto-detected)
   - Root Directory: `./` (default)
   - Build Command: `npm run build` (default)
   - Output Directory: `.next` (default)
   - Install Command: `npm install` (default)

4. **Deploy**
   - Click "Deploy"
   - Wait 1-2 minutes for deployment
   - Your site will be live at `your-project.vercel.app`

---

## Option 2: Deploy via Vercel CLI (Requires Node.js)

### Step 1: Install Node.js

1. **Download Node.js**
   - Visit https://nodejs.org/
   - Download the LTS version for macOS
   - Install it

2. **Verify Installation**
   ```bash
   node --version
   npm --version
   ```

### Step 2: Install Dependencies

```bash
cd /Users/dark/Documents/portifolio
npm install
```

### Step 3: Install Vercel CLI

```bash
npm i -g vercel
```

### Step 4: Deploy

```bash
cd /Users/dark/Documents/portifolio
vercel
```

Follow the prompts:
- Set up and deploy? **Yes**
- Which scope? (Select your account)
- Link to existing project? **No**
- Project name? (Press Enter for default)
- Directory? (Press Enter for `./`)
- Override settings? **No**

Your site will be deployed and you'll get a URL!

---

## After Deployment

- **Custom Domain**: Add your domain in Vercel dashboard → Project Settings → Domains
- **Automatic Updates**: Every push to main branch auto-deploys
- **Environment Variables**: Add in Project Settings if needed

---

## Troubleshooting

**If build fails:**
- Make sure all dependencies are in `package.json`
- Check Vercel build logs for specific errors
- Ensure Node.js version is compatible (Vercel uses Node 18+ by default)

**If styles don't load:**
- Verify `tailwind.config.js` is correct
- Check that `globals.css` imports Tailwind directives

**Need help?**
- Check Vercel docs: https://vercel.com/docs
- View build logs in Vercel dashboard

