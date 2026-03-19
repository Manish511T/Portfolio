# 📋 Complete Setup & Customization Guide

## Step-by-Step Installation

### 1️⃣ Prerequisites Check

Before starting, ensure you have:
- **Node.js** (v16+) - Download from https://nodejs.org/
- **npm** (comes with Node.js) - Check: `npm --version`
- **Git** (optional) - For version control

Verify installation:
```bash
node --version
npm --version
```

### 2️⃣ Navigate to Project Directory

```bash
cd d:\Manish\Projects\Portfolio
```

### 3️⃣ Install Dependencies

```bash
npm install
```

This installs all required packages:
- React & React DOM
- Framer Motion (animations)
- Tailwind CSS (styling)
- Lucide React (icons)
- Vite (build tool)
- And other dependencies

### 4️⃣ Start Development Server

```bash
npm run dev
```

Expected output:
```
  VITE v4.4.5  ready in XXX ms

  ➜  Local:   http://localhost:3000/
  ➜  press h to show help
```

The browser should automatically open to `http://localhost:3000/`

### 5️⃣ You're Running! 🎉

The portfolio is now live with hot-reload enabled. Changes to files will instantly reflect in the browser.

---

## 🎨 Customization Guide

### Update Your Information

#### Step 1: Edit Personal Data

Open `src/utils/data.js` and update:

```javascript
// Navigation items remain the same
export const navItems = [...]

// Update SKILLS
export const skillsData = [
  {
    category: 'Frontend',
    skills: ['React.js', 'JavaScript', 'TypeScript', 'Tailwind CSS', 'HTML5', 'CSS3']
  },
  // Add/remove skills as needed
]

// Update PROJECTS
export const projectsData = [
  {
    id: 1,
    title: 'Your Project Name',
    description: 'Brief description of what the project does',
    tags: ['Tech1', 'Tech2', 'Tech3'],
    github: 'https://github.com/yourprofile/your-repo',
    live: 'https://your-project-live.com',
    image: '🚀' // Use emoji or add image
  },
  // Add more projects
]

// Update EXPERIENCE
export const experienceData = [
  {
    year: '2023 - Present',
    position: 'Your Current Position',
    company: 'Company Name',
    description: 'What you do/achieved here'
  },
  // Add more positions
]

// Update SOCIAL LINKS
export const socialLinks = [
  {
    name: 'GitHub',
    url: 'https://github.com/yourprofile',
    icon: 'github'
  },
  // Update all social links
]
```

#### Step 2: Update Hero Section

Edit `src/sections/HeroSection.jsx`:

```javascript
// Line 24-26: Change your name
<h1 className="text-5xl md:text-7xl font-bold mb-4">
  <span className="text-gradient">Your First</span>
  <span className="text-gray-900 dark:text-white"> Name</span>
</h1>

// Line 30-34: Update tagline
<div className="text-xl md:text-2xl text-gray-600 dark:text-gray-400 mb-6">
  <span className="block mb-2">Your Title & Role</span>
  <motion.span
    // Your professional description
```

#### Step 3: Update About Section

Edit `src/sections/AboutSection.jsx`:

```javascript
// Update the paragraph text in the right side content
<p className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed mb-6">
  Your personal story here... I'm a passionate [role] with [experience]...
</p>

// Update the emoji/image placeholder
<div className="aspect-square rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 p-8 flex items-center justify-center">
  <div className="text-center">
    <div className="text-7xl mb-4">👨‍💻</div>
    {/* Replace emoji or add actual image */}
  </div>
</div>
```

#### Step 4: Update Meta Information

Edit `index.html`:

```html
<!-- Update page title -->
<title>Your Name - Your Title Portfolio</title>

<!-- Update meta description -->
<meta name="description" content="Your professional portfolio - brief description of who you are" />
```

### 🎨 Customize Colors & Theme

Edit `tailwind.config.js`:

