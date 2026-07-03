import React from "react";
import { CgWorkAlt } from "react-icons/cg";
import { FaReact } from "react-icons/fa";
import { LuGraduationCap } from "react-icons/lu";
import ombrinImg from "@/public/ombrin.png";
import riscvImg from "@/public/riscv.png";
import azleadImg from "@/public/azlead.png";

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
    name: "Contact",
    hash: "#contact",
  },
] as const;

export const experiencesData = [
  {
    title: "Graduated bootcamp",
    location: "Miami, FL",
    description:
      "I graduated after 6 months of studying. I immediately found a job as a front-end developer.",
    icon: React.createElement(LuGraduationCap),
    date: "2019",
  },
  {
    title: "Front-End Developer",
    location: "Orlando, FL",
    description:
      "I worked as a front-end developer for 2 years in 1 job and 1 year in another job. I also upskilled to the full stack.",
    icon: React.createElement(CgWorkAlt),
    date: "2019 - 2021",
  },
  {
    title: "Full-Stack Developer",
    location: "Houston, TX",
    description:
      "I'm now a full-stack developer working as a freelancer. My stack includes React, Next.js, TypeScript, Tailwind, Prisma and MongoDB. I'm open to full-time opportunities.",
    icon: React.createElement(FaReact),
    date: "2021 - present",
  },
] as const;

export const projectsData = [
  {
    title: "Ombrin Studios",
    description:
      "Co-founded a local creative studio helping businesses with branding, online presence, software, and gaming services.",
    tags: ["Vanilla JavaScript", "HTML", "CSS"],
    imageUrl: ombrinImg,
    projectUrl: "https://ombrinstudios.com",
    details: [
      {
        title: "Hero and Brand Direction",
        description:
          "The landing experience leads with a bold visual identity, clear navigation, and a direct call-to-action for local businesses.",
        imageUrl: ombrinImg,
        imagePosition: "left top",
      },
      {
        title: "Services Snapshot",
        description:
          "The site frames Ombrin around online presence, branding, e-commerce, SEO, analytics, UI/UX, and web design support.",
        imageUrl: ombrinImg,
        imagePosition: "center top",
      },
      {
        title: "Responsive Presentation",
        description:
          "The layout uses a wide, image-forward design so the studio's personality is visible before users start scrolling.",
        imageUrl: ombrinImg,
        imagePosition: "right top",
      },
    ],
  },
  {
    title: "RISC-V Web Assmebly IDE",
    description:
      "RISC-V Emulator where students can run labs, test code, and visualize their code running",
    tags: ["React", "Next.js", "Python", "PostgreSQL", "Tailwind CSS"],
    imageUrl: riscvImg,
    projectUrl: "https://deployed-riscv.vercel.app/",
    details: [
      {
        title: "Editor Workspace",
        description:
          "The main workspace gives students a focused code editor for writing and testing RISC-V assembly programs.",
        imageUrl: riscvImg,
        imagePosition: "left top",
      },
      {
        title: "Lab Instructions",
        description:
          "Instruction and preset panels sit beside the editor so students can follow labs without leaving the emulator.",
        imageUrl: riscvImg,
        imagePosition: "right top",
      },
      {
        title: "Run and Grade Flow",
        description:
          "Controls for running, stepping, resetting, grading, and reviewing submissions keep the lab workflow in one place.",
        imageUrl: riscvImg,
        imagePosition: "left bottom",
      },
    ],
  },
  {
    title: "AZ Lead Dashboard",
    description:
      "A dashboard for entrepreneurs to find new clients anywhere in the world.",
    tags: ["Vanilla JavaScript", "HTML", "CSS", "API Calls"],
    imageUrl: azleadImg,
    projectUrl: "",
    details: [
      {
        title: "Global Lead Search",
        description:
          "The dashboard helps entrepreneurs search for potential clients across different locations and markets.",
        imageUrl: azleadImg,
        imagePosition: "left top",
      },
      {
        title: "API-Driven Results",
        description:
          "Vanilla JavaScript powers API calls that pull lead data into a focused, browser-based workflow.",
        imageUrl: azleadImg,
        imagePosition: "center top",
      },
      {
        title: "Client Discovery",
        description:
          "The interface is built for quickly scanning opportunities and finding useful prospects without extra setup.",
        imageUrl: azleadImg,
        imagePosition: "right top",
      },
    ],
  },
] as const;

export const skillsData = [
  "JavaScript",
  "React",
  "Next.js",
  "Git",
  "HTML/CSS",
  "SQL",
  "Python",
  "Java",
  "C/C++",
  "C#",
  "Flask",
  "FastAPI",
  "LangGraph",
  "AI Integration",
  "UI/UX",
] as const;
