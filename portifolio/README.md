# Dark Portfolio

A modern, animated personal portfolio website built with Next.js, Tailwind CSS, and Framer Motion. Features a dark cyber-tech aesthetic with smooth animations and a fully responsive design.

## 🚀 Features

- **Modern UI/UX** with dark theme and neon accents
- **Smooth Animations** using Framer Motion
- **Fully Responsive** design for all devices
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **Optimized for Vercel** deployment

## 📋 Sections

1. **Hero Section** - Dynamic intro with animated typing effect
2. **About Me** - Personal introduction and background
3. **Skills** - Programming languages and specialized skills
4. **My Work** - Project showcase with image placeholders
5. **Contact** - Get in touch section

## 🛠️ Tech Stack

- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library

## 📦 Installation

1. **Clone the repository** (or navigate to the project directory)

```bash
cd portifolio
```

2. **Install dependencies**

```bash
npm install
# or
yarn install
# or
pnpm install
```

3. **Run the development server**

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

4. **Open your browser**

Navigate to [http://localhost:3000](http://localhost:3000) to see your portfolio.

## 🎨 Customization

### Update Personal Information

1. **About Section**: Edit `components/About.tsx` to update your bio
2. **Skills**: Modify the `skillCategories` array in `components/Skills.tsx`
3. **Projects**: Update the `projects` array in `components/Projects.tsx`
4. **Contact**: Edit `components/Contact.tsx` with your email and social links

### Add Project Images

1. Create a `public/images` directory
2. Add your project images
3. Update the `image` property in the projects array:

```typescript
{
  title: 'Project One',
  image: '/images/project1.jpg', // Add your image path
  // ...
}
```

### Customize Colors

Edit `tailwind.config.js` to modify the color scheme:

```javascript
colors: {
  neon: {
    cyan: '#00ffff',    // Change to your preferred color
    purple: '#a855f7',
    pink: '#ec4899',
    blue: '#3b82f6',
  },
}
```

## 🚀 Deployment to Vercel

### Option 1: Deploy via Vercel Dashboard (Recommended)

1. **Push your code to GitHub**

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin <your-github-repo-url>
git push -u origin main
```

2. **Go to [Vercel](https://vercel.com)**

3. **Sign in** with your GitHub account

4. **Click "New Project"**

5. **Import your repository**

6. **Configure the project**:
   - Framework Preset: **Next.js** (auto-detected)
   - Root Directory: `./` (default)
   - Build Command: `npm run build` (default)
   - Output Directory: `.next` (default)

7. **Click "Deploy"**

8. **Wait for deployment** (usually takes 1-2 minutes)

9. **Your site is live!** Vercel will provide you with a URL like `your-project.vercel.app`

### Option 2: Deploy via Vercel CLI

1. **Install Vercel CLI**

```bash
npm i -g vercel
```

2. **Login to Vercel**

```bash
vercel login
```

3. **Deploy**

```bash
vercel
```

4. **Follow the prompts**:
   - Set up and deploy? **Yes**
   - Which scope? (Select your account)
   - Link to existing project? **No**
   - Project name? (Press Enter for default)
   - Directory? (Press Enter for `./`)
   - Override settings? **No**

5. **Your site is deployed!**

### Post-Deployment

- **Custom Domain**: Add your custom domain in Vercel dashboard under Project Settings → Domains
- **Environment Variables**: Add any environment variables in Project Settings → Environment Variables
- **Automatic Deployments**: Every push to your main branch will automatically trigger a new deployment

## 📝 Build for Production

```bash
npm run build
npm start
```

## 🔧 Project Structure

```
portifolio/
├── app/
│   ├── globals.css          # Global styles
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Main page
├── components/
│   ├── AnimatedSection.tsx  # Reusable animation wrapper
│   ├── ImageHolder.tsx      # Image placeholder component
│   ├── ProjectCard.tsx      # Project card component
│   ├── Navigation.tsx       # Navigation bar
│   ├── Hero.tsx             # Hero section
│   ├── About.tsx            # About section
│   ├── Skills.tsx           # Skills section
│   ├── Projects.tsx         # Projects section
│   └── Contact.tsx          # Contact section
├── public/                  # Static assets
├── package.json
├── tailwind.config.js       # Tailwind configuration
├── tsconfig.json            # TypeScript configuration
└── next.config.js          # Next.js configuration
```

## 🎯 Next Steps

1. **Add your content**: Update all placeholder text with your actual information
2. **Add project images**: Upload screenshots/graphics to the `public/images` directory
3. **Update contact info**: Add your real email and social media links
4. **Customize colors**: Adjust the color scheme to match your style
5. **Add more projects**: Expand the projects array with your actual work
6. **Optimize images**: Use Next.js Image optimization for better performance

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Support

For issues or questions, feel free to open an issue on GitHub or contact directly.

---

**Built with ❤️ using Next.js and Tailwind CSS**

