import React from "react";
import { CgWorkAlt } from "react-icons/cg";
import { LuGraduationCap } from "react-icons/lu";

import sushi from "../../public/sushi.png";
import firebaseGalery from "../../public/firebaseGalery.jpg";
import devPetshop from "../../public/devPetShop.png";
import masterAi from "../../public/master-ai.png";
import evo from "../../public/evo.png";
import swiftlypark from '../../public/swiftlyPark.png';
import prontoja from '../../public/prontoja.png';

export const links = [
  {
    name: "Home",
    hash: "#home",
  },
  {
    name: "About",
    hash: "#about",
  },
  {
    name: "Projects",
    hash: "#projects",
  },
  {
    name: "Skills",
    hash: "#skills",
  },
  {
    name: "Experience",
    hash: "#experience",
  },
  {
    name: "Contact",
    hash: "#contact",
  },
] as const;

export const experiencesData = [
  {
    title: "Analise e Desenvolvimento de Sistemas",
    location: "Porto Alegre - RS",
    description:
      "My graduation degree is still in progress.",
    icon: React.createElement(LuGraduationCap),
    date: "2023 - 🚀",
  },
  {
    title: "Full-Stack Developer as Contaagil",
    location: "Canoas - RS (Remote)",
    description:
      "I worked as a full-stack developer and support analyst for 7 months. It was my first experience, where I learned a lot about Git, Git Flow, PHP, and the Scrum methodology. I also upskilled my front-end skills.",
    icon: React.createElement(CgWorkAlt),
    date: "2023 - 2024",
  },
  {
    title: "Front End Jr Developer at Santins",
    location: "Porto Alegre, RS (Remote)",
    description:
      "One of my amazing experiences as a web developer I was working extensively with WordPress, some Laravel, and Vue.js. Here, I developed larger projects like Nora Teixeira, Avanti, Rossi, Baldo, and assisted in refactoring Redemac. One of my pleasures of working here was building campaigns like Prasuperar and Empresa Gaúcha, where we found a way to help our state and people who need donations.",
      icon: React.createElement(CgWorkAlt),
      date: "2023 - 2024",
  },
  {
    title: "Front End Jr Developer at Agência Digital Fox3",
    location: "Porto Alegre, RS (On-Site)",
    description:
      "I migrated to this company to deepen my knowledge of WordPress. Since then, I’ve developed numerous projects for amazing and large companies, such as Ze Pneus, and refactored Italinea Class Moveis. Additionally, I’ve provided maintenance for various existing and legacy systems & sites, including Pixels Pub and others built on Magento. I was also hired to migrate some systems to React and Laravel, so I’m continuously expanding my skill set.",
      icon: React.createElement(CgWorkAlt),
      date: "08/2024 - 11/2024",
  },
  {
    title: "Assitente de Suporte at Able",
    location: "Porto Alegre, RS (Remote)",
    description:
      "Provided technical support to internal users through multiple channels, managed ticket creation, assisted in training new employees, and resolved customer issues and inquiries.",
      icon: React.createElement(CgWorkAlt),
      date: "11/2024 - 05/2025",
  },
  {
    title: "Support Analyst at Teletoner",
    location: "Porto Alegre, RS (On-Site)",
    description:
        "Provided L1/L2 support for hardware, software, and networks; configured and managed print solutions (DocMps, PJA, PrintSafe); developed internal Python tools and Power BI dashboards to automate workflows and enhance efficiency.",
    icon: React.createElement(CgWorkAlt),
    date: "06/2025 - Now",
  },
] as const;

export const projectsData = [
  {
    title: "SwiftlyPark",
    url: "https://github.com/gabrielpovoa/swiftlypark/",
    description:
      "PHP based project, parking management (Cars,Bikes, Trucks and Apps as Uber).",
    tags: ["PHP", "Javascript", "MVC", "Composer", "MySQL",],
    imageUrl: swiftlypark,
  },
  {
    title: "ProntoJá",
    url: "https://prontoja.vercel.app/",
    description:
        "Platform for hiring specialized technical services — such as land clearing, communication tower maintenance, aviation lighting installation, general repairs, and automatic gate installation.",
    tags: ["NextJS", "ChatGPT", "TailwindCSS", "Typescript"],
    imageUrl: prontoja,
  },
  {
    title: "Learning how to use Chat GPT",
    url: "https://master-ai-use.vercel.app/",
    description:
      "A web application designed to demonstrate how artificial intelligence works and how to maximize its potential.",
    tags: ["React", "TypeScript", "Next.js", "shadcn-ui", "Tailwind", ],
    imageUrl: masterAi,
  },
  {
    title: "Practice: Refactoring an WP site",
    url: "https://refactor-evo-one.vercel.app/",
    description:
      "I decided to refactor a random website and chose Evo One. I rebuilt this website using Next.js.",
    tags: ["React", "TypeScript", "Next.js", "Tailwind", ],
    imageUrl: evo,
  },
  {
    title: "Sushi",
    url: "https://gabrieldelsushi.vercel.app/",
    description:
      "A project that was supposed to be only a prototype, made with mates from the university.",
    tags: ["React", "TypeScript", "Next.js", "shadcn-ui", "Tailwind", "ZOD", "React Hook Form", "WhatsApp API"],
    imageUrl: sushi,
  },
  {
    title: "Firebase Gallery",
    url: "https://github.com/gabrielpovoa/gallery-firebase-app",
    description:
      "A public web app for quick upload of images.",
    tags: ["React", "TypeScript", "FireBase", "UUID", "Styled-Components"],
    imageUrl: firebaseGalery,
  },
  {
    title: "DevPetShop",
    url: "https://github.com/gabrielpovoa/node-ts-canil",
    description:
      "Petshop website developed using mvc concepts",
    tags: ["Node", "TypeScript", "css", "MVC", "Express", "Mustache"],
    imageUrl: devPetshop,
  },
  
] as const;

export const skillsData = [
  "HTML",
  "CSS",
  "JavaScript",
  "TypeScript",
  "React",
  "React Native",
  "Next.js",
  "Node.js",
  "Git",
  "GitLab",
  "GitFlow",
  "WordPress",
  "Elementor Pro",
  "Ajax",
  "FileZilla",
  "PHP",
  "Python",
  "AI Prompting",
  "Styled-Components",
  "Shadcn/UI",
  "Tailwind CSS",
  "Framer Motion",
  "Zod",
  "Axios",
  "TanStack Query",
  "MySQL",
  "Redux",
  "Express",
  "Docker",
  "Docker Compose",
  "Linux",
  "Zendesk",
  "Power BI",
] as const;