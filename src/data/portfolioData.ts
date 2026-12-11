import profileImg from "@/assets/imgs/profile-pic (2).png";
import reactIcon from "@/assets/imgs/react.svg";
import vueIcon from "@/assets/imgs/Vue.svg";
import typescriptIcon from "@/assets/imgs/typescript-icon.svg";
import jsIcon from "@/assets/imgs/javascript.svg";
import htmlIcon from "@/assets/imgs/html5.svg";
import cssIcon from "@/assets/imgs/css3.svg";
import reduxIcon from "@/assets/imgs/redux-original.svg";
import viteIcon from "@/assets/imgs/brand-vite.svg";
import tailwindIcon from "@/assets/imgs/tailwind-css.svg";
import materialUiIcon from "@/assets/imgs/material-ui.svg";
import nodejsIcon from "@/assets/imgs/nodejs.svg";
import expressIcon from "@/assets/imgs/express.svg";
import socketIoIcon from "@/assets/imgs/socket-io.svg";
import jwtIcon from "@/assets/imgs/jwt-3.svg";
import mysqlIcon from "@/assets/imgs/mysql-original-wordmark.svg";
import mongodbIcon from "@/assets/imgs/mongodb-original-wordmark.svg";
import githubIcon from "@/assets/imgs/github.svg";
import cppIcon from "@/assets/imgs/c-plusplus.svg";

// Crisp inline SVG data URIs for modern ecosystem tools not in src/assets/imgs
const svgDataUri = (svg: string) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;

const nextjsIcon = svgDataUri(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128"><circle cx="64" cy="64" r="60" fill="#111827" stroke="#38BDF8" stroke-width="4"/><path d="M44 88V40h8.5l39 58.2-6.8 4.4L49.5 50.2V88H44zm33.5-48h6.5v34l-6.5-9.8V40z" fill="#FFFFFF"/></svg>`
);

const piniaIcon = svgDataUri(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128"><path d="M56 16c4 10 12 18 22 22-10 2-18 8-22 16-4-8-12-14-22-16 10-4 18-12 22-22z" fill="#52CE63"/><ellipse cx="64" cy="80" rx="28" ry="34" fill="#FFD859"/><circle cx="54" cy="76" r="3.5" fill="#1E293B"/><circle cx="74" cy="76" r="3.5" fill="#1E293B"/><path d="M58 86c3.5 3.5 8.5 3.5 12 0" stroke="#1E293B" stroke-width="3" stroke-linecap="round" fill="none"/></svg>`
);

const tanstackIcon = svgDataUri(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128"><rect x="12" y="12" width="104" height="104" rx="26" fill="#FF4154"/><path d="M36 44h56v10H70v36H58V54H36V44z" fill="#FFFFFF"/><circle cx="92" cy="84" r="8" fill="#FFD166"/></svg>`
);

const shadcnIcon = svgDataUri(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128"><rect x="12" y="12" width="104" height="104" rx="24" fill="#0F172A" stroke="#334155" stroke-width="4"/><path d="M84 44L44 84M92 68L68 92" stroke="#F8FAFC" stroke-width="8" stroke-linecap="round"/></svg>`
);

const zodIcon = svgDataUri(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128"><polygon points="64,12 114,44 96,112 32,112 14,44" fill="#3068B7"/><path d="M44 48h40L50 84h36" stroke="#FFFFFF" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>`
);

const rhfIcon = svgDataUri(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128"><rect x="12" y="12" width="104" height="104" rx="24" fill="#EC5990"/><rect x="34" y="38" width="60" height="10" rx="5" fill="#FFFFFF"/><rect x="34" y="58" width="44" height="10" rx="5" fill="#FFFFFF"/><rect x="34" y="78" width="52" height="10" rx="5" fill="#FFE4EE"/></svg>`
);

const webrtcIcon = svgDataUri(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128"><circle cx="64" cy="40" r="16" fill="#06B6D4"/><circle cx="36" cy="86" r="16" fill="#6366F1"/><circle cx="92" cy="86" r="16" fill="#10B981"/><path d="M54 52L43 72M74 52l11 20M52 86h24" stroke="#94A3B8" stroke-width="6" stroke-linecap="round"/></svg>`
);

const antdIcon = svgDataUri(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128"><path d="M64 14l46 46-46 54L18 60 64 14z" fill="#1677FF"/><circle cx="64" cy="62" r="16" fill="#FFFFFF"/></svg>`
);

