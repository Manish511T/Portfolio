# 🚀 Professional Portfolio Website

A stunning, recruiter-attractive portfolio built with React.js, Vite, Tailwind CSS, and Framer Motion. Features interactive UI, micro-animations, and a modern design that showcases your skills and projects.

## ✨ Features

- **Interactive UI** - Smooth animations and transitions throughout
- **Micro Animations** - Engaging Framer Motion animations on hover and scroll
- **Responsive Design** - Mobile-first approach that works on all devices
- **Dark Mode** - Toggle between light and dark themes
- **Performance Optimized** - Vite for ultra-fast development and builds
- **Modern Layout** - Custom, unique design inspired by top developer portfolios
- **Reusable Components** - Clean, modular component architecture
- **SEO Friendly** - Proper meta tags and semantic HTML

## 📋 Sections

- **Hero** - Eye-catching introduction with CTA buttons
- **About** - Personal story with stats and achievements
- **Skills** - Categorized skills with proficiency levels
- **Projects** - Dynamic project cards with GitHub and live links
- **Experience** - Timeline view of professional journey
- **Contact** - Contact form and information
- **Footer** - Quick links and newsletter signup

## 🛠️ Tech Stack

- **React.js** - UI library
- **Vite** - Lightning-fast build tool
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **Lucide React** - Beautiful icon library

## 📁 Folder Structure

```
Portfolio/
├── src/
│   ├── components/          # Reusable components
│   │   ├── Button.jsx
│   │   ├── Navigation.jsx
│   │   ├── ProjectCard.jsx
│   │   ├── SkillBadge.jsx
│   │   ├── SectionHeading.jsx
│   │   ├── TimelineItem.jsx
│   │   ├── Spinner.jsx
│   │   └── FloatingElements.jsx
│   ├── sections/            # Page sections
│   │   ├── HeroSection.jsx
│   │   ├── AboutSection.jsx
│   │   ├── SkillsSection.jsx
│   │   ├── ProjectsSection.jsx
│   │   ├── ExperienceSection.jsx
│   │   ├── ContactSection.jsx
│   │   └── FooterSection.jsx
│   ├── hooks/               # Custom hooks
│   │   └── useDarkMode.js
│   ├── utils/               # Utility functions
│   │   ├── animations.js    # Framer Motion variants
│   │   └── data.js          # Portfolio content data
│   ├── assets/              # Static assets
│   ├── App.jsx              # Main app component
│   ├── main.jsx             # Entry point
│   └── index.css            # Global styles
├── public/                   # Static files
├── index.html               # HTML template
├── package.json             # Dependencies
├── vite.config.js           # Vite configuration
├── tailwind.config.js       # Tailwind configuration
├── postcss.config.js        # PostCSS configuration
└── .gitignore              # Git ignore rules
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone or navigate to the project**
```bash
cd d:\Manish\Projects\Portfolio
```

2. **Install dependencies**
```bash
npm install
```

3. **Start development server**
```bash
npm run dev
```

The portfolio will open at `http://localhost:3000`

### Building for Production

```bash
npm run build
```

This creates an optimized production build in the `dist` folder.

### Preview Production Build

```bash
npm run preview
```

## 🎨 Customization Guide

### Update Personal Information

Edit [src/utils/data.js](src/utils/data.js) to update:
- Navigation items
- Skills and expertise
- Projects portfolio
- Experience timeline
- Social links

### Modify Content

- **Hero Section**: Edit [src/sections/HeroSection.jsx](src/sections/HeroSection.jsx)
- **About Me**: Edit [src/sections/AboutSection.jsx](src/sections/AboutSection.jsx)
- **Skills**: Edit [src/sections/SkillsSection.jsx](src/sections/SkillsSection.jsx)
- **Contact Form**: Edit [src/sections/ContactSection.jsx](src/sections/ContactSection.jsx)

### Change Theme Colors

Edit [tailwind.config.js](tailwind.config.js) to customize the color scheme:

