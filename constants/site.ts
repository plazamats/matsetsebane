import {
  Boxes,
  Cloud,
  FlaskConical,
  GitBranch,
  BriefcaseBusiness,
  Mail,
  MessageCircle,
  MessageSquare,
  PenTool,
  RefreshCw,
  Rocket,
  Search,
  Server,
  Smartphone,
  Sparkles,
} from "lucide-react";

/* ─── Identity ─── */
export const role = "Software Developer";

export const languages = [
  "Flutter",
  "Java",
  "CSS",
  "HTML",
  "JavaScript",
  "SQL",
  "Python",
];

export const technologies = [...languages];

export const socialLinks = [
  { label: "GitHub", href: "https://github.com/plazamats", icon: GitBranch },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/matsetsebane-plaza-mojapelo-96a520344", icon: BriefcaseBusiness },
  { label: "Email", href: "mailto:matsetsebanep@gmail.com", icon: Mail },
];

export const focusAreas = [
  { title: "Mobile product development", icon: Smartphone, text: "Building Flutter experiences with real product workflows, from community and work discovery to merchant inventory and sales." },
  { title: "Java application systems", icon: Boxes, text: "Designing client/server applications with clear domain models, persistent data, and desktop interfaces." },
  { title: "Backend & realtime", icon: Server, text: "Connecting clients to services through APIs, sockets, WebRTC signaling, and realtime data streams." },
  { title: "Cloud connected products", icon: Cloud, text: "Using Firebase authentication, Firestore, and Storage to support accounts, shared data, and media." },
];

export type PortfolioProject = {
  title: string;
  description: string;
  technologies: string[];
  repoUrl?: string;
};

export const projects: PortfolioProject[] = [
  {
    title: "LOGISTIQ",
    description: "A fleet and delivery management platform built with Java 21 and Spring Boot. It brings vehicle and driver records, shipments, route planning, delivery tracking, maintenance, and expenses into one workspace.",
    technologies: ["Java 21", "Spring Boot", "Spring Security", "React", "TypeScript", "PostgreSQL", "Redis", "RabbitMQ", "Docker"],
    repoUrl: "https://github.com/plazamats/logistic",
  },
  {
    title: "Enterprise IAM Platform",
    description: "A multi-tenant identity and access management platform built with Java 21, Spring Boot, and a React admin console. It covers authentication, optional MFA, role permissions, access requests, tenant boundaries, and audit history.",
    technologies: ["Java 21", "Spring Boot", "Spring Security", "PostgreSQL", "Redis", "React", "TypeScript", "Docker"],
    repoUrl: "https://github.com/plazamats/enterprise",
  },
  {
    title: "Student Records System",
    description: "A Java client/server application built as two Maven projects in NetBeans. The server stores student records in Apache Derby through JDBC, while the client can add and retrieve records that persist across server restarts.",
    technologies: ["Java", "JDBC", "Apache Derby", "Maven", "NetBeans"],
    repoUrl: "https://github.com/plazamats/university",
  },
  {
    title: "Car Parking Ticket System",
    description: "A Java client/server parking ticket application. A Swing client adds and retrieves tickets over an object-stream connection, while the server stores them in Apache Derby.",
    technologies: ["Java 17", "Swing", "Java Sockets", "Apache Derby", "Maven"],
  },
  {
    title: "Library Management System",
    description: "A Java 17 console application for managing books, members, and librarians, with JDBC and PostgreSQL persistence, borrowing and reservations, overdue fines, and role-based access.",
    technologies: ["Java 17", "JDBC", "PostgreSQL", "Maven", "JUnit 5"],
    repoUrl: "https://github.com/plazamats/library",
  },
  {
    title: "ShopSphere",
    description: "A desktop e-commerce system with a Swing client, multi-threaded TCP server, shared protocol module, JDBC data access, and PostgreSQL persistence.",
    technologies: ["Java 17", "Swing", "TCP Sockets", "JDBC", "PostgreSQL", "Maven", "JUnit 5"],
    repoUrl: "https://github.com/plazamats/shopsphere",
  },
  {
    title: "The Guild",
    description: "A cross-platform Flutter community platform that connects young people, entrepreneurs, and freelancers to find work, post gigs, trade products and services, and grow together.",
    technologies: ["Flutter", "Dart", "Firebase", "Firestore"],
    repoUrl: "https://github.com/plazamats/the_guild",
  },
  {
    title: "FNB Mzansi Matrix",
    description: "A Flutter merchant banking and bookkeeping platform for South African township businesses, combining inventory, sales capture, financial insights, and microloan readiness.",
    technologies: ["Flutter", "Firebase", "Firestore", "Voice NLP"],
    repoUrl: "https://github.com/plazamats/fnb",
  },
  {
    title: "Mimi Video Call Backend",
    description: "A Node.js signaling server for Mimi, a video calling app. It coordinates WebRTC offers, answers, and ICE candidates over Socket.IO, matches users, and manages call rooms.",
    technologies: ["Node.js", "Socket.IO", "WebRTC", "REST API"],
    repoUrl: "https://github.com/plazamats/videoCall",
  },
];

