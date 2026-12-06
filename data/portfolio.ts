export type BrandColor = 'lime' | 'peach' | 'pink' | 'lavender';

export interface NavItem {
  label: string;
  id: string;
}

export interface EducationItem {
  number: string;
  title: string;
  institution: string;
  location: string;
  color: BrandColor;
}

export interface SkillCategory {
  number: string;
  title: string;
  subtitle: string;
  color: BrandColor;
  iconName: 'code' | 'sparkles' | 'laptop' | 'users';
  items: string[];
}

export interface ProjectItem {
  number: string;
  name: string;
  category: string;
  description: string;
  url: string;
  color: BrandColor;
  image: string | null;
  imageAlt: string;
  highlights: string[];
}

export interface AchievementCategory {
  number: string;
  title: string;
  description: string;
  color: BrandColor;
  placeholderNote: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Education', id: 'education' },
  { label: 'Skills', id: 'skills' },
  { label: 'Projects', id: 'projects' },
  { label: 'Achievements', id: 'achievements' },
  { label: 'Resume', id: 'resume' },
  { label: 'Contact', id: 'contact' },
];

export const HERO_DATA = {
  greeting: "Hello, I'm",
  name: 'Shinas P',
  intro:
    'A passionate student who loves turning curiosity into creativity and ideas into digital reality.',
  image: '/assets/hero.webp',
  imageAlt: 'Shinas P in an orange shirt and black cap',
};

export const ABOUT_DATA = {
  heading: 'About Me',
  quote:
    "I'm Muhammed Shinas P, also known as Shinas P, an aspiring AI and web developer based in Calicut, Kerala, India. Currently pursuing a Bachelor of Computer Applications at Shoolini University, I am passionate about building interactive websites, exploring artificial intelligence, and developing practical digital solutions.",
  highlights: ['AI', 'web', 'developer', 'interactive', 'websites,', 'artificial', 'intelligence,', 'practical', 'digital', 'solutions.'],
  tagline: 'Turning curiosity into clean, expressive web experiences.',
};

export const EDUCATION_DATA: EducationItem[] = [
  {
    number: '01',
    title: 'Bachelor of Computer Applications',
    institution: 'Shoolini University',
    location: 'Himachal Pradesh, India',
    color: 'lime',
  },
  {
    number: '02',
    title: 'Higher Secondary — Plus Two',
    institution: 'Ramanattukara Higher Secondary School',
    location: 'Vaidyarangadi, Kerala',
    color: 'peach',
  },
  {
    number: '03',
    title: 'Secondary Education — SSLC',
    institution: 'Al Furqan English School',
    location: 'Kerala, India',
    color: 'pink',
  },
];

