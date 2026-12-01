# Ismail Budak - Portfolio Website

Modern and interactive portfolio website showcasing my projects, skills, and experience as a Full-Stack Developer & Data Analyst.

## 🚀 Features

- **Modern & Responsive Design**: Perfect appearance on all devices
- **Smooth Animations**: Fluid transitions with GSAP and Lenis
- **Project Showcase**: Project display with detailed descriptions
- **Skills Visualization**: Categorized skill levels
- **Contact Form**: Working contact form with Formspree integration
- **Multi-language Support**: English and Turkish language support
- **Custom Cursor**: Custom cursor effect on desktop devices

## 🛠️ Tech Stack

### Frontend
- **React 19** - UI framework
- **TypeScript** - Type-safe development
- **Vite** - Build tool and dev server

### Styling & UI
- **Tailwind CSS 4** - Utility-first CSS framework
- **Lucide React** - Modern icon library

### Animations
- **GSAP** - Animation library (lazy-loaded, shared via `src/lib/gsap.ts`)
- **Lenis** - Smooth scroll library

### Other
- **Formspree** - Form submission service
- **Vercel Analytics** - Analytics tracking

## 📦 Installation

### Requirements

- **Node.js**: >= 18.0.0 (recommended: 18.x or 20.x)
- **npm**: >= 9.0.0 (comes with Node.js) or **yarn**: >= 1.22.0
- **Git**: For cloning the repository

> 💡 **Tip**: If you use `nvm`, you can run `nvm use` to automatically switch to the correct Node.js version specified in `.nvmrc`.

### Steps

1. **Clone the repository**
```bash
git clone https://github.com/smilebudak/ismail-portfolio.git
cd ismail-portfolio
```

2. **Install dependencies**
```bash
npm install
```

3. **Start development server**
```bash
npm run dev
```

4. **Open in browser**
```
http://localhost:5173
```

## 🎨 Customization

All personal information is stored in `src/data/resume.ts`. You can add your own information by editing this file:

- **Personal Information**: Name, email, location, social media links
- **Education**: School, degree, graduation date, GPA
- **Work Experience**: Role, company, period, descriptions
- **Projects**: Title, description, technologies, links
- **Skills**: Skill name, level, category
- **Resume link**: `personal.resumeUrl` (used by the "Resume" button in the hero)

UI text lives in `src/i18n/en.ts` and `src/i18n/tr.ts`. Both files must contain the same keys (TypeScript enforces this).

### Profile photo

The hero uses `public/images/ismail-320.webp` and `public/images/ismail-640.webp`. To replace the photo, crop a square from the original and regenerate both sizes, e.g. (`-crop x y width height`):

```bash
cwebp -q 82 -crop 130 320 520 520 -resize 640 640 photo.jpg -o public/images/ismail-640.webp
cwebp -q 82 -crop 130 320 520 520 -resize 320 320 photo.jpg -o public/images/ismail-320.webp
```

Avoid committing full-resolution originals to `public/`: everything in that folder is served as-is.

### Formspree Endpoint

You need to use your own Formspree endpoint for the contact form:

1. Create a [Formspree](https://formspree.io/) account
2. Create a new form
3. Update the endpoint in `src/components/sections/Contact.tsx`:
```typescript
const response = await fetch("https://formspree.io/f/YOUR_ENDPOINT", {
```

## 📜 Scripts

```bash
# Start development server
npm run dev

# Create production build
npm run build

# Preview build
npm run preview

# Linting
npm run lint
```

## 📁 Project Structure

```
ismail-portfolio/
├── src/
│   ├── components/
│   │   ├── layout/          # MainLayout (navbar + smooth scroll), Footer
│   │   ├── sections/        # Page sections (Hero, About, Skills, Projects, Experience, Contact)
│   │   └── ui/              # Navbar, CustomCursor, ScrambleText, ScrollProgress, BackToTop
│   ├── contexts/            # LanguageProvider + context object
│   ├── data/                # resume.ts – all personal content and links
│   ├── hooks/               # useLanguage, useGsap, useScrollFrame
│   ├── i18n/                # en.ts / tr.ts translation dictionaries
│   ├── lib/                 # gsap loader, scroll helpers (Lenis), media-query helpers
│   ├── types/               # TypeScript type definitions
│   └── App.tsx              # Page composition
├── public/images/           # Optimized WebP profile photos
└── package.json
```

## 🌐 Deployment

### Vercel (Recommended)

1. Connect your GitHub repository to Vercel
2. Automatic deployment will be performed
3. Vercel Analytics works automatically

### Other Platforms

```bash
# Create build
npm run build

# dist/ folder is ready for production
```

## 📝 License

This project is for personal use.

## 🔗 Links

- **GitHub**: [@smilebudak](https://github.com/smilebudak)
- **Portfolio**: [Live Site](https://your-portfolio-url.com)

## 👨‍💻 Developer

**Ismail Budak**
- Full-Stack Developer & Data Analyst
- Sam Houston State University - Computer Science

---

⭐ If you liked this project, don't forget to give it a star!
