// Portfolio content sourced from Phila Hanong's resume.

window.PORTFOLIO = {
  person: {
    name: "Phila Hanong",
    title: "Information Technology Graduate | Software, Data & Business Solutions",
    email: "ntuliphila519@gmail.com",
    phone: "0677040235",
    location: "Johannesburg & Pretoria",
    linkedin: "https://www.linkedin.com/in/phila-hanong-bb26062aa/",
    github: "https://github.com/Phila408",
  },

  profile:
    "Information Technology graduate with strong skills in software development, databases, and data analytics, supported by practical experience building applications, dashboards, and database systems. I enjoy collaborating with different teams, analyzing data to support decisions, and contributing to innovative digital solutions that improve operations and user experience.",

  about:
    "I’m a data-driven builder. I combine software engineering and analytics to create scalable, intelligent, result-oriented solutions. My strengths include problem-solving, communication, attention to detail, and learning fast in diverse environments.",

  interests: [
    "Database design & data-driven applications",
    "Learning new programming languages",
    "Building dashboards & data visualizations",
    "Continuous learning & improving code quality",
    "Object-oriented programming",
    "Full-stack web development",
  ],

  education: [
    { k: "Bachelor of Information Technology", v: "Belgium Campus iTversity (Completed 2023–2025)" },
    { k: "National Senior Certificate", v: "Tiisestsong Secondary School (2018–2022)" },
  ],

  certifications: [
    { name: "R Programming Complete Training Certificate", icon: "fa-brands fa-r-project" },
    { name: "Learn SQL", icon: "fa-solid fa-database" },
    { name: "Python for Beginners", icon: "fa-brands fa-python" },
    { name: "Microsoft Power BI: Beginner to Advanced Intelligence", icon: "fa-solid fa-chart-column" },
  ],

  achievements: [
    {
      title: "NTT DATA Saturday School Programme",
      icon: "fa-solid fa-people-group",
      desc:
        "Participated in an educational enrichment programme that reinforced key high school subjects and introduced foundational concepts in Information Technology, preparing students for tertiary studies in tech-related fields.",
      tags: ["Learning", "Growth", "Teamwork"],
    },
    {
      title: "NTT DATA Bursary Programme",
      icon: "fa-solid fa-award",
      desc:
        "Awarded a bursary by NTT DATA in recognition of academic dedication and potential in the field of Information Technology.",
      tags: ["Recognition", "Performance", "Commitment"],
    },
  ],

  skillCategories: [
    { id: "all", label: "All", icon: "fa-solid fa-layer-group" },
    { id: "analytics", icon: "analytics", label: "Data Analytics", icon: "fa-solid fa-chart-line" },
    { id: "dev", label: "Software Dev", icon: "fa-solid fa-code" },
    { id: "db", label: "Databases", icon: "fa-solid fa-database" },
    { id: "tools", icon: "tools", label: "Tools", icon: "fa-solid fa-screwdriver-wrench" },
    { id: "soft", icon: "tools", label: "Soft Skills", icon: "fa-solid fa-handshake" },
  ],

  skills: [
    { name: "Power BI", cat: "analytics", level: 82, icon: "fa-solid fa-chart-column", desc: "Dashboards, DAX measures, interactive reporting, role-level security", chips: ["DAX", "Dashboards", "RLS"] },
    { name: "Data Visualization", cat: "analytics", level: 78, icon: "fa-solid fa-chart-pie", desc: "Clear charts, KPIs, stakeholder-friendly insights", chips: ["KPIs", "Storytelling"] },
    { name: "Dashboards", cat: "analytics", level: 76, icon: "fa-solid fa-gauge-high", desc: "Interactive dashboards for performance monitoring and decision support", chips: ["Interactivity", "Insights"] },

    { name: "C#", cat: "dev", level: 74, icon: "fa-solid fa-hashtag", desc: "Object-oriented programming and application development", chips: ["OOP"] },
    { name: "JavaScript", cat: "dev", level: 76, icon: "fa-brands fa-js", desc: "Front-end interactivity and web app logic", chips: ["DOM", "Async"] },
    { name: "HTML & CSS", cat: "dev", level: 80, icon: "fa-brands fa-html5", desc: "Responsive UI, layouts, and accessible pages", chips: ["Responsive", "A11y"] },
    { name: "Node.js", cat: "dev", level: 72, icon: "fa-brands fa-node-js", desc: "Backend services and APIs using Node", chips: ["Back-end"] },
    { name: "Express", cat: "dev", level: 70, icon: "fa-solid fa-route", desc: "Routing, middleware, MVC-style apps", chips: ["Routing", "Middleware"] },
    { name: "REST API Development", cat: "dev", level: 72, icon: "fa-solid fa-plug", desc: "Designing and building RESTful APIs", chips: ["REST", "JSON"] },

    { name: "SQL", cat: "db", level: 80, icon: "fa-solid fa-database", desc: "Joins, queries, normalization, database design", chips: ["Joins", "3NF"] },
    { name: "MS SQL Server", cat: "db", level: 74, icon: "fa-solid fa-server", desc: "Procedures, triggers, security basics", chips: ["Stored procs", "Triggers"] },
    { name: "MongoDB", cat: "db", level: 72, icon: "fa-solid fa-leaf", desc: "Schema design, querying, performance-minded data structures", chips: ["Aggregation", "Indexes"] },

    { name: "Git/GitHub", cat: "tools", level: 75, icon: "fa-brands fa-github", desc: "Version control and collaboration", chips: ["Branching", "Commits"] },
    { name: "Visual Studio / VS Code", cat: "tools", level: 74, icon: "fa-solid fa-code", desc: "Daily development and debugging workflows", chips: ["Debug"] },
    { name: "R Programming", cat: "tools", level: 65, icon: "fa-brands fa-r-project", desc: "Analysis workflows and data exploration", chips: ["EDA"] },
    { name: "Python", cat: "tools", level: 70, icon: "fa-brands fa-python", desc: "Scripting and beginner-friendly ML foundations", chips: ["Scripting"] },

    { name: "Teamwork", cat: "soft", level: 86, icon: "fa-solid fa-people-group", desc: "Collaboration across diverse teams", chips: ["Collaboration"] },
    { name: "Attention to detail", cat: "soft", level: 84, icon: "fa-solid fa-eye", desc: "Reliable execution and clean finishing", chips: ["Quality"] },
    { name: "Adaptability", cat: "soft", level: 85, icon: "fa-solid fa-shuffle", desc: "Willingness to learn and grow quickly", chips: ["Learning"] },
    { name: "Time management", cat: "soft", level: 82, icon: "fa-regular fa-clock", desc: "Planning and delivering consistently", chips: ["Delivery"] },
    { name: "Professional communication", cat: "soft", level: 84, icon: "fa-regular fa-comments", desc: "Clear, respectful communication with stakeholders", chips: ["Clarity"] },
  ],

  projectCategories: [
    { id: "all", label: "All", icon: "fa-solid fa-layer-group" },
    { id: "bi", label: "BI & Dashboards", icon: "fa-solid fa-chart-column" },
    { id: "db", label: "Database", icon: "fa-solid fa-database" },
    { id: "web", label: "Web / APIs", icon: "fa-solid fa-globe" },
    { id: "ai", label: "AI / Learning", icon: "fa-solid fa-robot" },
  ],

  projects: [
    {
      name: "Business Intelligence Sustainability Analytics Dashboard (EcoTrade)",
      cat: "bi",
      year: "2025",
      stack: ["Power BI", "DAX", "RLS"],
      desc: "Developed a BI solution with DAX measures, role-level security, and interactive dashboards. Delivered insights on sustainability, customer behavior, and product performance.",
      github: "https://github.com/Phila408",
      image: "assets/projects/ecotrade-dashboard.png",
      tags: ["Power BI", "DAX", "RLS", "Dashboards"],
      note: "If you have a specific repo for EcoTrade, replace the GitHub link here."
    },
    {
      name: "Relational-Database-Design-SQLServer",
      cat: "db",
      year: "2025",
      stack: ["SQL Server", "ERD", "3NF"],
      desc: "Designed and normalized a relational database to 3NF with ERD, procedures, triggers, and security. Created a deployable SQL script with backup for reproducibility.",
      github: "https://github.com/Phila408/Relational-Database-Design-SQLServer",
      image: "assets/projects/sqlserver-design.png",
      tags: ["SQL Server", "3NF", "ERD", "Stored Procedures", "Triggers", "Security"],
    },
    {
      name: "amazon-mongodb-project",
      cat: "db",
      year: "2025",
      stack: ["MongoDB", "Distributed DB", "Performance"],
      desc: "Built a scalable MongoDB distributed database for an e-commerce marketplace. Designed schemas, implemented queries, and tested performance for real-world deployment.",
      github: "https://github.com/Phila408/amazon-mongodb-project",
      image: "assets/projects/amazon-mongodb-project.png",
      tags: ["MongoDB", "Schema Design", "Performance", "Queries"],
    },
    {
      name: "Heart Rate Monitoring & Analytics System",
      cat: "web",
      year: "2025",
      stack: ["Node.js", "WebSockets", "MongoDB", "GCP"],
      desc: "Building a backend using Node.js, WebSockets, and MongoDB for real-time streaming of athlete performance data. Implementing CI/CD with GitHub Actions and deployment on Google Cloud Platform.",
      github: "https://github.com/Phila408",
      image: "assets/projects/heart-rate-analytics.png",
      tags: ["Node.js", "WebSockets", "MongoDB", "Streaming", "CI/CD", "GCP"],
      note: "If you have a specific repo for this project, replace the GitHub link here."
    },
    {
      name: "Cipher - AI Python Teaching Assistant",
      cat: "ai",
      year: "2025",
      stack: ["HTML", "CSS", "JavaScript", "AI API"],
      desc: "Co-developed Cipher, an AI-driven Python learning assistant using HTML, CSS, and JavaScript for the front end. Integrated an AI API to provide real-time explanations, code examples, and debugging support.",
      github: "https://github.com/Phila408",
      image: "assets/projects/cipher-ai-assistant.png",
      tags: ["AI", "Education", "Web App", "Teaching Assistant"],
      note: "If you have a specific repo for Cipher, replace the GitHub link here."
    },
    {
      name: "Community Portal Project",
      cat: "web",
      year: "2025",
      stack: ["Node.js", "Express", "EJS", "Bootstrap 5"],
      desc: "Developed a dynamic 5-page community portal website with routing, a working contact form, and responsive UI. Implemented MVC principles and Bootstrap for clean design and maintainability.",
      github: "https://github.com/Phila408",
      image: "assets/projects/community-portal.png",
      tags: ["Node.js", "Express", "EJS", "Bootstrap", "MVC"],
      note: "If you have a specific repo for Community Portal, replace the GitHub link here."
    },
  ],

  constellation: {
    centerLabel: "Phila Hanong",
    clusters: [
      { id: "analytics", icon: "analytics", label: "Analytics", color: "#ff4fa6" },
      { id: "bi", label: "BI & Dashboards", color: "#a855f7" },
      { id: "db", label: "Databases", color: "#22c55e" },
      { id: "dev", label: "Software Dev", color: "#60a5fa" },
      { id: "tools", icon: "tools", label: "Tools", color: "#f59e0b" }
    ],
    nodes: [
      { id: "Power BI", cluster: "bi", weight: 0.95, blurb: "Dashboards, DAX measures, interactive reporting, RLS" },
      { id: "DAX", cluster: "bi", weight: 0.82, blurb: "Measure design, KPIs, insights" },
      { id: "Data Visualization", cluster: "analytics", weight: 0.80, blurb: "KPIs, storytelling, stakeholder clarity" },
      { id: "SQL", cluster: "db", weight: 0.84, blurb: "Joins, queries, normalization" },
      { id: "SQL Server", cluster: "db", weight: 0.78, blurb: "3NF, procedures, triggers, security" },
      { id: "MongoDB", cluster: "db", weight: 0.76, blurb: "Distributed design, querying, performance" },
      { id: "Node.js", cluster: "dev", weight: 0.72, blurb: "Back-end services, APIs, streaming" },
      { id: "WebSockets", cluster: "dev", weight: 0.66, blurb: "Real-time streaming and events" },
      { id: "JavaScript", cluster: "dev", weight: 0.74, blurb: "Web logic and interactivity" },
      { id: "HTML/CSS", cluster: "dev", weight: 0.78, blurb: "Responsive UI and clean layouts" },
      { id: "GitHub", cluster: "tools", weight: 0.70, blurb: "Version control and collaboration" },
      { id: "Python", cluster: "tools", weight: 0.68, blurb: "Scripting and beginner ML foundations" }
    ],
    links: [
      ["Power BI", "DAX"],
      ["Power BI", "Data Visualization"],
      ["SQL", "SQL Server"],
      ["MongoDB", "Node.js"],
      ["Node.js", "WebSockets"],
      ["JavaScript", "HTML/CSS"],
      ["GitHub", "Node.js"],
      ["GitHub", "Python"],
      ["SQL", "Power BI"],
      ["SQL", "Data Visualization"],
      ["MongoDB", "WebSockets"]
    ]
  }
};