export const projectExtras: Record<
  string,
  {
    tagline: string;
    highlights: string[];
    metrics: { label: string; value: string }[];
  }
> = {
  LOGISTIQ: {
    tagline: "Fleet, dispatch, and delivery operations in one workspace",
    highlights: [
      "Manage vehicles, drivers, maintenance schedules, and operating expenses",
      "Create and dispatch shipments, plan routes, and follow delivery status updates",
      "Spring Boot REST and WebSocket services with role-based access control",
      "React and TypeScript interface backed by PostgreSQL, Redis, and RabbitMQ",
      "Docker Compose setup for running the application and its supporting services locally",
    ],
    metrics: [
      { label: "Backend", value: "Spring Boot" },
      { label: "Frontend", value: "React + TS" },
      { label: "Data", value: "PostgreSQL" },
    ],
  },
  "Enterprise IAM Platform": {
    tagline: "Identity, roles, permissions, and audit for multiple organizations",
    highlights: [
      "Authentication flows include verified email, JWT sessions with rotating refresh tokens, password reset, and optional TOTP multi-factor authentication",
      "Tenant-aware organizations with five system roles and configurable roles with granular permissions",
      "Access requests can be submitted, commented on, approved, or rejected with a recorded history",
      "React and TypeScript admin console for users, organizations, roles, access requests, and audit events",
      "The repository documents its architecture, security controls, verification status, and local setup steps",
    ],
    metrics: [
      { label: "Runtime", value: "Java 21" },
      { label: "Frontend", value: "React + TS" },
      { label: "Database", value: "PostgreSQL" },
    ],
  },
  "The Guild": {
    tagline: "A shared digital economy for community growth",
    highlights: [
      "Jobs and Kazi Gigs help people find work, offer skills, and hire for small jobs",
      "Marketplace, profiles, and community groups give small businesses and hustlers ways to trade and build connections",
      "Real-time chats and a shared timeline support collaboration and opportunity sharing",
      "Flutter app designed for Android, iOS, web, Linux, macOS, and Windows",
      "Firebase Authentication, Cloud Firestore streams, and Firebase Storage power accounts, live messaging, and shared media",
    ],
    metrics: [
      { label: "Platforms", value: "6" },
      { label: "Core Areas", value: "7" },
      { label: "Backend", value: "Firebase" },
    ],
  },
  "FNB Mzansi Matrix": {
    tagline: "A digital toolkit for township enterprise",
    highlights: [
      "20-screen experience for Spaza Shops and Liquor Stores, with isolated shop contexts and dedicated catalogues",
      "Voice transaction capture across isiZulu, Sesotho, siSwati, isiXhosa, Afrikaans, and English, with review before saving",
      "Inventory, sales, expenses, family till draws, cash-flow insights, and a staged microloan journey",
      "Firebase data scoped to each user and business; archived products preserve historical records",
    ],
    metrics: [
      { label: "Screens", value: "20" },
      { label: "Voice Languages", value: "6" },
      { label: "Test Suites", value: "13" },
    ],
  },
  "Student Records System": {
    tagline: "A two-project Java client/server database application",
    highlights: [
      "Separate StudentServer and StudentClient Maven projects, organized into connection, domain, dao, server, and gui packages",
      "Client sends Student objects for insertion; the server writes them with JDBC PreparedStatements",
      "Retrieve requests return an ArrayList of records loaded from the Derby StudentRecord table",
      "Records remain available after restarting the server because they are stored in the University database",
      "Shared domain.Student model keeps the client/server object protocol aligned",
    ],
    metrics: [
      { label: "Maven Projects", value: "2" },
      { label: "Database", value: "Derby" },
      { label: "Data Access", value: "JDBC" },
    ],
  },
  "Car Parking Ticket System": {
    tagline: "A desktop client backed by a persistent parking ticket service",
    highlights: [
      "Swing desktop client adds parking tickets and retrieves all stored records",
      "Java object streams carry requests and responses over a socket connection on port 5050",
      "Server creates the PARKING_TICKET table automatically in the ProjectDB Apache Derby database",
      "Database connection uses environment variables for credentials rather than committed secrets",
      "Separate Maven server and client projects are started independently, with the server running first",
    ],
    metrics: [
      { label: "Projects", value: "2" },
      { label: "Server Port", value: "5050" },
      { label: "Database", value: "Derby" },
    ],
  },
  "Library Management System": {
    tagline: "A transaction-safe library service built with core Java",
    highlights: [
      "Layered model, DAO, service, and console UI architecture using core Java and JDBC",
      "Transactional borrowing and returns keep book availability consistent when an operation fails",
      "Row-level locking protects the final copy from concurrent borrow requests",
      "Book search, reservations, due dates, overdue fines, and borrowing reports support day-to-day library workflows",
      "PostgreSQL runs with Docker Compose; HikariCP, SLF4J/Logback, and jBCrypt support pooling, logging, and password hashing",
      "JUnit 5 and Mockito tests plus a concurrency integration test; GitHub Actions builds and runs the suite",
    ],
    metrics: [
      { label: "Java", value: "17+" },
      { label: "Database", value: "PostgreSQL" },
      { label: "Architecture", value: "Layered" },
    ],
  },
  ShopSphere: {
    tagline: "A secure desktop commerce platform with transactional checkout",
    highlights: [
      "Swing client communicates with a multi-threaded TCP server through a shared, filtered Java serialization protocol",
      "Customer workflows cover registration, profiles, addresses, carts, wishlists, orders, and product reviews",
      "Transactional checkout locks inventory, restores stock on cancellation, and prevents duplicate processing with idempotency",
      "Simulated payments support success, decline, insufficient funds, refunds, and duplicate-payment handling without storing full card numbers",
      "Admin and super-admin dashboards manage products, categories, orders, inventory, reports, audit logs, roles, and system settings",
      "PBKDF2 password hashing, session expiration, login lockout, permission checks, and input validation protect account workflows",
    ],
    metrics: [
      { label: "Modules", value: "3" },
      { label: "Persistence", value: "PostgreSQL" },
      { label: "Runtime", value: "Java 17" },
    ],
  },
  "Mimi Video Call Backend": {
    tagline: "Real-time signaling and partner matching for video calls",
    highlights: [
      "Socket.IO events coordinate registration, partner search, call acceptance, rejection, and call ending",
      "Relays WebRTC offers, answers, and ICE candidates between matched peers",
      "Matches users using configurable university and gender preferences, with a bounded search wait time",
      "Manages call rooms and monitors connection changes to clean up after users leave",
      "Health and statistics endpoints report service status, connected users, waiting users, active rooms, and uptime",
      "Configurable port and deployment options for Node.js, PM2, or Docker; production guidance covers TURN, authentication, rate limits, and WSS",
    ],
    metrics: [
      { label: "Default Port", value: "8080" },
      { label: "Signaling", value: "Socket.IO" },
      { label: "Media Protocol", value: "WebRTC" },
    ],
  },
};

