/* ============================================================
   data.js — EDIT THIS FILE ONLY to update the portfolio.
   Add a skill, project or certificate here and it appears
   on the site instantly. No HTML/CSS changes needed.
   ============================================================ */

const RESUME = {
  name: "Lakshmi Pavitra Battula",
  firstName: "Pavitra",
  role: "Full Stack Developer · SDE Aspirant",
  tagline: "I build clean, thoughtful software — from ML-powered chatbots to modern web apps.",
  location: "Nandyal, Andhra Pradesh, India",
  email: "pavithrareddybatthula@gmail.com",

  /* Paste your resume link here (Google Drive / PDF URL). Leave "" until ready. */
  resumeUrl: "https://drive.google.com/file/d/1KPFJoDOsp1H6b58uoz-x1OtRRJqpXP--/view?usp=sharing",

  links: {
    linkedin: "https://www.linkedin.com/in/lakshmi-pavitra",
    github: "https://github.com/Pavireddy1511",
    leetcode: "https://leetcode.com/u/9N7I2Lc48u/",
  },

  about: [
    "Hi! I'm Lakshmi Pavitra, a B.Tech student in Computer Science & Engineering (Business Systems) with a strong foundation in software development, data structures and algorithms.",
    "I work confidently across Python, JavaScript and C, with hands-on experience in database management, API development and machine learning. I care about problem-solving, clean code, and learning emerging technologies.",
    "I'm currently looking for opportunities as a Full Stack Developer or Software Development Engineer where I can contribute, learn and grow.",
  ],

  aboutStats: [
    { value: "8.8", label: "CGPA" },
    { value: "2027", label: "Graduating" },
    { value: "5+", label: "Certifications" },
    { value: "DSA", label: "Daily practice" },
  ],

  education: [
    {
      degree: "B.Tech — Computer Science & Engineering (Business Systems)",
      school: "Rajeev Gandhi Memorial College of Engineering and Technology",
      place: "Nandyal, Andhra Pradesh",
      period: "2023 — 2027 (Expected)",
      detail: "CGPA: 8.8 / 10 · Coursework in Data Structures, Algorithms, DBMS, Machine Learning and Web Technologies.",
    },
  ],

  experience: [
    {
      title: "Machine Learning Project — Agriculture Helper Chatbot",
      org: "Academic Project · Developer",
      period: "2025",
      points: [
        "Designed and built an AI chatbot that answers farmers' agriculture queries and gives basic crop guidance.",
        "Implemented NLP techniques for intent detection, query handling and conversational responses.",
        "Focused on simple, accessible UX so non-technical users can get help easily.",
      ],
    },
    {
      title: "Research Project — Privacy-Preserving AI",
      org: "Academic Research · Federated Learning",
      period: "2025",
      points: [
        "Explored federated learning for secure, decentralized model training across multiple systems.",
        "Trained models while keeping raw data private on each device — no central data collection.",
        "Built a working understanding of distributed learning and privacy-preserving AI techniques.",
      ],
    },
    {
      title: "Hackathons & Project Expos",
      org: "Team Member / Participant",
      period: "2023 — Present",
      points: [
        "Collaborated in time-boxed teams to prototype and present working solutions.",
        "Practised rapid problem-solving, version control with Git/GitHub and live demos.",
      ],
    },
  ],

  /* Add a new skill: just append a string to any list below. */
  skills: [
    { group: "Programming", icon: "{ }", items: ["Python", "C", "Java", "JavaScript", "Data Structures & Algorithms"] },
    { group: "Web Development", icon: "</>", items: ["HTML", "CSS", "ReactJS", "FastAPI", "MongoDB", "SQLite", "REST APIs"] },
    { group: "AI / ML", icon: "◎", items: ["Machine Learning", "NLP", "Federated Learning", "Jupyter Notebook"] },
    { group: "Tools & Deployment", icon: "⌘", items: ["Git & GitHub", "VS Code", "Netlify", "Vercel"] },
    { group: "Soft Skills", icon: "✦", items: ["Teamwork", "Leadership", "Adaptability", "Communication", "Patience"] },
    { group: "Languages", icon: "❝", items: ["English", "Telugu"] },
  ],

  projects: [
    {
      title: "Agriculture Helper Chatbot",
      tag: "AI · NLP",
      tech: ["Python", "NLP", "Machine Learning"],
      desc: "An AI chatbot that assists farmers with agriculture-related queries and basic crop guidance. Uses natural language processing for user interaction and query handling, with a focus on simple, accessible support for agricultural problem-solving.",
      link: "https://github.com/Pavireddy1511",
    },
    {
      title: "Privacy-Preserving AI with Federated Learning",
      tag: "Research · ML",
      tech: ["Python", "Machine Learning", "Federated Learning"],
      desc: "Explored federated learning for secure, decentralized machine learning. Trained models while maintaining data privacy across multiple systems, building deep understanding of distributed and privacy-preserving AI.",
      link: "https://github.com/Pavireddy1511",
    },
  ],

  extracurriculars: [
    "Participated in national-level technical events",
    "Active member of department activities",
    "Attended technical seminars and webinars",
    "Worked on academic and mini projects",
    "Participated in hackathons and project expos",
  ],

  certifications: [
    {
      name: "AWS Certified Cloud Practitioner",
      issuer: "Amazon Web Services",
      note: "Cloud computing fundamentals",
      link: "https://aws.amazon.com/verification",
    },
    {
      name: "Cryptography",
      issuer: "NPTEL",
      note: "Network security & cryptographic techniques",
      link: "https://nptel.ac.in/noc/E_Certificate/NOC26CS57S105070050204745098",
    },
    {
      name: "Internet of Things (IoT)",
      issuer: "NPTEL",
      note: "IoT architecture & applications",
      link: "https://nptel.ac.in/noc/E_Certificate/NPTEL25CS44S15320063904366252",
    },
    {
      name: "Soft Skills",
      issuer: "NPTEL",
      note: "Professional communication & workplace skills",
      link: "https://nptel.ac.in/noc/E_Certificate/NPTEL25HS159S46480122210712826",
    },
  ],

  /* Lines typed in the hero, one after another. */
  heroTyping: [
    "Full Stack Developer",
    "SDE Aspirant",
    "Python · JavaScript · C",
    "ML & NLP Explorer",
    "Problem Solver",
  ],

  /* Lines typed live in the "Live Writing" terminal section. */
  liveWriting: [
    "const dev = new Engineer('Lakshmi Pavitra');",
    "dev.study('B.Tech CSE & Business Systems', { cgpa: 8.8 });",
    "dev.code(['Python', 'JavaScript', 'C', 'Java']);",
    "dev.build('Agriculture Helper Chatbot');  // NLP + ML",
    "dev.research('Federated Learning');       // privacy-first AI",
    "dev.solve('DSA problems on LeetCode');",
    "dev.deploy(['Netlify', 'Vercel']);",
    "dev.seek('Full Stack / SDE opportunities');",
    "while (alive) { dev.learn(); dev.grow(); }",
  ],
};