const primeVueIcon = svgDataUri(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128"><polygon points="64,12 112,36 100,98 64,116 28,98 16,36" fill="#10B981"/><polygon points="64,28 94,44 86,86 64,98 42,86 34,44" fill="#064E3B"/><path d="M48 48l16 32 16-32h-9l-7 15-7-15h-9z" fill="#34D399"/></svg>`
);

const javaIcon = svgDataUri(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128"><rect x="12" y="12" width="104" height="104" rx="24" fill="#1E293B"/><path d="M68 24c6 10-8 16-2 26 4 6 12 10 4 20 10-6 12-16 4-24-4-5 2-12-6-22zm-14 14c4 8-6 12-2 20 3 5 8 8 2 14 8-4 9-11 3-17-3-4 1-9-3-17z" fill="#F97316"/><path d="M36 80h50c0 12-11 20-25 20S36 92 36 80zm52 2h6c4 0 7 3 7 6s-3 6-7 6h-6" stroke="#38BDF8" stroke-width="5" stroke-linecap="round" fill="none"/></svg>`
);

export interface NavLinkItem {
  id: string;
  href: string;
  label: string;
}

export const NAV_LINKS: NavLinkItem[] = [
  { id: "home", href: "#home", label: "Home" },
  { id: "about", href: "#about", label: "About" },
  { id: "skills", href: "#skills", label: "Tech Stack" },
  { id: "projects", href: "#projects", label: "Projects" },
  { id: "experience", href: "#experience", label: "Experience" },
  { id: "contact", href: "#contact", label: "Contact" },
];

export const PROFILE = {
  name: "Abdelrahman Abdelnasser",
  firstName: "Abdelrahman",
  role: "Frontend Engineer",
  headline: "Engineering fast, scalable & real-time web experiences.",
  subheadline:
    "Frontend Engineer at Dafa (Cairo) leading Vue 3, TypeScript, and PrimeVue architecture—with production React & Next.js experience, full-stack MEARN depth, and 800+ algorithmic problems solved.",
  avatar: profileImg,
  location: "Cairo, Egypt (UTC+2) · Open to Remote & On-Site",
  availability: "Available for Frontend & Full-Stack Opportunities",
  email: "abdo2652149@gmail.com",
  phone: "+20 1023013298",
  phoneHref: "tel:+201023013298",
  whatsappHref: "https://wa.me/201023013298",
  githubHref: "https://github.com/AbdelrahmanNasser00",
  linkedinHref: "https://www.linkedin.com/in/abdelrahman-abdelnasser00/",
  facebookHref: "https://www.facebook.com/profile.php?id=100003056910696",
  cvHref:
    "https://drive.google.com/file/d/1hEcY3yeBiWAYnws0zQWLRjcYtG5YcL0e/view?usp=sharing",
  emailJs: {
    serviceId: "service_mkgjsig",
    templateId: "template_id9vrh6",
    publicKey: "srwD8L6CfBigIc5Hc",
  },
};

export const HERO_STATS = [
  {
    value: "800+",
    suffix: "Solved",
    label: "Codeforces & LeetCode Problems",
  },
  {
    value: "3",
    suffix: "Frameworks",
    label: "Vue 3 · React · Next.js",
  },
  {
    value: "6+",
    suffix: "Builds",
    label: "Full-Stack & Real-Time Apps",
  },
  {
    value: "ECPC",
    suffix: "'22",
    label: "Collegiate Programming Finalist",
  },
];

export type SkillCategory =
  | "Frontend Core"
  | "State & Data"
  | "UI & Styling"
  | "Backend & Real-Time"
  | "Tools & Languages";

export interface SkillItem {
  name: string;
  icon: string;
  category: SkillCategory;
  featured?: boolean;
  /** True when the underlying SVG uses pure white fill (#fff) so light mode needs invert */
  invertInLight?: boolean;
}

export const SKILL_CATEGORIES: ("All" | SkillCategory)[] = [
  "All",
  "Frontend Core",
  "State & Data",
  "UI & Styling",
  "Backend & Real-Time",
  "Tools & Languages",
];

