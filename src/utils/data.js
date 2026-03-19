// Navigation menu items
export const navItems = [
  { id: 'hero', label: 'Home', href: '#hero' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'contact', label: 'Contact', href: '#contact' }
]

// Skills data with categories
export const skillsData = [
  {
    category: 'Frontend',
    skills: ['React.js', 'JavaScript', 'TypeScript', 'Tailwind CSS', 'HTML5', 'CSS3']
  },
  {
    category: 'Tools & Libraries',
    skills: ['Framer Motion', 'Next.js', 'Redux', 'Git', 'Vite', 'Webpack']
  },
  {
    category: 'Backend',
    skills: ['Node.js', 'Express', 'MongoDB', 'PostgreSQL', 'REST API', 'GraphQL']
  },
  {
    category: 'Other',
    skills: ['Web Performance', 'SEO', 'Responsive Design', 'UI/UX', 'Accessibility', 'Testing']
  }
]

// Projects data
export const projectsData = [
  {
    id: 1,
    title: 'E-Commerce Platform',
    description: 'A full-featured e-commerce platform with product filtering, cart management, and payment integration.',
    tags: ['React', 'Node.js', 'MongoDB', 'Stripe'],
    github: 'https://github.com',
    live: 'https://example.com',
    image: '🛍️'
  },
  {
    id: 2,
    title: 'Task Management App',
    description: 'Real-time collaborative task management tool with drag-and-drop functionality and team features.',
    tags: ['React', 'Firebase', 'Tailwind', 'Framer Motion'],
    github: 'https://github.com',
    live: 'https://example.com',
    image: '✓'
  },
  {
    id: 3,
    title: 'Analytics Dashboard',
    description: 'Interactive data visualization dashboard with real-time updates and custom reporting.',
    tags: ['React', 'D3.js', 'Redux', 'Node.js'],
    github: 'https://github.com',
    live: 'https://example.com',
    image: '📊'
  },
  {
    id: 4,
    title: 'Social Media App',
    description: 'Social networking platform with user profiles, messaging, and content sharing capabilities.',
    tags: ['React', 'Express', 'Socket.io', 'PostgreSQL'],
    github: 'https://github.com',
    live: 'https://example.com',
    image: '👥'
  }
]

// Experience data
export const experienceData = [
  {
    year: '2023 - Present',
    position: 'Senior Frontend Engineer',
    company: 'Tech Company Inc.',
    description: 'Leading frontend development, mentoring junior developers, and implementing modern web technologies.'
  },
  {
    year: '2021 - 2023',
    position: 'Frontend Engineer',
    company: 'Digital Solutions Ltd.',
    description: 'Developed responsive web applications, optimized performance, and improved user experience.'
  },
  {
    year: '2019 - 2021',
    position: 'Junior Frontend Developer',
    company: 'Web Design Studio',
    description: 'Built interactive web interfaces, collaborated with designers, and learned modern frameworks.'
  }
]

// Social links
export const socialLinks = [
  {
    name: 'GitHub',
    url: 'https://github.com',
    icon: 'github'
  },
  {
    name: 'LinkedIn',
    url: 'https://linkedin.com',
    icon: 'linkedin'
  },
  {
    name: 'Twitter',
    url: 'https://twitter.com',
    icon: 'twitter'
  },
  {
    name: 'Email',
    url: 'mailto:your-email@example.com',
    icon: 'mail'
  }
]
