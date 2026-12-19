export const navItems = [
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'About', href: '#about' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

export const skillGroups = [
  {
    title: 'Frontend Development',
    eyebrow: 'Interface',
    skills: ['HTML', 'CSS', 'JavaScript', 'React.js'],
  },
  {
    title: 'Backend Development',
    eyebrow: 'Logic',
    skills: ['Java', 'Spring Boot', 'Node.js'],
  },
  {
    title: 'Database Management',
    eyebrow: 'Data',
    skills: ['MySQL', 'PostgreSQL', 'Supabase'],
  },
  {
    title: 'Concepts and Tools',
    eyebrow: 'Workflow',
    skills: [
      'RESTful APIs',
      'MVC architecture',
      'API integration',
      'Git',
      'GitHub',
      'Netlify Functions',
    ],
  },
];

export const projects = [
  {
    number: '01',
    title: 'SmartPM Dashboard',
    subtitle: 'Project management dashboard',
    description:
      'A responsive React dashboard for managing projects through authentication, CRUD actions and a Kanban-style workflow.',
    problem:
      'Project work becomes hard to track when tasks, statuses and ownership are spread across separate tools.',
    contribution:
      'Built protected authentication, project CRUD, Kanban status changes, search, filtering, sorting, pagination and theme switching.',
    outcome:
      'Built and deployed a complete responsive project management dashboard on Netlify.',
    technologies: [
      'React.js',
      'React Router',
      'Vite',
      'Context API',
      'JavaScript',
      'CSS',
    ],
    features: [
      'Protected login and registration with persistent session state',
      'Kanban board with drag-and-drop status changes',
      'Project search, filters, sorting and pagination',
      'Responsive dark and light themes',
    ],
    github:
      'https://github.com/HerlanPio/smart-pm-dashboard/tree/main/smart-pm-dashboard',
    live: 'https://smart-pm-dashboard.netlify.app/',
    screenshot: '/images/smart-pm-dashboard.png',
    screenshotAlt:
      'SmartPM project dashboard showing a Kanban board, project search and status columns',
  },
  {
    number: '02',
    title: 'Blend',
    subtitle: 'Social discovery web app',
    description:
      'A responsive social app with a home feed, stories, image posts, people search, messaging and profiles. I also built privacy controls for blocking, reporting and story audiences.',
    problem:
      'People need a responsive place to discover others, share updates and control who can see their stories.',
    contribution:
      'Built the social interface and serverless backend with authentication, PostgreSQL row-level security, media storage and API tests.',
    outcome:
      'Built and deployed the complete social app on Netlify.',
    technologies: [
      'HTML',
      'CSS',
      'JavaScript',
      'Node.js',
      'Netlify Functions',
      'Supabase',
    ],
    features: [
      'Home feed, stories and image posts',
      'People search, messaging and user profiles',
      'Blocking, reporting and story audience controls',
      'Serverless functions with Supabase authentication, PostgreSQL row-level security and media storage',
      'API tests',
    ],
    github: 'https://github.com/HerlanPio/Blend',
    live: 'https://blend-web.netlify.app/',
    screenshot: '/images/blend.png',
    screenshotAlt:
      'Blend social discovery app showing stories, profile suggestions and social posts',
  },
  {
    number: '03',
    title: 'ShopMax',
    subtitle: 'E-commerce storefront',
    description:
      'A responsive e-commerce app built with React.js and Vite. It supports product browsing, category filters, search and sorting.',
    problem:
      'Shoppers need a clear way to browse products and manage a cart without losing their selections.',
    contribution:
      'Built the storefront, search and filters, then used React Context API and localStorage for cart state.',
    outcome:
      'Built and deployed the responsive storefront on Netlify.',
    technologies: ['React.js', 'Vite', 'Context API', 'CSS'],
    features: [
      'Product browsing with category filters, search and sorting',
      'Shopping cart quantity updates and totals using React Context API',
      'Cart state persisted in localStorage',
      'Deployed on Netlify',
    ],
    github: 'https://github.com/HerlanPio/ShopMax',
    live: 'https://shopmax-store.netlify.app/',
    screenshot: '/images/shopmax.png',
    screenshotAlt:
      'ShopMax storefront showing product categories, search, navigation and shopping cart',
  },
  {
    number: '04',
    title: 'Personal Portfolio',
    subtitle: 'Responsive personal website',
    description:
      'A responsive portfolio built with HTML, CSS and JavaScript to present projects and skills.',
    problem:
      'Recruiters need a quick, organized way to understand a developer’s work and skills.',
    contribution:
      'Built the responsive portfolio with mobile navigation, a typing animation and scroll-reveal interactions.',
    outcome:
      'Built and deployed the portfolio on Netlify.',
    technologies: ['HTML5', 'CSS3', 'JavaScript (ES6)'],
    features: [
      'Typing animation and mobile navigation',
      'Scroll-reveal animation using Intersection Observer',
      'Deployed on Netlify',
    ],
    github: 'https://github.com/HerlanPio/Portfolio',
    live: 'https://herlan-portfolio.netlify.app/',
    screenshot: '/images/personal-portfolio.png',
    screenshotAlt:
      'Personal portfolio homepage showing the developer introduction, projects and contact section',
  },
];

// TODO: Add verified, measurable project outcomes when available
// (for example, performance improvements or issues resolved).

export const experience = {
  role: 'Software Engineer Intern',
  company: 'Abhyaz',
  dates: 'March 2024 – April 2024',
  responsibilities: [
    'Contributed to frontend and backend tasks on real-world projects using React.js, Java, Spring Boot and MySQL.',
    'Debugged issues to help deliver working features.',
    'Used Git and GitHub for version control while collaborating with team members.',
  ],
};

export const education = {
  degree: 'Bachelor of Science in Computer Science',
  institution: 'Sri Manakula Vinayagar Engineering College, Puducherry',
  dates: 'October 2020 – October 2023',
  cgpa: '6.5',
  certification: 'Full Stack Development',
  certificationProvider: 'Greens Technologies, Chennai',
  certificationDates: 'January 2024 – April 2024',
  certificationDetails:
    'Built end-to-end web applications with React.js, Spring Boot and MySQL, with code managed in Git.',
};

export const strengths = [
  'Problem-solving mindset',
  'Willingness to learn',
  'Adaptability',
  'Team collaboration',
  'Clean coding practices',
  'Interest in full-stack development',
];