export const SKILLS: SkillItem[] = [
  // Frontend Core
  { name: "Vue.js 3", icon: vueIcon, category: "Frontend Core", featured: true },
  { name: "React", icon: reactIcon, category: "Frontend Core", featured: true },
  { name: "Next.js", icon: nextjsIcon, category: "Frontend Core", featured: true },
  {
    name: "TypeScript",
    icon: typescriptIcon,
    category: "Frontend Core",
    featured: true,
  },
  { name: "JavaScript (ES6+)", icon: jsIcon, category: "Frontend Core" },
  { name: "HTML5", icon: htmlIcon, category: "Frontend Core" },

  // State & Data
  { name: "Pinia", icon: piniaIcon, category: "State & Data", featured: true },
  {
    name: "Redux & RTK Query",
    icon: reduxIcon,
    category: "State & Data",
    featured: true,
  },
  {
    name: "TanStack Query",
    icon: tanstackIcon,
    category: "State & Data",
    featured: true,
  },
  { name: "React Hook Form", icon: rhfIcon, category: "State & Data" },
  { name: "Zod", icon: zodIcon, category: "State & Data" },

  // UI & Styling
  {
    name: "Tailwind CSS",
    icon: tailwindIcon,
    category: "UI & Styling",
    featured: true,
  },
  {
    name: "PrimeVue",
    icon: primeVueIcon,
    category: "UI & Styling",
    featured: true,
  },
  { name: "Shadcn UI", icon: shadcnIcon, category: "UI & Styling" },
  { name: "Material UI", icon: materialUiIcon, category: "UI & Styling" },
  { name: "Ant Design", icon: antdIcon, category: "UI & Styling" },
  { name: "CSS3", icon: cssIcon, category: "UI & Styling" },

  // Backend & Real-Time
  {
    name: "Socket.io / WebSockets",
    icon: socketIoIcon,
    category: "Backend & Real-Time",
    featured: true,
  },
  { name: "WebRTC (P2P)", icon: webrtcIcon, category: "Backend & Real-Time" },
  {
    name: "Node.js",
    icon: nodejsIcon,
    category: "Backend & Real-Time",
    featured: true,
  },
  {
    name: "Express.js",
    icon: expressIcon,
    category: "Backend & Real-Time",
    invertInLight: true,
  },
  { name: "MongoDB", icon: mongodbIcon, category: "Backend & Real-Time" },
  { name: "MySQL", icon: mysqlIcon, category: "Backend & Real-Time" },
  { name: "JWT Auth", icon: jwtIcon, category: "Backend & Real-Time" },

  // Tools & Languages
  { name: "Vite", icon: viteIcon, category: "Tools & Languages" },
  {
    name: "Git & GitHub",
    icon: githubIcon,
    category: "Tools & Languages",
    invertInLight: true,
  },
  { name: "C++ (800+ Solved)", icon: cppIcon, category: "Tools & Languages" },
  { name: "Java", icon: javaIcon, category: "Tools & Languages" },
];

export type ProjectCategory = "Full-Stack" | "Frontend" | "Real-Time";

export interface ProjectItem {
  id: number;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  featured: boolean;
  description: string;
  highlights: string[];
  images: string[];
  githubLink: string;
  deploymentLink: string;
  skills: string[];
}

export const PROJECT_FILTERS = [
  "All",
  "Full-Stack",
  "Frontend",
  "Real-Time",
  "Live Demo",
] as const;

export type ProjectFilter = (typeof PROJECT_FILTERS)[number];

