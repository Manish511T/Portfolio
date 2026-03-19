# 🗂️ Project Structure & File Guide

## Complete Folder Structure

```
Portfolio/
│
├── 📄 index.html                 # HTML entry point
├── 📄 package.json               # Project dependencies & scripts
├── 📄 vite.config.js             # Vite configuration
├── 📄 tailwind.config.js         # Tailwind CSS theme configuration
├── 📄 postcss.config.js          # PostCSS plugins configuration
├── 📄 .eslintrc.json             # ESLint rules for code quality
├── 📄 .gitignore                 # Git ignore rules
├── 📄 README.md                  # Project documentation
├── 📄 SETUP_GUIDE.md             # Step-by-step setup guide
├── 📄 STRUCTURE.md               # This file
│
├── 📁 src/                       # Source code
│   │
│   ├── 📄 main.jsx               # React app entry point
│   ├── 📄 App.jsx                # Main App component (orchestrator)
│   ├── 📄 index.css              # Global styles & Tailwind
│   │
│   ├── 📁 components/            # Reusable UI components
│   │   ├── 📄 Button.jsx         # CTA button with variants
│   │   ├── 📄 Navigation.jsx     # Navbar with dark mode toggle
│   │   ├── 📄 SectionHeading.jsx # Section title with animation
│   │   ├── 📄 ProjectCard.jsx    # Project portfolio card
│   │   ├── 📄 SkillBadge.jsx     # Skill tag component
│   │   ├── 📄 TimelineItem.jsx   # Experience timeline item
│   │   ├── 📄 Spinner.jsx        # Loading spinner
│   │   └── 📄 FloatingElements.jsx # Background animation
│   │
│   ├── 📁 sections/              # Page sections (full width)
│   │   ├── 📄 HeroSection.jsx    # Hero/landing section
│   │   ├── 📄 AboutSection.jsx   # About me section
│   │   ├── 📄 SkillsSection.jsx  # Skills showcase
│   │   ├── 📄 ProjectsSection.jsx # Projects portfolio
│   │   ├── 📄 ExperienceSection.jsx # Work history timeline
│   │   ├── 📄 ContactSection.jsx # Contact form & info
│   │   └── 📄 FooterSection.jsx  # Footer with links
│   │
│   ├── 📁 hooks/                 # Custom React hooks
│   │   └── 📄 useDarkMode.js     # Dark mode toggle hook
│   │
│   ├── 📁 utils/                 # Utility functions
│   │   ├── 📄 animations.js      # Framer Motion variants
│   │   └── 📄 data.js            # Portfolio content & data
│   │
│   └── 📁 assets/                # Static assets
│       └── 📁 icons/             # Icon assets (if needed)
│
├── 📁 public/                    # Static files (served as-is)
│   └── (Add images, favicon, etc here)
│
└── 📁 dist/                      # Built files (auto-generated)
    └── (Generated after npm run build)
```

## File Descriptions & Purposes

### 🎯 Configuration Files

| File | Purpose |
|------|---------|
| `vite.config.js` | Build tool configuration, port, plugins |
| `tailwind.config.js` | Theme colors, fonts, animations, breakpoints |
| `postcss.config.js` | CSS processing pipeline |
| `.eslintrc.json` | Code quality and style rules |
| `index.html` | HTML template, meta tags, title |
| `package.json` | Dependencies, scripts, project metadata |

### 🎨 Component Files

| File | Responsible For |
|------|-----------------|
| `Button.jsx` | Primary, secondary, outline button variants |
| `Navigation.jsx` | Top navbar, mobile menu, dark mode toggle |
| `SectionHeading.jsx` | Animated section titles with decorative line |
| `ProjectCard.jsx` | Individual project display with links |
| `SkillBadge.jsx` | Skill tag with hover effects |
| `TimelineItem.jsx` | Experience timeline entry |
| `Spinner.jsx` | Loading animation |
| `FloatingElements.jsx` | Background animated blobs |

### 📄 Section Files

| File | Content |
|------|---------|
| `HeroSection.jsx` | Name, title, CTA buttons, scroll indicator |
| `AboutSection.jsx` | Story, stats, profile image |
| `SkillsSection.jsx` | Skills grid, proficiency bars |
| `ProjectsSection.jsx` | Project cards grid, view more button |
| `ExperienceSection.jsx` | Work timeline, positions |
| `ContactSection.jsx` | Contact form, contact info |
| `FooterSection.jsx` | Footer links, copyright, newsletter |

### 🔧 Utility Files

| File | Contains |
|------|----------|
| `animations.js` | Reusable Framer Motion variants |
| `data.js` | All portfolio content (skills, projects, etc.) |
| `useDarkMode.js` | Dark mode toggle logic |

---

## 📊 Dependencies Map

```
┌─────────────────────────────────────────┐
│         React Application               │
│         (App.jsx)                       │
└────────────┬────────────────────────────┘
             │
    ┌────────┴────────┐
    │                 │
    ▼                 ▼
Components         Sections
    │                 │
    ├── Button    ├── Hero
    ├── Nav       ├── About
    ├── Cards     ├── Skills
    ├── Timeline  ├── Projects
    ├── Spinner   ├── Experience
    └── Float     ├── Contact
                  └── Footer
    
    ┌─────────────────────────┐
    │   External Libraries    │
    ├─────────────────────────┤
    │ Framer Motion (animation)
    │ Tailwind CSS (styling)
    │ Lucide React (icons)
    └─────────────────────────┘
```