export const theGuildFeatures = [
  { label: "Jobs & opportunities", icon: BriefcaseBusiness },
  { label: "Kazi Gigs", icon: Rocket },
  { label: "Community marketplace", icon: Boxes },
  { label: "Skills-first profiles", icon: PenTool },
  { label: "Interest groups", icon: MessageSquare },
  { label: "Real-time chat", icon: MessageCircle },
  { label: "Community timeline", icon: Sparkles },
  { label: "Flutter cross-platform app", icon: Smartphone },
  { label: "Firebase-powered services", icon: Cloud },
];

export const devProcess = [
  { title: "Discover", icon: Search, metric: "Users, requirements, constraints" },
  { title: "Design", icon: PenTool, metric: "Architecture, UX flows, models" },
  { title: "Build", icon: Rocket, metric: "Clean code, small commits" },
  { title: "Test", icon: FlaskConical, metric: "Unit, widget, integration" },
  { title: "Deploy", icon: Cloud, metric: "CI/CD, cloud releases" },
  { title: "Iterate", icon: RefreshCw, metric: "Metrics, feedback, refactoring" },
];

export const timeline = [
  { date: "Foundation", title: "Code Craft", text: "Started with Java and web fundamentals, learning algorithms, clean structure, and the discipline of writing code other people can read." },
  { date: "Expansion", title: "Full-Stack Products", text: "Levelled up across JavaScript, HTML, CSS, and SQL, shipping complete products from schema to polished interface." },
  { date: "Product Era", title: "The Guild", text: "Designed a cross-platform community platform where young people and small businesses can find work, post gigs, trade, and build connections." },
  { date: "Now", title: "Engineering for Scale", text: "Focused on cloud-native architecture, testing culture, and AI-enhanced features that turn good apps into indispensable products." },
];

