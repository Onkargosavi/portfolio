export const siteConfig = {
  brand: 'OG',
  name: 'Onkar Gosavi',
  role: 'Full-Stack Developer',
  email: 'gosavionkar52@gmail.com',
  phone: '+91 9284928512',
  location: 'Pune, Maharashtra, India',
  github: 'https://github.com/Onkargosavi',
  linkedin: 'https://linkedin.com/in/onkar-gosavii',
  logoSvg: null,
  signatureSvg: null,
  heroImage: '/images/hero-portrait.jpg',
  aboutImage: '/images/about-portrait.jpg',
  avatarImage: '/images/about-portrait.jpg',
}

export const navLinks = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#works' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
]

export const trustedLogos = [
  { name: 'Node.js', icon: 'nodejs' },
  { name: 'React', icon: 'react' },
  { name: 'MongoDB', icon: 'mongodb' },
  { name: 'Express', icon: 'express' },
  { name: 'Docker', icon: 'docker' },
  { name: 'AWS', icon: 'aws' },
]

export const works = [
  {
    id: 'softech-solutions',
    title: 'Softech Solutions',
    category: 'Full-Stack Web Platform',
    description:
      'Designed and deployed the production website for Softech Solutions and Training with secure authentication flows, REST API integrations, rate limiting, and responsive UI.',
    image: '/images/softech-website.jpg',
    theme: 'light',
    link: 'https://www.softtechsolutionsandtraining.com/',
  },
  {
    id: 'freshofarm',
    title: 'FreshoFarm',
    category: 'Full-Stack E-Commerce Platform',
    description:
      'An end-to-end fresh produce e-commerce platform with real-time inventory management, secure checkout, vendor dashboards, and an optimised delivery tracking system.',
    image: '/images/freshofarm-preview.svg',
    theme: 'dark',
    link: '#contact',
  },
  {
    id: 'ai-interview-agent',
    title: 'AI Interview Agent',
    category: 'MERN Stack & AI Platform',
    description:
      'An AI-powered mock interview platform built with MongoDB, Express, React, and Node.js featuring real-time voice/text Q&A, adaptive follow-up questions, and automated performance scoring.',
    image: '/images/ai-interview-preview.svg',
    theme: 'light',
    link: '#contact',
  },
  {
    id: 'flatsync',
    title: 'FlatSync',
    category: 'Flatmate Matching Platform · Next.js, Node.js, PostgreSQL, Socket.io, Firebase Auth',
    description:
      'Built a full-stack platform that matches flatmates using a weighted compatibility algorithm across sleep schedule, cleanliness, budget overlap and lifestyle habits, with smoking and pets as hard filters. Implemented OTP-based phone verification, report/block features and real-time chat with Socket.io.',
    image: '/images/flatsync-preview.svg',
    theme: 'dark',
    link: '#contact',
  },
  {
    id: 'nexora',
    title: 'Nexora',
    category: 'Product design',
    description:
      'Turning complex financial information into a clear, intuitive, and thoughtfully structured digital wealth experience.',
    image: 'https://framerusercontent.com/images/xZSBHa7uvOQDuIqIC2okNafq2Ak.png',
    theme: 'light',
    link: '#contact',
  },
]

export const services = [
  {
    number: '01',
    title: 'Backend Development',
    desc: 'Robust, scalable server-side systems built with Node.js and Express — REST APIs, authentication, rate limiting, middleware, and production-ready architecture.',
    tags: ['Node.js', 'Express.js', 'REST APIs'],
  },
  {
    number: '02',
    title: 'Full-Stack Web Apps',
    desc: 'End-to-end web applications with React frontends and Node.js backends, fully responsive and performance-optimised for real-world use.',
    tags: ['React.js', 'Full-Stack', 'Responsive UI'],
  },
  {
    number: '03',
    title: 'Database Design',
    desc: 'Efficient data modelling and query optimisation using MongoDB and MySQL — schema design, indexing strategies, and aggregation pipelines.',
    tags: ['MongoDB', 'MySQL', 'Data Modelling'],
  },
  {
    number: '04',
    title: 'DevOps & Deployment',
    desc: 'Containerised deployments with Docker, CI/CD pipeline configuration, and cloud hosting on AWS and VPS environments.',
    tags: ['Docker', 'AWS', 'CI/CD'],
  },
  {
    number: '05',
    title: 'API Integration',
    desc: 'Seamless third-party integrations — payment gateways (Razorpay), OAuth, SMS/email services, and webhook event handling.',
    tags: ['Razorpay', 'OAuth2', 'Webhooks'],
  },
]

export const aboutStats = [
  { value: 10, suffix: '+', label: 'Hackathons' },
  { value: 10, suffix: '+', label: 'Projects completed' },
  { value: 5, suffix: '+', label: 'Technologies mastered' },
]

export const showcaseCards = [
  {
    image: '/images/cert-hackdavengers.jpg',
    alt: 'HackDavengers 1.0 - 8HR Online Hackathon Certificate (Unstop / Devengers)',
    bg: '#120808',
  },
  {
    image: '/images/cert-google-cloud.svg',
    alt: 'Google Cloud Career Launchpad — Computing Foundations Certificate',
    link: '/certificates/arkoi4Ki.pdf',
    bg: '#ffffff',
  },
  {
    image: '/images/cert-ey-microsoft.svg',
    alt: 'EY-Microsoft AI Skills Passport Certificate of Completion',
    link: '/certificates/Certificate_401789_34_gj4zr.pdf',
    bg: '#051937',
  },
  {
    image: '/images/cert-codechef-ml.svg',
    alt: 'CodeChef Certificate — Machine Learning',
    link: '/certificates/codechef-ml.pdf',
    bg: '#ffffff',
  },
  {
    image: '/images/cert-codechef-webdev.svg',
    alt: 'CodeChef Certificate — Web development - HTML/CSS/JS',
    link: '/certificates/codechef-webdev.pdf',
    bg: '#ffffff',
  },
  {
    image: '/images/cert-sih-2026.jpg',
    alt: 'SVERI Internal Smart India Hackathon (SIH) 2026 — Runner-up Certificate',
    bg: '#f5f5f5',
  },
  {
    image: '/images/cert-anthropic-vertex.jpg',
    alt: 'Anthropic Certificate of Completion — Claude with Google Vertex AI',
    bg: '#c8d6d0',
  },
]