```javascript
theme: {
  extend: {
    colors: {
      primary: '#3B82F6',      // Blue
      secondary: '#1F2937',    // Dark Gray
      accent: '#8B5CF6',       // Purple
      dark: '#0F172A',         // Dark
    },
  },
}
```

### Add New Projects

Add project data to `projectsData` array in [src/utils/data.js](src/utils/data.js):

```javascript
{
  id: 5,
  title: 'Your Project Title',
  description: 'Project description...',
  tags: ['Tech1', 'Tech2', 'Tech3'],
  github: 'https://github.com/yourusername/project',
  live: 'https://project-live.com',
  image: '📊'
}
```

### Update Experience

Modify `experienceData` in [src/utils/data.js](src/utils/data.js) with your work history.

## ⚡ Performance Tips

1. **Image Optimization** - Use WebP format and compress images
2. **Code Splitting** - Framer Motion animations are optimized by default
3. **Lazy Loading** - Sections animate in as they come into view
4. **CSS Optimization** - Tailwind purges unused styles in production
5. **Smooth Scrolling** - Built-in smooth scroll behavior

## 📱 Responsive Breakpoints

- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

All components are fully responsive and tested across devices.

## 🎯 SEO Optimization

- Semantic HTML structure
- Meta tags in index.html
- Proper heading hierarchy (h1, h2, h3)
- Alt text for images (implement as needed)
- Mobile-friendly design
- Fast load times

## 🔧 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |

## 📦 Dependencies

### Production
- `react@^18.2.0` - React library
- `react-dom@^18.2.0` - React DOM
- `framer-motion@^10.16.4` - Animation library
- `lucide-react@^0.263.1` - Icon library

### Development
- `vite@^4.4.5` - Build tool
- `tailwindcss@^3.3.0` - CSS framework
- `@vitejs/plugin-react@^4.0.0` - React plugin for Vite
- `postcss@^8.4.24` - CSS post-processor
- `autoprefixer@^10.4.14` - CSS vendor prefixer

## 🌐 Deployment

### Deploy to Vercel (Recommended)

```bash
npm install -g vercel
vercel
```

### Deploy to Netlify

```bash
npm install -g netlify-cli
netlify deploy --prod --dir=dist
```

### Deploy to GitHub Pages

Update `vite.config.js`:
```javascript
export default {
  base: '/your-repo-name/',
}
```

Then build and push the `dist` folder.

## 🔐 Best Practices

1. **Update Resume Link** - Replace download link in HeroSection
2. **Add Real Contact Form** - Integrate with email service (Formspree, EmailJS, etc.)
3. **Update Social Links** - Add your actual social media URLs
4. **Add Real Images** - Replace emoji placeholders with professional images
5. **SEO Meta Tags** - Update meta description and OG tags
6. **Analytics** - Add Google Analytics or similar tracking

## 🚨 Common Issues

### Port 3000 Already in Use
```bash
# Change port in vite.config.js or use:
npm run dev -- --port 3001
```

### Dark Mode Not Working
Clear browser cache and localStorage, then refresh.

### Animations Not Smooth
Ensure hardware acceleration is enabled in your browser settings.

## 📚 Resources

- [React Documentation](https://react.dev)
- [Vite Documentation](https://vitejs.dev)
- [Tailwind CSS Documentation](https://tailwindcss.com)
- [Framer Motion Documentation](https://www.framer.com/motion)
- [Lucide Icons](https://lucide.dev)

## 💡 Tips for Recruiters Looking at Your Portfolio

1. **Keep projects up-to-date** - Add recent projects regularly
2. **Showcase your best work** - Feature projects that demonstrate your skills
3. **Include live demos** - Always provide working links to projects
4. **Add GitHub repos** - Link to clean, well-documented code
5. **Update skills regularly** - Keep the skills section current
6. **Share your story** - Make the About section personal and engaging
7. **Optimize performance** - Show you care about speed and UX

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Feel free to fork, modify, and use this portfolio template for your own projects!

## 📞 Support

For issues or questions, check the console for error messages or open an issue in the repository.

---

**Built with ❤️ by Manish Singh**

Happy coding! 🚀
"# Portfolio" 
