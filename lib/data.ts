import type {
  PersonalInfo,
  Experience,
  Project,
  Education,
  Skill,
  NavItem,
} from "./types";

// ============================================================================
// PERSONAL INFO
// ============================================================================
export const personalInfo: PersonalInfo = {
  name: "Jay Arvie C. Mendoza",
  title: "Full-stack Developer",
  tagline: "Building high-performance web applications",
  email: "jayarviecmendoza1@gmail.com",
  phone: "945-825-9670",
  location: "La Union, Philippines",
  yearsOfExperience: 4,
  about: `Full-stack developer specializing in system migrations, performance optimization, and real-time applications. 
Experienced in building and maintaining POS and ticketing platforms, shipping features under tight deadlines, and 
improving reliability and developer velocity in production environments. Currently at Mobilegroup Inc., leading 
migrations from legacy systems to modern Next.js applications, improving performance by 40% and cutting maintenance 
effort by 30%. Proven track record in Laravel/CodeIgniter/PHP backends, Flutter mobile development, and cloud deployments.`,
  socialLinks: [
    {
      name: "GitHub",
      url: "https://github.com/jampzx",
      icon: "github",
    },
    {
      name: "LinkedIn",
      url: "https://linkedin.com/in/jay-arvie",
      icon: "linkedin",
    },
    {
      name: "Email",
      url: "mailto:jayarviecmendoza1@gmail.com",
      icon: "mail",
    },
  ],
};

// ============================================================================
// NAVIGATION
// ============================================================================
export const navItems: NavItem[] = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

// ============================================================================
// SKILLS
// ============================================================================
export const skills: Skill[] = [
  // Frontend
  { name: "Next.js", category: "frontend" },
  { name: "React", category: "frontend" },
  { name: "TypeScript", category: "frontend" },
  { name: "JavaScript", category: "frontend" },
  { name: "Tailwind CSS", category: "frontend" },
  { name: "HTML/CSS", category: "frontend" },

  // Mobile
  { name: "Flutter", category: "mobile" },
  { name: "Dart", category: "mobile" },

  // Backend
  { name: "PHP", category: "backend" },
  { name: "Laravel", category: "backend" },
  { name: "CodeIgniter", category: "backend" },
  { name: "VB.NET", category: "backend" },

  // Database
  { name: "MySQL", category: "database" },
  { name: "MS SQL Server", category: "database" },
  { name: "SQLite", category: "database" },
  { name: "PostgreSQL", category: "database" },

  // DevOps & Cloud
  { name: "AWS", category: "devops" },
  { name: "Git", category: "devops" },
  { name: "CI/CD", category: "devops" },

  // Tools
  { name: "REST APIs", category: "tools" },
  { name: "Stripe", category: "tools" },
  { name: "GPS/Location Services", category: "tools" },
  { name: "CMS", category: "tools" },
  { name: "QR Code Scanning", category: "tools" },
];

export const skillCategories = {
  frontend: { label: "Frontend", color: "from-blue-500 to-cyan-500" },
  mobile: { label: "Mobile", color: "from-teal-500 to-green-500" },
  backend: { label: "Backend", color: "from-green-500 to-emerald-500" },
  database: { label: "Database", color: "from-purple-500 to-pink-500" },
  devops: { label: "DevOps & Cloud", color: "from-orange-500 to-red-500" },
  tools: { label: "Tools & Others", color: "from-gray-500 to-slate-500" },
};

