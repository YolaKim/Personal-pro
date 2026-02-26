export const PALETTE = ["#F2C447", "#F76218", "#FF1D68", "#B10065", "#740580"];
export const col = (i) => PALETTE[i % PALETTE.length];

export const PERSONAL = [
  { field: "Full Name", value: "Yolanda Muchineripi" },
  { field: "Role", value: "Web Developer & Student" },
  { field: "Location", value: "Harare, Zimbabwe" },
  { field: "Languages", value: "English, Shona" },
  { field: "Interests", value: "Design, Creativity, Travelling" },
  { field: "Email", value: "ykmuchineripi@gmail.com" },
];

export const SKILLS = [
  { name: "HTML & CSS", level: 95 },
  { name: "React / Next.js", level: 90 },
  { name: "JavaScript / TypeScript", level: 86 },
  { name: "UI / UX Design & Figma", level: 88 },
  { name: "Node.js / Express", level: 78 },
  { name: "Database (SQL / NoSQL)", level: 74 },
  { name: "Git & DevOps Basics", level: 80 },
];

export const PROJECTS = [

  {
    title: "Ludo Game",
    category: "Game Development",
    desc: "Classic Ludo board game built with JavaScript and HTML/CSS for interactive play.",
    tags: ["JavaScript", "HTML", "CSS"],
    year: "2025",
    image: "/projects/ludo.jpg",
    demo: "https://yolandamuchineripi.sigmasystems.co.zw/Projects/Ludo%20game%20assignment",
    github: "https://github.com/YolaKim/Ludo-Game",
  },
  {
    title: "Tip Calculator",
    category: "Utility App",
    desc: "Simple tip calculator web app to quickly calculate tips and split bills.",
    tags: ["JavaScript", "HTML", "CSS"],
    year: "2025",
    image: "/projects/tipcalc.jpg",
    demo: "https://yolandamuchineripi.sigmasystems.co.zw/Projects/calculator%20assignment",
    github: "https://github.com/YolaKim/Tip-Calculator",
  },
  {
    title: "Age Checker",
    category: "Utility App",
    desc: "Web app to calculate user's age based on date of birth input.",
    tags: ["JavaScript", "HTML", "CSS"],
    year: "2025",
    image: "/projects/agechecker.jpg",
    demo: "https://yolandamuchineripi.sigmasystems.co.zw/Projects/javascript%20age%20assignment",
    github: "https://github.com/YolaKim/Age-Checker",
  },
  {
    title: "My Mentor",
    category: "Personal Project",
    desc: "Project documenting my mentorship journey and key learnings from mentors.",
    tags: ["HTML", "CSS", "JavaScript"],
    year: "2025",
    image: "/projects/mentor.png",
    demo: "https://yolandamuchineripi.sigmasystems.co.zw/Projects/MY%20MENTOR",
    github: "https://github.com/YolaKim/mentor-bio",
  },
  {
    title: "Mixins Practice",
    category: "SASS/SCSS",
    desc: "Practice project creating reusable SASS mixins for headings, body text, and layout.",
    tags: ["SASS", "SCSS", "CSS"],
    year: "2025",
    image: "/projects/Mixins.jpg",
    demo: "https://yolandamuchineripi.sigmasystems.co.zw/Projects/mixins%20assignment",
    github: "https://github.com/YolaKim/Mixins"
  },
  {
    title: "Ludo Game with React",
    category: "React Project",
    desc: "Rebuilt the classic Ludo game using React for dynamic UI updates and state management.",
    tags: ["React", "JavaScript", "CSS"],
    year: "2024",
    image: "/projects/ludoreact.jpg",
    demo: "https://ludo-react.netlify.app/",
    github: "https://github.com/YolaKim/Ludo-react",
  },
  {
    title: "Array Loop Practice",
    category: "JavaScript Practice",
    desc: "Small project demonstrating different ways to loop over arrays and display data on the web page.",
    tags: ["JavaScript", "HTML", "CSS"],
    year: "2025",
    image: "/projects/arrayloop.jpg",
    demo: "https://yolandamuchineripi.sigmasystems.co.zw/Projects/array%20loop%20assignment",
    github: "https://github.com/YolaKim/Array-Loop",
  },
  {
    title: "SASS & Bootstrap Project",
    category: "Frontend Development",
    desc: "Website built using SASS for styling and Bootstrap for responsive layouts.",
    tags: ["SASS", "Bootstrap", "HTML", "CSS"],
    year: "2025",
    image: "/projects/bootsrapsass.jpg",
    demo: "https://yolandamuchineripi.sigmasystems.co.zw/profile",
    github: "https://github.com/YolaKim/Sass-Bootstrap"
  },
  {
    title: "My Bio",
    category: "Personal Website",
    desc: "Simple personal bio webpage detailing my skills, experience, and projects.",
    tags: ["HTML", "CSS", "JavaScript"],
    year: "2025",
    image: "/projects/mybio.png",
    demo: "https://yolandamuchineripi.sigmasystems.co.zw/Projects/My%20Bio",
    github: "https://github.com/YolaKim/My-Bio-first"
  },
  {
    title: "Responsive Website",
    category: "Web Design",
    desc: "Fully responsive website compatible with desktop, tablet, and mobile devices.",
    tags: ["HTML", "CSS", "JavaScript", "Bootstrap"],
    year: "2025",
    image: "/projects/website.jpg",
    demo: "#",
    github: "https://github.com/YolaKim/Responsive-website",
  },
  {
    title: "My Personal Project",
    category: "Personal Project",
    desc: "A unique personal project showcasing my skills and creativity.",
    tags: ["HTML", "CSS", "JavaScript"],
    year: "2025",
    image: "/projects/firstpro.jpg",
    demo: "https://yolandamuchineripi.sigmasystems.co.zw/Projects/My%20Personal%20Project",
    github: "https://github.com/YolaKim/Personal-pro",
  },
  {
    title: "My First React App",
    category: "React Project",
    desc: "The first web application I built using React, demonstrating component-based architecture.",
    tags: ["React", "JavaScript", "CSS"],
    year: "2025",
    image: "/projects/firstapp.jpg",
    demo: "https://steady-fox-30bfd0.netlify.app/",
    github: "https://github.com/YolaKim/financial-tracker",
  },
  {
    title: "The Box",
    category: "CSS Practice",
    desc: "CSS box assignment project demonstrating box model concepts.",
    tags: ["CSS", "HTML"],
    year: "2025",
    image: "/projects/cssbox.jpg",
    demo: "https://yolandamuchineripi.sigmasystems.co.zw/Projects/css%20box%20assignment",
    github: "https://github.com/YolaKim/Css-Box",
  },
  {
    title: "Robot Freq",
    category: "JavaScript Project",
    desc: "Robot frequency project.",
    tags: ["JavaScript", "HTML", "CSS"],
    year: "2025",
    image: "/projects/robot.jpg",
    demo: "https://yolandamuchineripi.sigmasystems.co.zw/Projects/Robot%20Freq",
    github: "https://github.com/YolaKim/Robot-freq",
  },
];

