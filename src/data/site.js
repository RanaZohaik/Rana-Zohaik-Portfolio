// Personal details and page content, taken from the CV (public/RanaZohaik_CV.pdf).
// Edit here; components just render it.

export const profile = {
  name: "Rana Zohaik",
  role: "Mobile & Full-Stack Developer",
  location: "Sialkot, Pakistan",
  email: "zohaik.muhammad@gmail.com",
  phone: "+92 327 5716901",
  whatsapp: "https://wa.me/923275716901",
  linkedin: "https://www.linkedin.com/in/rana-zohaik-069553373/",
  linkedinLabel: "in/rana-zohaik-069553373",
  github: "https://github.com/RanaZohaik",
  githubLabel: "github.com/RanaZohaik",
  cv: "/RanaZohaik_CV.pdf",
};

export const nav = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "certificates", label: "Certificates" },
  { id: "contact", label: "Contact" },
];

export const accents = [
  { id: "orange", label: "Orange", swatch: "#e8590c" },
  { id: "navy", label: "Navy", swatch: "#1e3a8a" },
  { id: "emerald", label: "Emerald", swatch: "#17805f" },
  { id: "graphite", label: "Graphite", swatch: "#2b2f33" },
];

// Short paragraphs for the About section
export const about = [
  "I'm a Software Engineering graduate from the University of Gujrat (CGPA 3.12) with hands-on experience in mobile and web development. I build reliable, user-focused applications and keep improving my technical skills.",
  "Right now I'm a Mobile Application Developer at Astapor Technologies, working in React Native. Before that I built a custom POS system for AR Shanwari Hujra, and worked with Flutter, Firebase and Laravel at Techno Fortress Software House.",
];

export const facts = [
  { label: "Education", value: "BS Software Engineering, University of Gujrat (2022 – 2026)" },
  { label: "Currently", value: "Mobile Application Developer, Astapor Technologies" },
  { label: "Based in", value: "Sialkot, Pakistan" },
];

export const stats = [
  { value: 3.12, decimals: 2, label: "CGPA in BS Software Engineering" },
  { key: "projects", value: 0, label: "Projects in this portfolio" },
  { value: 4, label: "Roles: developer, manager, intern and teacher" },
];

export const experience = [
  {
    role: "Mobile Application Developer",
    org: "Astapor Technologies",
    place: "Sialkot, PK",
    period: "Sep 2026 – Present",
    points: [
      "Developing cross-platform mobile applications using React Native.",
      "Building features, integrating APIs, debugging issues and improving app performance.",
    ],
  },
  {
    role: "Manager & Software Developer",
    org: "AR Shanwari Hujra",
    place: "Sambrial, PK",
    period: "Jun 2026 – Sep 2026",
    points: [
      "Managed daily restaurant operations, including staff coordination, customer service, order management and overall workflow.",
      "Designed and developed a customized POS system for restaurant operations, and am developing a mobile application to improve ordering, management and customer experience.",
    ],
  },
  {
    role: "Mobile Application Developer Intern",
    org: "Techno Fortress Software House",
    place: "Gujrat, PK",
    period: "Nov 2025 – May 2026",
    points: [
      "Developed mobile application features using Flutter and Dart, integrating Firebase for authentication and database management.",
      "Assisted in Laravel backend development and API integration, debugging software issues and supporting real-world applications.",
    ],
  },
  {
    role: "Teacher",
    org: "Fatima Public School",
    place: "Sambrial, PK",
    period: "Jun 2024 – Aug 2024",
    points: [
      "Taught secondary-level students, delivering lessons, explaining concepts and supporting their academic development.",
      "Managed classroom activities, prepared learning materials and maintained an effective, organized learning environment.",
    ],
  },
];

export const education = [
  {
    role: "BS in Software Engineering",
    org: "University of Gujrat (UOG)",
    place: "Gujrat, PK",
    period: "2022 – 2026",
    points: [
      "Cumulative GPA: 3.12.",
      "Final year project: Fixio, a rental and marketplace app built with Flutter, Dart and Firebase.",
    ],
  },
  { role: "WordPress Website Development", org: "Coursera", period: "Certificate", points: [] },
  { role: "Google Ads for Beginners", org: "Coursera", period: "Certificate", points: [] },
  { role: "Business Analysis & Process Management", org: "Coursera", period: "Certificate", points: [] },
];

export const leadership = [
  {
    role: "Event Organizer",
    org: "UOG Software Engineering Society (UOG SES)",
    place: "University of Gujrat",
    period: "Aug 2024 – Dec 2024",
    points: [
      "Organized and managed university events, gaming competitions and student activities, coordinating participants, schedules and event logistics.",
      "Worked with society members and university administration to plan and run multiple events smoothly.",
    ],
  },
];

export const skills = [
  {
    title: "Mobile",
    icon: "mobile",
    items: ["Flutter", "Dart", "React Native", "Swift", "Expo", "Firebase"],
  },
  {
    title: "Web & Backend",
    icon: "web",
    items: ["HTML5", "CSS3", "Bootstrap", "React", "Node.js", "Laravel", "ASP.NET Core MVC"],
  },
  {
    title: "Desktop & POS",
    icon: "desktop",
    items: ["Electron", "Thermal printing", "Offline-first apps", "Hardware interfacing"],
  },
  {
    title: "Languages & Data",
    icon: "data",
    items: ["C / C++", "C#", "Dart", "SQL", "MySQL", "SQL Server", "SQLite", "Git & GitHub", "VS Code", "Postman"],
  },
];

export const softSkills = [
  "Problem Solving",
  "Critical Thinking",
  "Teamwork",
  "Leadership",
  "Communication",
  "Adaptability",
  "Time Management",
  "Project Management",
  "Debugging",
];

// Documents. The images are cleaned copies (scanner watermark removed, personal ID number covered).
export const certificates = [
  {
    id: "techno-fortress",
    kind: "Internship letter",
    title: "Mobile Application Developer Intern",
    issuer: "Techno Fortress",
    place: "Gujrat, Pakistan",
    date: "1 May 2026",
    summary:
      "Confirms that I have worked as a Mobile Application Developer Intern since November 2025, developing and improving mobile applications using Flutter.",
    signedBy: "Raja Salman Ali, HR Manager",
    signedShort: "Raja Salman Ali, HR Manager",
    pdf: "/certificates/Techno-Fortress-Internship-Letter.pdf",
    note: "Personal ID details in the original letter are covered in this copy.",
  },
  {
    id: "uog-ses",
    kind: "Certificate of Best Performance",
    title: "Event Organizer, Software Engineering Society Evening",
    issuer: "UOG Software Engineering Society",
    place: "University of Gujrat",
    date: "",
    summary:
      "Awarded for best performance as Event Organizer of the Software Engineering Society Evening.",
    signedBy: "Sir Adeel Shehzad (Coordinator) and Sir Dr. Usman Sana (HOD)",
    signedShort: "Sir Adeel Shehzad & Sir Dr. Usman Sana",
    pdf: "/certificates/UOG-SES-Certificate-of-Best-Performance.pdf",
  },
];