export const PROJECTS: ProjectItem[] = [
  {
    id: 0,
    title: "Movies Light",
    subtitle: "Scalable Feature-Based Vue 3 Cinema Platform",
    category: "Frontend",
    featured: true,
    description:
      "A scalable Vue 3 movie discovery application engineered around a strict feature-based architecture. Each domain feature is isolated with its own views, composables, API services, and Pinia stores—cleanly separating UI, business logic, and state while pairing Pinia client state with TanStack Vue Query for intelligent server-state caching and smooth pagination.",
    highlights: [
      "Modular feature-based folder architecture isolating views, composables, services, and Pinia stores per domain",
      "Dual-layer state management combining Pinia for UI/client state and TanStack Vue Query for server caching & background refetching",
      "Responsive dark-cinema interface crafted with Tailwind CSS and Shadcn Vue primitives",
    ],
    images: ["/projects/movie-light/1.png", "/projects/movie-light/2.png"],
    githubLink: "https://github.com/AbdelrahmanNasser00/movie-app",
    deploymentLink: "",
    skills: [
      "Vue.js",
      "Pinia",
      "TanStack Vue Query",
      "Tailwind CSS",
      "Shadcn UI",
      "Axios",
    ],
  },
  {
    id: 1,
    title: "Cyper Study",
    subtitle: "Full-Stack E-Learning & Course Management Platform",
    category: "Full-Stack",
    featured: true,
    description:
      "Full-stack e-learning platform with a modern React frontend (Tailwind CSS, Redux Toolkit & RTK Query) and a scalable Node.js, Express, and MySQL (Sequelize) backend—featuring role-based dashboards (student, instructor, admin), course management, cart, wishlist, reviews, and downloadable certificates.",
    highlights: [
      "Role-based dashboards for students, instructors, and admins with JWT authentication and authorization",
      "End-to-end learning & commerce flows: course management, shopping cart, wishlist, course reviews, and downloadable completion certificates",
      "Declarative server-state caching with RTK Query paired with a relational MySQL + Sequelize backend",
    ],
    images: ["/projects/cyper-study/1.png"],
    githubLink: "https://github.com/AbdelrahmanNasser00/cyper-study-frontend",
    deploymentLink: "",
    skills: [
      "React",
      "Redux Toolkit",
      "RTK Query",
      "Tailwind CSS",
      "Shadcn UI",
      "Node.js",
      "Express.js",
      "MySQL",
      "Sequelize",
      "JWT",
    ],
  },
  {
    id: 2,
    title: "Book Store",
    subtitle: "MERN E-Commerce Bookstore & Admin Dashboard",
    category: "Full-Stack",
    featured: true,
    description:
      "End-to-end MERN stack e-commerce bookstore featuring catalog browsing, search & category filtering, cart and checkout workflows, JWT role-based authentication, and a comprehensive Admin Dashboard for managing inventory, categories, and customer orders.",
    highlights: [
      "Dedicated Admin Dashboard for CRUD management of books, authors, stock levels, and user orders",
      "End-to-end shopping experience with RTK Query caching, persistent cart state, and JWT-protected routes",
      "RESTful Node.js + Express + MongoDB backend deployed alongside a live Netlify production frontend",
    ],
    images: [
      "/projects/book-store/project1Image.png",
      "/projects/book-store/project1Image2.png",
      "/projects/book-store/project1Image3.png",
      "/projects/book-store/project1Image4.png",
      "/projects/book-store/project1Image5.png",
      "/projects/book-store/project1Image6.png",
      "/projects/book-store/project1Image7.png",
      "/projects/book-store/project1Image8.png",
      "/projects/book-store/project1Image9.png",
    ],
    githubLink: "https://github.com/AbdelrahmanNasser00/Book-Store",
    deploymentLink: "https://gitbookeg.netlify.app/",
    skills: [
      "React",
      "Redux Toolkit",
      "RTK Query",
      "Tailwind CSS",
      "Material UI",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT",
      "Axios",
    ],
  },
  {
    id: 3,
    title: "Realtime Lecturing",
    subtitle: "WebRTC & Socket.io Virtual Classroom Platform",
    category: "Real-Time",
    featured: true,
    description:
      "Real-time virtual lecturing and collaboration platform inspired by Microsoft Teams, supporting live peer-to-peer video/audio classrooms via WebRTC, bidirectional room events & chat via Socket.io, session scheduling, and instant notifications.",
    highlights: [
      "Low-latency peer-to-peer video, audio, and classroom presence powered by WebRTC and Socket.io signaling",
      "Integrated lecture scheduling workflow with real-time attendee alerts and interactive session controls",
      "Full-stack authentication and room persistence backed by Node.js, Express, MongoDB, and JWT",
    ],
    images: [
      "/projects/realtime-lecturing/project2Image.png",
      "/projects/realtime-lecturing/project2Image2.png",
      "/projects/realtime-lecturing/project2Image3.png",
      "/projects/realtime-lecturing/project2Image4.png",
      "/projects/realtime-lecturing/project2Image5.png",
      "/projects/realtime-lecturing/project2Image6.png",
    ],
    githubLink:
      "https://github.com/AbdelrahmanNasser00/Real-Time-Lecturing-Client",
    deploymentLink: "https://realtime-lecturing.netlify.app/",
    skills: [
      "React",
      "Redux",
      "WebRTC",
      "Socket.io",
      "Peer2Peer",
      "Material UI",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT",
    ],
  },
  {
    id: 4,
    title: "Chatting Website",
    subtitle: "Multi-User Real-Time Messaging Application",
    category: "Real-Time",
    featured: false,
    description:
      "Multi-user real-time messaging platform supporting instant bidirectional communication, active user presence, and persistent conversation history powered by Socket.io, Node.js, Express.js, MongoDB, and MySQL.",
    highlights: [
      "Event-driven WebSocket architecture with Socket.io rooms for instant message delivery and typing/presence updates",
      "Hybrid persistence layer integrating MongoDB and MySQL behind an Express.js service layer",
      "Live cloud deployment supporting concurrent multi-user chat sessions",
    ],
    images: ["/projects/chat-app/project3Image.png"],
    githubLink: "https://github.com/AbdelrahmanNasser00/ChatApp",
    deploymentLink: "https://chat-app-3tcu.onrender.com/",
    skills: ["Node.js", "Express.js", "Socket.io", "MongoDB", "MySQL"],
  },
  {
    id: 5,
    title: "Simple TO-DO",
    subtitle: "Redux-Powered Productivity & Task Manager",
    category: "Frontend",
    featured: false,
    description:
      "Clean, responsive task management application built with React, Redux, and Material UI—enabling quick task creation, status toggling, completion filtering, and streamlined daily workflow organization.",
    highlights: [
      "Predictable centralized state management with Redux actions and reducers",
      "Polished responsive interface built with Material UI components",
      "Deployed live on Netlify for instant browser access",
    ],
    images: ["/projects/todo/project4Image.png"],
    githubLink: "https://github.com/AbdelrahmanNasser00/ToDoList",
    deploymentLink: "https://letsdoiteg.netlify.app/",
    skills: ["React", "Redux", "Material UI"],
  },
];