// ============================================================================
// EXPERIENCE
// ============================================================================
export const experiences: Experience[] = [
  {
    id: "mobilegroup",
    company: "Mobilegroup Inc.",
    position: "Junior Full-stack Developer",
    location: "Philippines",
    startDate: "Jun 2023",
    endDate: null,
    description:
      "Building and maintaining high-traffic ticketing and POS systems, leading system migrations and feature development.",
    achievements: [
      "Revamped systems by migrating from CodeIgniter 3 to Next.js, improving page load times by ~40% and reducing maintenance effort by ~30%",
      "Refactored hardcoded logic into CMS-driven components, cutting developer intervention by ~90% for content updates",
      "Maintained and enhanced a live ticket-selling system supporting thousands of active users per event with 99.9% uptime",
      "Implemented urgent promotional features under tight deadlines, deploying updates within hours instead of days",
      "Built a custom ticket-selling system from the ground up with real-time event management, seat selection, and secure payments",
      "Developed a Flutter-based mobile app for staff to monitor venue capacity and validate tickets via QR scanning, reducing entry wait times by ~25%",
      "Managed deployments across staging and production environments with zero critical rollbacks",
    ],
    technologies: [
      "PHP",
      "CodeIgniter",
      "Laravel",
      "Next.js",
      "Flutter",
      "MySQL",
      "Git",
      "AWS",
    ],
  },
  {
    id: "universal-leaf",
    company: "Universal Leaf Philippines, Inc.",
    position: "Application Developer",
    location: "Philippines",
    startDate: "Oct 2022",
    endDate: "May 2023",
    description:
      "Developed and maintained VB.NET desktop applications and optimized database operations for internal business workflows.",
    achievements: [
      "Developed and enhanced VB.NET desktop applications, reducing manual processing time by ~30%",
      "Designed and implemented MS SQL Server stored procedures, cutting report and query execution times by ~40%",
      "Ensured data integrity and system reliability across critical business operations",
    ],
    technologies: ["VB.NET", "MS SQL Server", "Stored Procedures"],
  },
  {
    id: "freelance",
    company: "Freelance",
    position: "Full-stack Developer",
    location: "Remote",
    startDate: "Jan 2020",
    endDate: null,
    description:
      "Delivering end-to-end full-stack web and mobile solutions for diverse clients across multiple projects.",
    achievements: [
      "Designed and developed full-stack web and mobile applications using Flutter, Laravel, and Next.js from requirements to deployment",
      "Integrated REST APIs, payment gateways (Stripe), and GPS/Location services for real-world use cases",
      "Delivered reliable and scalable solutions for transactions, tracking, and data synchronization",
      "Successfully completed multiple projects including e-commerce, management systems, and mobile apps",
    ],
    technologies: [
      "Flutter",
      "Laravel",
      "Next.js",
      "REST APIs",
      "GPS/Location Services",
      "Stripe",
    ],
  },
];

// ============================================================================
// PROJECTS
// ============================================================================
export const projects: Project[] = [
  {
    id: "sfc-helps",
    title: "SFC Helps",
    description:
      "Community assistance and support management system for SFC organization. Streamlines help requests and resource distribution with real-time updates.",
    technologies: ["Next.js", "Prisma", "PostgreSQL", "Tailwind", "Vercel"],
    image:
      "https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=800&h=600&fit=crop",
    liveUrl: "https://sfc-helps.vercel.app/",
    featured: true,
  },
  {
    id: "mobile-pos",
    title: "Mobile POS System",
    description:
      "Point of Sale mobile application for small businesses. Features inventory management, sales tracking, receipt generation, and offline-first architecture.",
    technologies: ["Flutter", "Dart", "SQLite", "Laravel", "REST API"],
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=600&fit=crop",
    featured: true,
  },
  {
    id: "barber-management",
    title: "Barber Management System",
    description:
      "Complete barbershop management solution with appointment scheduling, customer management, sales tracking, and SMS notifications.",
    technologies: ["Next.js", "Prisma", "PostgreSQL", "Tailwind", "Vercel"],
    image:
      "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=800&h=600&fit=crop",
    featured: true,
  },
  {
    id: "dtr-management",
    title: "DTR Management System",
    description:
      "Daily Time Record management system for employee attendance tracking, leave management, and payroll integration with automated reporting.",
    technologies: ["Next.js", "Prisma", "PostgreSQL", "Tailwind"],
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=600&fit=crop",
    featured: true,
  },
  {
    id: "meksun-landing",
    title: "Meksun Landing Page",
    description:
      "Modern, responsive landing page for Meksun brand. Clean design with smooth animations and optimized performance for fast loading.",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
    ],
    image:
      "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&h=600&fit=crop",
    featured: true,
  },

  {
    id: "mekanigo",
    title: "Mekanigo",
    description:
      "Mobile application for automotive services connecting car owners with mechanics. Built with Flutter for cross-platform support and Laravel API backend with GPS tracking.",
    technologies: ["Flutter", "Dart", "Laravel", "PHP", "MySQL", "GPS"],
    image:
      "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=800&h=600&fit=crop",
    featured: true,
  },
  {
    id: "donite",
    title: "Donite",
    description:
      "Donation and charity platform mobile app enabling seamless giving experiences. Integrated Stripe for secure payments and real-time transaction tracking.",
    technologies: ["Flutter", "Dart", "Laravel", "Stripe", "MySQL"],
    image:
      "https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?w=800&h=600&fit=crop",
    featured: true,
  },
];

// ============================================================================
// EDUCATION
// ============================================================================
export const education: Education[] = [
  {
    institution: "Don Mariano Marcos Memorial State University - MLUC",
    degree: "Bachelor of Science",
    field: "Information Technology",
    startYear: 2018,
    endYear: 2022,
    location: "Philippines",
  },
];