export const approachSteps = [
  {
    number: '01',
    title: 'Languages & Frameworks',
    desc: 'Core languages and full-stack frameworks I use to build responsive interfaces and scalable APIs.',
    tone: 'light',
    tools: ['Java', 'JavaScript', 'TypeScript', 'Node.js', 'Express.js', 'React.js', 'Redux', 'Next.js'],
  },
  {
    number: '02',
    title: 'Databases & Cloud',
    desc: 'Data stores, vector search, object storage, and CI/CD infrastructure for production workloads.',
    tone: 'dark',
    tools: ['PostgreSQL', 'MongoDB', 'Redis', 'pgvector', 'Prisma', 'AWS (S3, EC2)', 'Cloudflare R2', 'Docker', 'Jenkins', 'CI/CD'],
  },
  {
    number: '03',
    title: 'Architecture & Messaging',
    desc: 'Distributed patterns, async queues, caching, and traffic protection for resilient backends.',
    tone: 'taupe',
    tools: ['Microservices', 'RESTful API Design', 'System Design', 'OOP', 'Apache Kafka', 'RabbitMQ', 'BullMQ', 'Event-Driven', 'Caching', 'Rate Limiting'],
  },
  {
    number: '04',
    title: 'Tools, Testing & APIs',
    desc: 'Testing frameworks, API docs, query tuning, and third-party communication integrations.',
    tone: 'light',
    tools: ['Git', 'GitHub', 'Postman', 'Swagger', 'JUnit', 'Agile/Scrum', 'SQL Optimization', 'Razorpay', 'Render', 'Vercel', 'WhatsApp Cloud API', 'Instagram Graph API', 'Google Maps API', 'Resend'],
  },
]

export const testimonials = [
  {
    quote: 'Calenne brought clarity to a project that initially felt scattered. Every decision felt intentional.',
    name: 'Maya Chen',
    role: 'Founder, Aurès',
    avatar: 'https://framerusercontent.com/images/F7xKBZD13OAZS7v2lY0Dm198.png',
    link: 'https://x.com',
  },
  {
    quote: 'The process was clear, thoughtful, and easy to follow. The final website felt refined, purposeful, and completely aligned with our brand.',
    name: 'David Lee',
    role: 'Nova Studio',
    avatar: 'https://framerusercontent.com/images/p5gfAZQLBmVOah7JcAgmsazrn4.png',
    link: 'https://x.com',
  },
  {
    quote: 'Working with Calenne was seamless from start to finish. Every detail felt intentional and carefully considered. Calenne brought clarity and creativity to our brand. The result feels timeless and uniquely ours.',
    name: 'James Carter',
    role: 'Agentify',
    avatar: 'https://framerusercontent.com/images/ixWf089F3rJqChwcNUbdgfma0Y.png',
    link: 'https://x.com',
  },
  {
    quote: 'From the very beginning, the entire process felt smooth, clear, and genuinely collaborative. Professional, thoughtful, and incredibly reliable. I highly recommend working with Calenne.',
    name: 'Maya Patel',
    role: 'Identify',
    avatar: 'https://framerusercontent.com/images/F7xKBZD13OAZS7v2lY0Dm198.png',
    link: 'https://x.com',
  },
]

export const pricingTiers = [
  {
    number: '01',
    name: 'Essential',
    desc: 'For focused brand or website projects.',
    price: '$1,500',
    currency: 'USD',
    features: [
      'Up to 5 pages',
      'Responsive design',
      'Basic CMS setup',
      '2 revision rounds',
      '7–10 day delivery',
    ],
  },
  {
    number: '02',
    name: 'Signature',
    desc: 'For a signature identity and digital experience',
    price: '$2,800',
    currency: 'USD',
    features: [
      'Brand identity',
      'Up to 10 pages',
      'CMS integration',
      '3 revision rounds',
      '14–21 day delivery',
    ],
  },
]

export const faqItems = [
  {
    q: 'What technologies do you work with?',
    a: 'I specialise in Node.js, Express.js, React.js, MongoDB, MySQL, Docker, and AWS. I also work with REST APIs, OAuth2, Razorpay payment integration, and CI/CD pipelines.',
  },
  {
    q: 'Are you available for freelance projects?',
    a: 'Yes! I am currently open for freelance backend and full-stack projects. Reach out via the contact form or email me at gosavionkar52@gmail.com and I will respond within 24 hours.',
  },
  {
    q: 'What is your typical project timeline?',
    a: 'Simple API or backend services typically take 1–2 weeks. Full-stack web applications with dashboard, authentication, and integrations take 3–6 weeks depending on scope.',
  },
  {
    q: 'Do you work on existing codebases?',
    a: 'Absolutely. I am comfortable picking up existing projects, refactoring legacy code, adding new features, or fixing performance bottlenecks in live production systems.',
  },
  {
    q: 'Can you help with deployment and DevOps?',
    a: 'Yes. I set up Docker containerisation, configure NGINX, manage cloud deployments on AWS EC2/S3, and establish CI/CD pipelines using GitHub Actions.',
  },
]