export const REVIEWS = [
  {
    name: "Tendai Moyo",
    role: "CTO, RemitEasy",
    text: "Yolanda delivered beyond our expectations. The dashboard handles thousands of transactions daily without a hitch. Her attention to both performance and visual polish is truly rare.",
    initials: "TM",
  },
  {
    name: "Aisha Kamara",
    role: "Founder, ScholarPath",
    text: "Working with Yolanda was an absolute pleasure. She understood our mission immediately and translated it into a product that students genuinely love using. The best developer I've worked with.",
    initials: "AK",
  },
  {
    name: "Dr. Farai Chikwanda",
    role: "Director, HealthPulse",
    text: "Our clinic system went from chaos to clarity. Yolanda took a complex brief and delivered a clean, intuitive interface that our medical staff — not tech people — picked up instantly.",
    initials: "FC",
  },
  {
    name: "Ngoni Sithole",
    role: "Lead Designer, Zviwa",
    text: "Yolanda bridged design and engineering beautifully. She pushed back thoughtfully when something wasn't right and always came with solutions. I'd work with her again in a heartbeat.",
    initials: "NS",
  },
  {
    name: "Miriam Osei",
    role: "CEO, TalentBridge",
    text: "We launched on time, under budget, and with a product investors immediately praised for its UX. Yolanda is professional, communicative, and technically exceptional.",
    initials: "MO",
  },
];

export const FILTERS = ["All", "FinTech", "EdTech", "E-Commerce", "HealthTech"];
export const NAV_LINKS = ["About", "Work", "Reviews", "Contact"];

export const SOCIALS = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/yolandamuchineripi", icon: "💼" },
  { label: "TikTok", href: "https://www.tiktok.com/@yolahkimber06", icon: "🎵" },
  { label: "Facebook", href: "https://www.facebook.com/yolandakimberlymuchiner", icon: "📘" },
];