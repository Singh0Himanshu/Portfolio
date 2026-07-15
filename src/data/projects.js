import login from "../assets/API_Dashboard/login.png";
import dashboard1 from "../assets/API_Dashboard/dashboard1.png";
import dashboard2 from "../assets/API_Dashboard/dashboard2.png";
import dashboard3 from "../assets/API_Dashboard/dashboard3.png";
import viewMode from "../assets/API_Dashboard/viewMode.png";

export const featuredProject = {
  id: 1,

  title: "API Dashboard",

  subtitle: "Real-Time API Monitoring Platform",

  role: "Full Stack Developer",

  duration: "2026",

  description:
    "Built a scalable API monitoring platform that processes API requests asynchronously using RabbitMQ, stores analytics in PostgreSQL, and provides real-time insights into request volume, latency, response times, success rates, and failures through an interactive dashboard.",

  technologies: [
    "React",
    "TypeScript",
    "Node.js",
    "Express.js",
    "PostgreSQL",
    "RabbitMQ",
    "Docker",
    "JWT",
    "React Query",
  ],

  features: [
    "JWT Authentication",
    "Role-Based Access Control (RBAC)",
    "Layered Architecture",
    "RESTful APIs",
    "RabbitMQ Message Queue",
    "Real-Time Analytics Dashboard",
    "PostgreSQL Analytics",
    "Centralized Error Handling",
    "Structured Logging",
    "Dockerized Deployment",
  ],

  highlights: [
    "Asynchronous event processing with RabbitMQ",
    "Interactive analytics dashboard",
    "Secure authentication with JWT & RBAC",
    "Scalable layered architecture",
  ],

  screenshots: [
    {
      image: login,
      title: "Login",
      alt: "Login page of API Dashboard",
    },
    {
      image: dashboard1,
      title: "Dashboard Overview",
      alt: "Dashboard overview showing API metrics",
    },
    {
      image: dashboard2,
      title: "Analytics",
      alt: "Analytics dashboard with charts",
    },
    {
      image: dashboard3,
      title: "API Metrics",
      alt: "API metrics and performance dashboard",
    },
    {
      image: viewMode,
      title: "Table View",
      alt: "Tabular view of API logs and metrics",
    },
  ],

  stats: [
    {
      label: "Architecture",
      value: "Layered",
    },
    {
      label: "Database",
      value: "PostgreSQL",
    },
    {
      label: "Queue",
      value: "RabbitMQ",
    },
    {
      label: "Deployment",
      value: "Docker",
    },
  ],

  github: "https://github.com/Singh0Himanshu/API-DAShBoard",

  live: "http://16.171.59.13:4173/",
};

export const professionalProjects = [
  {
    id: 2,

    title: "CRM Tool",

    company: "Excellent Software",

    subtitle: "Production CRM Platform",

    description:
      "Contributed to the development of a production CRM application by implementing scalable backend APIs, improving performance, resolving production issues, and delivering new business features used in a live production environment.",

    technologies: [
      "React",
      "TypeScript",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "JWT",
      "Docker",
    ],

    screenshots: [],

    github: null,

    live: "",

    isPrivate: true,
  },
];

export const otherProjects = [
  {
    id: 3,

    title: "Image Enhancer",

    description:
      "AI-powered image enhancement application with image upload, processing, and download functionality.",

    technologies: ["React", "Axios", "REST API"],

    screenshots: [],

    github: "YOUR_GITHUB",

    live: "YOUR_LIVE",
  },

  {
    id: 4,

    title: "World Atlas",

    description:
      "Country information explorer with dynamic routing, search, filtering, and global state management.",

    technologies: ["React", "Redux Toolkit"],

    screenshots: [],

    github: "YOUR_GITHUB",

    live: "YOUR_LIVE",
  },

  {
    id: 5,

    title: "ToDo App",

    description:
      "Task management application featuring complete CRUD functionality using React Context API.",

    technologies: ["React", "Context API"],

    screenshots: [],

    github: "YOUR_GITHUB",

    live: "YOUR_LIVE",
  },
];