const aboutResponse = [
  "Matsetsebane Mojapelo is a second-year ICT: Applications Development student at Cape Peninsula University of Technology and software developer building web platforms, robust APIs, and cloud-powered products.",
];
const skillsResponse = [`Core stack: ${languages.join(", ")}.`];
const projectsResponse = [
  "Featured work: LOGISTIQ, a Java 21 and Spring Boot fleet and delivery platform; Enterprise IAM Platform; Student Records System; Car Parking Ticket System; Library Management System; ShopSphere; The Guild; FNB Mzansi Matrix; and Mimi Video Call Backend.",
];

export const terminalResponses: Record<string, string[]> = {
  help: ["Available commands: about, skills, projects, logistiq, guild, contact, socials, resume, whoami, hire, warp, matrix, sudo, clear"],
  about: aboutResponse,
  skills: skillsResponse,
  stack: skillsResponse,
  projects: projectsResponse,
  logistiq: ["LOGISTIQ is a fleet and delivery management platform built with Java 21, Spring Boot, React, and TypeScript. It brings fleet records, shipments, route planning, delivery tracking, maintenance, and expenses into one workspace."],
  guild: [
    "The Guild is a Flutter community platform helping young people and small businesses connect, find jobs, post gigs, trade, and grow. It brings together real-time chat, a marketplace, profiles, groups, and a shared timeline. Scroll to the featured section for the full breakdown.",
  ],
  contact: ["Email: matsetsebanep@gmail.com | WhatsApp: 0677231506 | Or use the contact form below. Replies are fast."],
  socials: ["GitHub: https://github.com/plazamats | LinkedIn: https://www.linkedin.com/in/matsetsebane-plaza-mojapelo-96a520344"],
  resume: ["Download my CV here: /Plaza_Mojapelo_CV.pdf"],
  whoami: ["matsetsebanep@gmail.com. Run 'hire' to change that."],
  hire: [
    "Excellent choice.",
    "Email matsetsebanep@gmail.com or WhatsApp 0677231506. Currently open to software engineering roles.",
  ],
  sudo: ["[sudo] permission granted. You clearly have excellent taste in developers."],
  warp: [
    "Engaging hyperspace drive…",
    "Stars stretching in 3… 2… 1… enjoy the view.",
  ],
  matrix: [
    "Wake up, Neo…",
    "Follow the white rabbit.",
  ],
};

export const terminalAliases: Record<string, string> = {
  cv: "resume",
  hello: "about",
  hi: "about",
  git: "socials",
};
