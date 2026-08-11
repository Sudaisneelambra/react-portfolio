// Central content for the portfolio — edit here to update the site.

export const PROFILE = {
  name: "Sudais N",
  roles: [
    "Full-Stack Web Developer",
    "React Developer",
    "Angular Developer",
    "Node.js Developer",
    "UI/UX Enthusiast",
  ],
  email: "sudaisanuneelambra21@gmail.com",
  phone: "+91 97474 91562",
  phoneRaw: "+919747491562",
  whatsapp: "https://wa.me/919747491562",
  resume: "/assets/Sudais-N-Resume.pdf",
  photo: "/images/profile.jpg",
  location: "Neelambra (H), Manhappetty, Koorad (PO), Malappuram, Kerala 679339",
  dob: "Dec 09, 2001",
  socials: {
    github: "https://github.com/Sudaisneelambra",
    linkedin: "https://www.linkedin.com/in/sudais-neelambra-555756285/",
    instagram: "https://www.instagram.com/sn__.21_",
  },
};

export const STATS = [
  { target: 10, suffix: "+", label: "Projects Completed" },
  { target: 2, suffix: "+", label: "Years of Experience" },
  { target: 12, suffix: "+", label: "Technologies Used" },
];

export const SKILLS = [
  {
    group: "Frontend",
    icon: "palette",
    items: [
      { name: "HTML5", value: 95 },
      { name: "CSS3", value: 93 },
      { name: "JavaScript", value: 89 },
      { name: "React.js", value: 88 },
      { name: "Angular", value: 85 },
    ],
  },
  {
    group: "Backend & Data",
    icon: "server",
    items: [
      { name: "Node.js", value: 88 },
      { name: "Express.js", value: 88 },
      { name: "MongoDB", value: 87 },
      { name: "MS SQL Server", value: 55 },
      { name: "REST APIs", value: 85 },
    ],
  },
  {
    group: "Tools & More",
    icon: "tools",
    items: [
      { name: "Git & GitHub", value: 85 },
      { name: "Tailwind / Bootstrap", value: 90 },
      { name: "Next.js", value: 72 },
      { name: "Chart.js", value: 80 },
      { name: "Flutter", value: 35 },
    ],
  },
];

export const EXPERIENCE = [
  {
    role: "Software Developer",
    company: "PAZL INFOLYE",
    location: "Chennai",
    period: "Nov 2024 — Aug 2026",
    text: "Developing and maintaining web applications end to end — building features across the front-end and back-end, integrating APIs and collaborating with the team to ship reliable, high-quality software.",
  },
  {
    role: "Full-Stack Developer",
    company: "LEVEL X",
    location: "Calicut",
    period: "Jul 2023 — Oct 2024",
    text: "Built responsive web applications from front-end interfaces to back-end services, delivering client-ready features and contributing across the full development stack.",
  },
];

export const EDUCATION = [
  {
    degree: "B.Com — Computer Application",
    org: "Calicut University",
    period: "2019 — 2022",
  },
  {
    degree: "Higher Secondary (Plus Two)",
    org: "",
    period: "2017 — 2019",
  },
  {
    degree: "SSLC (10th Standard)",
    org: "",
    period: "2017",
  },
];

export const SERVICES = [
  { icon: "design", title: "Web Design", text: "Visually appealing, intuitive layouts and interfaces that feel great to use." },
  { icon: "app", title: "Web Applications", text: "Interactive, scalable web apps built with modern frameworks and clean architecture." },
  { icon: "code", title: "Web Development", text: "Responsive, dynamic and fast websites using the latest front-end and back-end tools." },
  { icon: "uiux", title: "UI / UX", text: "User-centered design that enhances clarity, flow and the overall experience." },
];

export const PROJECTS = [
  {
    title: "Hightouch",
    image: "/images/hightouch.png",
    tags: ["Freelance", "Interior", "Web App"],
    text: "A freelance web application for an interior design company — a polished, responsive site presenting the brand, services and portfolio with a refined, modern feel.",
    link: "https://hightouch.netlify.app/home",
  },
  {
    title: "DRB Group & Co",
    image: "/images/drbgroup.png",
    tags: ["Travel", "Logistics", "Website"],
    text: "A business website for a travel and logistics company, showcasing their services, reach and offerings with a clean, professional and responsive layout.",
    link: "https://www.drbgroupandco.com/",
  },
  // ---- Company work (confidential — no public link) ----
  {
    title: "DOFR",
    image: "/images/dofr.png",
    tags: ["Insurance", "Claims", "Private"],
    text: "An insurance claims platform that calculates claim amounts and determines which service provider is responsible for covering each claim — streamlining and automating the claims assessment workflow.",
    company: "Company project",
    private: true,
  },
  {
    title: "PACKWORKS",
    image: "/images/packworks.png",
    tags: ["ERP", "Enterprise", "Private"],
    text: "An ERP software solution that brings core business operations — processes, data and workflows — together into a single, streamlined enterprise platform.",
    company: "Company project",
    private: true,
  },
  {
    title: "Weather Application",
    image: "/images/weather.avif",
    tags: ["Angular", "REST API"],
    text: "Search any city for current conditions — temperature, wind speed and humidity — plus a detailed 5-day forecast for planning ahead.",
    link: "https://weatherfinderrrr.netlify.app/",
  },
  {
    title: "Device Analysis",
    image: "/images/device-analysis.jpg",
    tags: ["Angular", "Chart.js"],
    text: "An interactive, responsive analytics app using Angular and Chart.js, with diverse charts that help users explore key metrics and trends.",
    link: "https://device-analysis-angular.netlify.app",
  },
  {
    title: "Analysis Dashboard",
    image: "/images/analysis-dashboard.webp",
    tags: ["Dashboard", "Data Viz"],
    text: "An interactive dashboard with diverse charts and graphs for effective data visualization, built to support data-driven decisions.",
    link: "https://statical-analysis.netlify.app",
  },
  {
    title: "Static Webpage",
    image: "/images/static-webpage.jpg",
    tags: ["HTML", "CSS Animation"],
    text: "A polished static page showcasing dynamic content through engaging HTML and CSS animations with smooth transitions and visual appeal.",
    link: "https://levelxx.netlify.app/",
  },
];

export const INTERESTS = [
  { icon: "football", label: "Football" },
  { icon: "travel", label: "Travel" },
  { icon: "movie", label: "Movies" },
  { icon: "music", label: "Music" },
];