```javascript
export default {
  // ... other config
  theme: {
    extend: {
      colors: {
        primary: '#3B82F6',      // Main color (blue)
        secondary: '#1F2937',    // Secondary color
        accent: '#8B5CF6',       // Accent color (purple)
        dark: '#0F172A',         // Dark background
      },
    },
  },
}
```

Common color schemes:
```javascript
// Tech Blue & Purple
primary: '#3B82F6'
accent: '#8B5CF6'

// Modern Pink & Purple
primary: '#EC4899'
accent: '#A855F7'

// Orange & Red
primary: '#F97316'
accent: '#EF4444'

// Green & Teal
primary: '#10B981'
accent: '#0D9488'
```

### 🔤 Update Fonts

Fonts are loaded from system defaults. To add custom fonts:

1. Add to `index.html`:
```html
<link href="https://fonts.googleapis.com/css2?family=Font+Name:wght@400;600;700&display=swap" rel="stylesheet">
```

2. Update `tailwind.config.js`:
```javascript
theme: {
  extend: {
    fontFamily: {
      sans: ['Font Name', 'system-ui'],
    },
  },
}
```

### 📸 Add Images & Media

#### Replace Emoji Placeholders

In project cards, change:
```javascript
// Before
image: '🛍️'

// After (local image)
image: '/images/ecommerce.png'

// Or use img tag in component
```

#### Add Avatar Image

In `AboutSection.jsx`:
```javascript
<div className="aspect-square rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 p-8">
  <img 
    src="/images/profile.jpg" 
    alt="Profile" 
    className="w-full h-full object-cover rounded-lg"
  />
</div>
```

### 🎬 Customize Animations

Edit `src/utils/animations.js` to modify animation behavior:

```javascript
// Make animations faster
transition: { duration: 0.3 } // Default is 0.5-0.6

// Make them slower
transition: { duration: 1.0 }

// Change animation style
animate: {
  y: [0, -20, 0],  // Vertical movement
  x: [0, 10, 0],   // Horizontal movement
  scale: [1, 1.1, 1],  // Scale
  rotate: [0, 360, 0],  // Rotation
}
```

---

## 🚀 Build & Deployment

### Build for Production

```bash
npm run build
```

Creates optimized files in `dist/` folder:
- Minified CSS
- Optimized JavaScript
- Compressed assets

### Test Production Build Locally

```bash
npm run preview
```

Opens production build at `http://localhost:5173/`

### Deploy to Vercel (Recommended)

1. **Install Vercel CLI**
```bash
npm install -g vercel
```

2. **Deploy**
```bash
vercel
```

3. **Follow prompts** - Select project settings

✅ Your portfolio is now live!

### Deploy to Netlify

1. **Push to GitHub** (if using Git)

2. **Connect to Netlify**
   - Go to https://netlify.com
   - Click "New site from Git"
   - Select your repository
   - Build command: `npm run build`
   - Publish directory: `dist`

3. **Deploy** - Netlify handles everything automatically

### Deploy to GitHub Pages

1. **Update vite.config.js**:
```javascript
export default {
  base: '/portfolio/',  // Replace with your repo name
}
```

2. **Build**: `npm run build`

3. **Upload dist folder** to GitHub Pages

---

## 📝 Content Sections Explained

### Hero Section
- **Purpose**: First impression, introduce yourself
- **File**: `src/sections/HeroSection.jsx`
- **Key Elements**:
  - Name and title
  - Brief tagline
  - CTA buttons
  - Social links

### About Section
- **Purpose**: Tell your story
- **File**: `src/sections/AboutSection.jsx`
- **Key Elements**:
  - Profile image
  - Personal description
  - Stats (years, projects, clients)
  - Achievements

### Skills Section
- **Purpose**: Showcase technical abilities
- **File**: `src/sections/SkillsSection.jsx`
- **Key Elements**:
  - Categorized skills
  - Skill badges
  - Proficiency bars

