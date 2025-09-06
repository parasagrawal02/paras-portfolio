import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  typescript,
  html,
  css,
  reactjs,
  redux,
  tailwind,
  nodejs,
  mongodb,
  git,
  figma,
  docker,
  meta,
  starbucks,
  tesla,
  shopify,
  carrent,
  jobit,
  tripguide,
  threejs,
  androidos,
  nodejscompany,
  reactnative,
  html5,
  agriconnect,
  fashion,
  coffee,
  paras
} from "../assets";

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "Work",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "Web Developer",
    icon: web,
  },
  {
    title: "React Native Developer",
    icon: mobile,
  },
  {
    title: "Backend Developer",
    icon: backend,
  },
  {
    title: "Content Creator",
    icon: creator,
  },
];

const technologies = [
  {
    name: "HTML 5",
    icon: html,
  },
  {
    name: "CSS 3",
    icon: css,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "TypeScript",
    icon: typescript,
  },
  {
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "Redux Toolkit",
    icon: redux,
  },
  {
    name: "Tailwind CSS",
    icon: tailwind,
  },
  {
    name: "Node JS",
    icon: nodejs,
  },
  {
    name: "MongoDB",
    icon: mongodb,
  },
  {
    name: "Three JS",
    icon: threejs,
  },
  {
    name: "git",
    icon: git,
  },
  {
    name: "figma",
    icon: figma,
  },
  {
    name: "docker",
    icon: docker,
  },
];

const experiences = [
  {
    title: "React.js Developer(Freelance)",
    company_name: "Self-Employed",
    icon: reactnative,
    iconBg: "#383E56",
    date: "March 2020 - April 2021",
    points: [
      "Built custom, high-performance UIs using React.js for multiple client websites.",
      "Integrated APIs and third-party services to enable dynamic functionality.",
      "Delivered responsive, accessible web apps tailored to business needs.",
      "Communicated directly with clients to understand and execute requirements.",
    ],
  },
  {
    title: "Android Developer (Freelance)",
    company_name: "Self-Employed",
    icon: androidos,
    iconBg: "#E6DEDD",
    date: "Jan 2021 - Feb 2022",
    points: [
      "Built Android apps using React Native with smooth navigation and optimized performance.",
      "Implemented push notifications, local storage, and real-time updates.",
      "Published apps for testing and deployment through Android builds.",
      "Debugged issues and improved app reliability across devices.",
    ],
  },
  {
    title: "Web Developer(Freelance)",
    company_name: "Self-Employed",
    icon: html5,
    iconBg: "#383E56",
    date: "Jan 2022 - Jan 2023",
    points: [
      "Designed and developed static and dynamic websites for personal brands and startups.",
      "Used HTML, CSS, JS, Tailwind, and responsive design principles.",
      "Optimized for SEO and performance.",
      "Delivered websites in under 3 days as per client timelines.",
    ],
  },
  {
    title: "Full stack Developer(Freelance)",
    company_name: "Self-Employed",
    icon: nodejscompany,
    iconBg: "#E6DEDD",
    date: "Jan 2023 - Present",
    points: [
      "Developed complete web applications using MERN (MongoDB, Express, React, Node.js).",
      "Handled both frontend and backend logic with secure authentication and data handling.",
      "Deployed projects using Vercel, Netlify, and Render.",
      "Collaborated on GitHub and delivered clean, maintainable code.",
    ],
  },
];

const testimonials = [
  {
    testimonial:
      "Paras transformed our outdated website into a professional modern, user-friendly platform. The design is clean, fast, and exactly what we needed to impress our customers.",
    name: "Priya Sharma",
    designation: "CEO",
    company: "Nova Retail",
    image: "https://goodhomes.wwmindia.com/content/2022/may/ms-angelique-dhama.jpg",
  },
  {
    testimonial:
      "Working with Paras was seamless. He understood our requirements, communicated clearly, and delivered the project ahead of schedule.",
    name: "Rohit Mehta",
    designation: "Product Manager",
    company: "TechEdge Solutions",
    image: "https://img.freepik.com/premium-photo/happy-indian-business-man-leader-manager-standing-office-headshot-portrait_562687-3375.jpg",
  },
  {
    testimonial:
      "After Paras optimized our website, our conversion rate improved by 40%. His expertise in both frontend and backend saved us months of work.",
      
    name: "Neha Kapoor",
    designation: "CTO",
    company: "BrightPath Enterprises",
    image: "https://mercadoeconsumo.com.br/wp-content/uploads/2025/08/Nestle-Tatianna-Perri-1.jpg",
  },
];

const projects = [
  {
    name: "Car Rent",
    description:
      "Web-based platform that allows users to search, book, and manage car rentals from various providers, providing a convenient and efficient solution for transportation needs.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "mongodb",
        color: "green-text-gradient",
      },
      {
        name: "tailwind",
        color: "pink-text-gradient",
      },
    ],
    image: carrent,
    source_code_link: "https://github.com/parasagrawal02?tab=repositories",
  },
  {
    name: "Job IT",
    description:
      "Web application that enables users to search for job openings, view estimated salary ranges for positions, and locate available jobs based on their current location.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "restapi",
        color: "green-text-gradient",
      },
      {
        name: "scss",
        color: "pink-text-gradient",
      },
    ],
    image: jobit,
    source_code_link: "https://github.com/parasagrawal02?tab=repositories",
  },
  {
    name: "Trip Guide",
    description:
      "A comprehensive travel booking platform that allows users to book flights, hotels, and rental cars, and offers curated recommendations for popular destinations.",
    tags: [
      {
        name: "nextjs",
        color: "blue-text-gradient",
      },
      {
        name: "supabase",
        color: "green-text-gradient",
      },
      {
        name: "css",
        color: "pink-text-gradient",
      },
    ],
    image: tripguide,
    source_code_link: "https://github.com/parasagrawal02?tab=repositories",
  },
  {
    name: "Agriconnect",
    description:
      "AgriConnect is a platform that directly connects farmers with retailers within 100 km, boosting farmer profits and providing market updates with AI-powered insights.",
    tags: [
      {
        name: "nextjs",
        color: "blue-text-gradient",
      },
      {
        name: "mongodb",
        color: "green-text-gradient",
      },
      {
        name: " tailwind",
        color: "pink-text-gradient",
      },
    ],
    image: agriconnect,
    source_code_link: "https://github.com/parasagrawal02?tab=repositories",
  },
  {
    name: "Cafe Bliss – Modern Café",
    description:
      "A responsive cafe website with an elegant menu display, online booking feature, and contact form.Built with React.js, optimized for both desktop and mobile users.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "supabase",
        color: "green-text-gradient",
      },
      {
        name: "css",
        color: "pink-text-gradient",
      },
    ],
    image: coffee,
    source_code_link: "https://github.com/parasagrawal02?tab=repositories",
  },
  {
    name: "Urban – Clothing Brand ",
    description:
      "A modern e-commerce website for a clothing brand featuring product categories, shopping cart, and responsive design. and integrated with a mock payment gateway.",
    tags: [
      {
        name: "nodejs",
        color: "blue-text-gradient",
      },
      {
        name: "supabase",
        color: "green-text-gradient",
      },
      {
        name: "bootstrap",
        color: "pink-text-gradient",
      },
    ],
    image: fashion,
    source_code_link: "https://github.com/parasagrawal02?tab=repositories",
  },
];

export { services, technologies, experiences, testimonials, projects };