export type TimelineType =
  | "experience"
  | "training"
  | "education"
  | "achievement";

export interface TimelineItem {
  title: string;
  organization: string;
  type: TimelineType;
  current: boolean;
  date: string;
  description: string;
  skills: string[];
}

export const TIMELINE_ITEMS: TimelineItem[] = [
  {
    title: "Frontend Engineer",
    organization: "Dafa — Cairo, Egypt",
    type: "experience",
    current: true,
    date: "Jan 2026 – Present",
    description:
      "Leading the frontend restructuring and codebase optimization of Rox Custody using Vue 3, TypeScript, and PrimeVue—significantly enhancing overall code maintainability and scalability. Optimizing application performance and state management by refactoring complex logic, resolving critical memory leaks, and streamlining real-time data handling for a seamless user experience.",
    skills: [
      "Vue.js 3",
      "TypeScript",
      "PrimeVue",
      "State Management",
      "Real-Time Data",
      "Performance & Memory Optimization",
    ],
  },
  {
    title: "Frontend Engineer",
    organization: "Twenty Four Smart Technologies — Cairo, Egypt",
    type: "experience",
    current: false,
    date: "Mar 2025 – Dec 2025",
    description:
      "Contributed to a service-based platform, building scalable features using Next.js, Redux Toolkit, RTK Query, React Hook Form, Material UI, and Tailwind CSS. Enhanced an e-commerce operations dashboard by resolving critical bugs and upgrading UI workflows using React 17, Redux, and Ant Design.",
    skills: [
      "Next.js",
      "React 17",
      "Redux Toolkit",
      "RTK Query",
      "React Hook Form",
      "Material UI",
      "Ant Design",
      "Tailwind CSS",
    ],
  },
  {
    title: "Full-Stack Web Development Trainee (MEARN Track)",
    organization: "Information Technology Institute (ITI) — Assiut",
    type: "training",
    current: false,
    date: "Nov 2024 – Mar 2025",
    description:
      "Completed an intensive full-stack software engineering program specializing in the MEARN stack (MongoDB, Express.js, Angular, React, Node.js). Built production-style full-stack applications, RESTful APIs, and collaborative Agile team projects.",
    skills: [
      "MongoDB",
      "Express.js",
      "React",
      "Node.js",
      "TypeScript",
      "REST APIs",
    ],
  },
  {
    title: "Bachelor of Computers & Information — Computer Science (GPA: 3.06/4.0)",
    organization: "Assiut University",
    type: "education",
    current: false,
    date: "Sep 2020 – May 2024",
    description:
      "Graduated from the Computer Science Department (GPA: 3.06/4.0) with a strong foundation in algorithms, data structures, relational databases, OOP, and software engineering principles.",
    skills: [
      "Computer Science",
      "Algorithms",
      "Data Structures",
      "Databases",
      "Java & C++",
    ],
  },
  {
    title: "Competitive Programmer — 800+ Problems Solved & ECPC 2022",
    organization: "Codeforces, LeetCode & Egyptian Collegiate Programming Contest",
    type: "achievement",
    current: false,
    date: "2022 – Present",
    description:
      "Solved over 800 algorithmic and data-structure problems across Codeforces, LeetCode, and online judges, and competed in the 2022 Egyptian Collegiate Programming Contest (ECPC) under strict time and memory constraints.",
    skills: ["C++", "800+ Problems", "Codeforces", "LeetCode", "ECPC 2022"],
  },
];