### Projects Section
- **Purpose**: Display portfolio work
- **File**: `src/sections/ProjectsSection.jsx`
- **Key Elements**:
  - Project cards
  - Technology tags
  - GitHub and live links
  - Project descriptions

### Experience Section
- **Purpose**: Show professional history
- **File**: `src/sections/ExperienceSection.jsx`
- **Key Elements**:
  - Timeline view
  - Job titles
  - Company names
  - Descriptions

### Contact Section
- **Purpose**: Enable communication
- **File**: `src/sections/ContactSection.jsx`
- **Key Elements**:
  - Contact form
  - Contact information
  - Social links

---

## 🔗 Connect Form to Email Service

### Option 1: Formspree (Easiest)

1. Go to https://formspree.io/
2. Create account and add your email
3. Update form action in `ContactSection.jsx`:

```javascript
<form
  action="https://formspree.io/f/YOUR_FORM_ID"
  method="POST"
  onSubmit={handleSubmit}
>
  {/* form fields */}
</form>
```

### Option 2: EmailJS

1. Go to https://www.emailjs.com/
2. Create account and set up email service
3. Install: `npm install @emailjs/browser`
4. Update `ContactSection.jsx`:

```javascript
import emailjs from '@emailjs/browser'

const handleSubmit = async (e) => {
  e.preventDefault()
  
  await emailjs.send(
    'YOUR_SERVICE_ID',
    'YOUR_TEMPLATE_ID',
    formData,
    'YOUR_PUBLIC_KEY'
  )
  
  setSubmitSuccess(true)
}
```

---

## 📊 Analytics Setup

### Google Analytics

1. Create account at https://analytics.google.com/
2. Add to `index.html`:

```html
<!-- Google tag (gtag.js) -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

Replace `G-XXXXXXXXXX` with your measurement ID.

---

## 🔍 SEO Optimization Checklist

- ✅ Update `<title>` in index.html
- ✅ Update meta description
- ✅ Add Open Graph tags for social sharing
- ✅ Add proper heading hierarchy (h1, h2, h3)
- ✅ Add alt text to images
- ✅ Ensure fast load time
- ✅ Mobile responsive design
- ✅ Add structured data/JSON-LD
- ✅ Create sitemap.xml
- ✅ Add robots.txt

---

## 🐛 Troubleshooting

### Port 3000 Already in Use

```bash
# Use different port
npm run dev -- --port 3001

# Or Windows: Kill process
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### Build Fails

```bash
# Clear cache
rm -rf node_modules package-lock.json
npm install
npm run build
```

### Dark Mode Not Working

```bash
# Clear localStorage
localStorage.clear()

# Manually set dark mode
localStorage.setItem('darkMode', 'true')
```

### Animations Janky

- Check browser console for errors
- Disable browser extensions affecting CSS
- Update GPU drivers
- Try different browser

### Images Not Loading

- Check file paths (use relative paths)
- Ensure images are in `public/` folder
- Check file permissions

---

## ✨ Tips & Best Practices

1. **Keep it Updated** - Update projects and experience regularly
2. **Mobile First** - Test on mobile before desktop
3. **Performance** - Use WebP images, compress assets
4. **Accessibility** - Add alt text, use semantic HTML
5. **Security** - Don't expose sensitive information
6. **Fast Load** - Aim for < 3 second load time
7. **Analytics** - Track visitor behavior
8. **Back-up** - Regularly commit to Git

---

## 📚 Additional Resources

- **React**: https://react.dev
- **Vite**: https://vitejs.dev
- **Tailwind**: https://tailwindcss.com
- **Framer Motion**: https://www.framer.com/motion
- **Vercel Docs**: https://vercel.com/docs

---

## 🎯 Next Steps

1. ✅ Install and run locally
2. ✅ Update personal information
3. ✅ Customize colors and fonts
4. ✅ Add your projects
5. ✅ Connect contact form
6. ✅ Add analytics
7. ✅ Deploy to production
8. ✅ Share with recruiters!

Good luck! 🚀🎉