export const SKILLS_DATA: SkillCategory[] = [
  {
    number: '01',
    title: 'Web Development',
    subtitle: 'Building responsive, interactive web experiences',
    color: 'lime',
    iconName: 'code',
    items: [
      'HTML & CSS',
      'JavaScript & TypeScript',
      'React',
      'Responsive web design',
      'Supabase',
      'Git & GitHub',
      'Web development fundamentals',
    ],
  },
  {
    number: '02',
    title: 'AI & Digital Tools',
    subtitle: 'Modern workflows & AI-assisted building',
    color: 'peach',
    iconName: 'sparkles',
    items: [
      'ChatGPT',
      'Google Antigravity',
      'AI-assisted coding',
      'AI-powered workflows',
    ],
  },
  {
    number: '03',
    title: 'IT & Productivity',
    subtitle: 'Core digital & office foundations',
    color: 'lavender',
    iconName: 'laptop',
    items: [
      'Microsoft Word & Excel',
      'Microsoft Office',
      'IT support fundamentals',
    ],
  },
  {
    number: '04',
    title: 'Personal Skills',
    subtitle: 'Mindset, collaboration & execution',
    color: 'pink',
    iconName: 'users',
    items: [
      'Problem-solving & creativity',
      'Communication & teamwork',
      'Adaptability & time management',
    ],
  },
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    number: '01',
    name: 'Al Marakish Library',
    category: 'Library Software',
    description:
      'Library management software designed to organize catalogs, track lending, and streamline student and admin workflows.',
    url: 'https://almarakishlibrary.vercel.app',
    color: 'lime',
    image: '/projects/al-marakish-library.png',
    imageAlt: 'Al Marakish Library web application screenshot',
    highlights: ['Catalog Management', 'Student Portal', 'Admin Workflows'],
  },
  {
    number: '02',
    name: 'Emergio Education',
    category: 'EdTech Platform',
    description:
      'Educational website crafted with clear programme discovery, modern typography, and engaging learner-focused navigation.',
    url: 'https://emergioeducation.vercel.app',
    color: 'peach',
    image: '/projects/emergio-education.png',
    imageAlt: 'Emergio Education website screenshot',
    highlights: ['Programme Discovery', 'Responsive UI', 'Modern Layout'],
  },
  {
    number: '03',
    name: 'Scoot Dash Pro',
    category: 'Analytics Dashboard',
    description:
      'Delivery, mileage, earnings, and profit tracking dashboard built for delivery partners to monitor real performance.',
    url: 'https://scootdash.vercel.app',
    color: 'pink',
    image: '/projects/scoot-dash-pro.png',
    imageAlt: 'Scoot Dash Pro dashboard website screenshot',
    highlights: ['Earnings Tracking', 'Mileage & Fuel', 'Profit Insights'],
  },
  {
    number: '04',
    name: 'Hadith Literature Festival',
    category: 'Event Platform',
    description:
      'Festival website and contribution management platform featuring event schedules, highlights, and participant coordination.',
    url: 'https://hadithliteraturefestival.vercel.app',
    color: 'lavender',
    image: '/projects/hadith-literature-festival.png',
    imageAlt: 'Hadith Literature Festival website screenshot',
    highlights: ['Festival Schedule', 'Contributions', 'Event Hub'],
  },
  {
    number: '05',
    name: 'Shipz Store',
    category: 'Campus E-Commerce',
    description:
      'Campus e-commerce platform built for quick browsing and ordering of everyday student and hostel essentials.',
    url: 'https://shipz.store',
    color: 'lime',
    image: '/projects/shipz-store.png',
    imageAlt: 'Shipz Store campus e-commerce website screenshot',
    highlights: ['Category Filtering', 'Hostel Delivery', 'Product Catalog'],
  },
  {
    number: '06',
    name: 'Ledgify',
    category: 'Finance Platform',
    description:
      'Student union and club finance management platform for transparent expense tracking, budgets, and ledger reporting.',
    url: 'https://uni-dup.vercel.app',
    color: 'peach',
    image: null,
    imageAlt: 'Ledgify student union finance management platform illustration',
    highlights: ['Transparent Ledger', 'Union Budgets', 'Expense Tracking'],
  },
];

export const ACHIEVEMENTS_DATA: AchievementCategory[] = [
  {
    number: '01',
    title: 'Technical Certificates',
    description: 'IT, AI & web development courses',
    color: 'lime',
    placeholderNote: 'Verified course credentials curated for portfolio display.',
  },
  {
    number: '02',
    title: 'Academic Achievements',
    description: 'Educational accomplishments',
    color: 'peach',
    placeholderNote: 'Academic milestones across school and university studies.',
  },
  {
    number: '03',
    title: 'Workshops & Training',
    description: 'Practical learning experiences',
    color: 'pink',
    placeholderNote: 'Hands-on sessions in modern web tools and workflows.',
  },
];

export const RESUME_DATA = {
  heading: 'My Resume',
  subheading: 'Ready to learn. Ready to build.',
  description:
    'Explore my academic background, technical skills, creative projects, and professional aspirations.',
  resumePath: '/assets/resume.pdf',
  cvPath: '/assets/cv.pdf',
};

export const THANKS_DATA = {
  heading: 'Thank You!',
  message:
    'Thank you for taking the time to explore my portfolio. This is just the beginning — I’m excited to keep learning, creating, and building.',
  image: '/assets/thanks-cutout.webp',
  imageAlt: 'Shinas P in a light green shirt with crossed arms',
};

export const CONTACT_DATA = {
  email: 'sshinasbin@gmail.com',
  whatsapp: 'https://wa.me/919847411637',
  github: 'https://github.com/shinas-p',
  linkedin: 'https://www.linkedin.com/in/muhammed-shinas-p',
  location: 'Calicut, Kerala, India',
  caption: 'DESIGNED WITH CURIOSITY. BUILT WITH PURPOSE.',
};

export const FOOTER_DATA = {
  brand: 'SHINAS P.',
  copyright: '© 2026 Muhammed Shinas P.',
  github: CONTACT_DATA.github,
  linkedin: CONTACT_DATA.linkedin,
};