---

## 🔄 Component Relationships

### Component Hierarchy

```
App (Main Orchestrator)
├── Navigation
│   └── Lucide Icons
├── HeroSection
│   └── Button
│   └── Motion animations
├── AboutSection
│   └── SectionHeading
│   └── Motion animations
├── SkillsSection
│   ├── SectionHeading
│   └── SkillBadge (multiple)
├── ProjectsSection
│   ├── SectionHeading
│   └── ProjectCard (multiple)
├── ExperienceSection
│   ├── SectionHeading
│   └── TimelineItem (multiple)
├── ContactSection
│   ├── SectionHeading
│   ├── Button
│   └── Spinner
├── FooterSection
└── ScrollToTopButton
```

---

## 💾 Data Flow

```
src/utils/data.js (Central Data Store)
│
├─► navItems ──► Navigation component
├─► skillsData ──► SkillsSection ──► SkillBadge components
├─► projectsData ──► ProjectsSection ──► ProjectCard components
├─► experienceData ──► ExperienceSection ──► TimelineItem components
└─► socialLinks ──► Navigation & Footer & HeroSection
```

---

## 📝 Editing Quick Reference

### To Update Content:
1. **Skills** → Edit `src/utils/data.js` → `skillsData`
2. **Projects** → Edit `src/utils/data.js` → `projectsData`
3. **Experience** → Edit `src/utils/data.js` → `experienceData`
4. **Navigation** → Edit `src/utils/data.js` → `navItems`
5. **Name/Title** → Edit `src/sections/HeroSection.jsx`
6. **About Text** → Edit `src/sections/AboutSection.jsx`
7. **Colors** → Edit `tailwind.config.js` → `colors`
8. **Animations** → Edit `src/utils/animations.js`

### To Add New Section:
1. Create `src/sections/NewSection.jsx`
2. Import in `src/App.jsx`
3. Add to main content area
4. Update navigation if needed in `src/utils/data.js`

### To Add New Component:
1. Create `src/components/NewComponent.jsx`
2. Import where needed
3. Add props and documentation
4. Update related sections

---

## 🎨 Styling Architecture

```
Global Styles (index.css)
│
├── @tailwind directives (base, components, utilities)
├── Custom CSS variables
├── Utility classes (.text-gradient, .glass-effect, .nav-link, .btn-gradient, .card-hover)
└── Animations (@keyframes)
    │
    └── Applied via Tailwind classes in JSX
```

## 🔌 Plugin System

```
Vite
├── @vitejs/plugin-react (for JSX support)
└── React Fast Refresh (auto-reload)

PostCSS
├── Tailwind CSS (utility styles)
└── Autoprefixer (browser compatibility)
```

---

## 📱 Responsive Design Breakpoints

```
Mobile First Approach:
└── Default: mobile (< 640px)
└── sm: 640px
└── md: 1024px (tablets & small laptops)
└── lg: 1280px (desktops)
└── xl: 1536px (large screens)
```

All components use `md:` prefix for tablet/desktop changes.

---

## 🚀 Build Process

```
Source Files (src/)
    ↓
Vite Build Tool
    ├── Bundles JavaScript
    ├── Processes CSS (Tailwind + PostCSS)
    ├── Optimizes assets
    └── Minifies code
    ↓
dist/ Folder (Production Ready)
```

---

## 📦 Bundle Information

- **Main Bundle**: ~150KB (gzipped ~50KB)
- **Framer Motion**: Added animation capabilities
- **Tailwind CSS**: Tree-shaken in production
- **Lucide Icons**: SVG icons only when imported

---

## 🔐 Best Practices

### Component Organization
- ✅ One component per file
- ✅ Reusable components in `components/` folder
- ✅ Section-specific components stay with sections
- ✅ Clear, descriptive filenames

### Code Quality
- ✅ JSDoc comments for functions
- ✅ Meaningful variable names
- ✅ Proper prop types documentation
- ✅ Atomic design principles

### Performance
- ✅ Lazy animations with `whileInView`
- ✅ No unnecessary re-renders
- ✅ Optimized image usage
- ✅ CSS-in-JS minimization

---

## 🔍 Finding and Modifying Content

### Quick Search Path

**"Where should I change...?"**

| What to Change | File Path | Line Area |
|---|---|---|
| Your name | `src/sections/HeroSection.jsx` | ~24-26 |
| Your bio | `src/sections/AboutSection.jsx` | ~60+ |
| Your skills | `src/utils/data.js` | ~13-32 |
| Your projects | `src/utils/data.js` | ~35-70 |
| Your experience | `src/utils/data.js` | ~73-90 |
| Colors | `tailwind.config.js` | ~3-10 |
| Navigation links | `src/utils/data.js` | ~1-12 |
| Contact form | `src/sections/ContactSection.jsx` | ~80-150 |

---

## 🎯 Common Tasks

### Add a New Project
1. Open `src/utils/data.js`
2. Add to `projectsData` array
3. Save & hot-reload applies

### Add Dark Mode to Component
- Already built-in! Use `dark:` Tailwind class

### Add Animation to Element
1. Import motion from `framer-motion`
2. Use variants from `src/utils/animations.js`
3. Wrap component with `<motion.*>` element

### Deploy to Production
1. Run `npm run build`
2. Deploy `dist/` folder to hosting
3. Set environment if needed

---

✨ **That's it!** You now understand the complete structure.

Need help? Check README.md or SETUP_GUIDE.md!
