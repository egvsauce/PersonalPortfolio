import React from "react";
import { CgWorkAlt } from "react-icons/cg";
import { FaReact } from "react-icons/fa";
import { LuGraduationCap } from "react-icons/lu";
import ombrinImg from "@/public/ombrin.png";
import riscvImg from "@/public/riscv.png";
import azleadImg from "@/public/azlead.png";
import ombrinGabrielImg from "@/public/Ombrin Studios/gabriel.png";
import ombrinGameLobbyImg from "@/public/Ombrin Studios/gamelobby.png";
import ombrinAxeThrowingImg from "@/public/Ombrin Studios/axethrowingexample.png";
import riscvStudentViewImg from "@/public/RISC-V Web Assembly IDE/student_view.png";
import riscvGradingViewImg from "@/public/RISC-V Web Assembly IDE/grading_view.png";
import riscvTeacherViewImg from "@/public/RISC-V Web Assembly IDE/teacher_view.png";
import azleadProfilesImg from "@/public/AZ Lead Dashboard/profiles.png";
import azleadJobsImg from "@/public/AZ Lead Dashboard/jobs.png";
import azleadLeadsImg from "@/public/AZ Lead Dashboard/leads.png";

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
    tags: ["Vanilla JavaScript", "HTML", "CSS", "Flutter/Dart"],
    imageUrl: ombrinImg,
    projectUrl: "https://ombrinstudios.com",
    details: [
      {
        title: "Customer Websites & Branding",
        description:
          "Many AZ locals have no online presence or intentionality with their websites, we help lead them in a better direction with a bold visual identity, clear navigation, and a direct call-to-action to grow their business.",
        imageUrl: ombrinGabrielImg,
        imagePosition: "center center",
        imageFit: "contain",
      },
      {
        title: "Axe Throwing Software",
        description:
          "A mobile and web native app for axe throwing games and central admin controls. 8+ custom games with seasonal rotations and high quality effects that help make the axe throwing experience more memorable and invite players to return!",
        imageUrl: ombrinGameLobbyImg,
        imagePosition: "center center",
        imageFit: "contain",
      },
      {
        title: "Company Information",
        description:
          "I started this company with 2 of my best friends. We're all dedicated to helping our local community and finding ways to detach from corporations that are greedy and upcharge for every possible thing",
        imageUrl: ombrinAxeThrowingImg,
        imagePosition: "center 65%",
      },
    ],
  },
  {
    title: "RISC-V Web Assmebly IDE",
    description:
      "RISC-V Emulator and Teaching Platform where students can run labs, test code, and visualize their code running. Student Mode available for anyone to try out!",
    tags: ["React", "Next.js", "Python", "PostgreSQL", "Tailwind CSS"],
    imageUrl: riscvImg,
    projectUrl: "https://deployed-riscv.vercel.app/",
    details: [
      {
        title: "Editor Workspace",
        description:
          "The main workspace gives students a focused code editor for writing and testing RISC-V assembly programs.",
        imageUrl: riscvStudentViewImg,
        imagePosition: "left top",
      },
      {
        title: "Instructor View",
        description:
          "Instructors and TAs have access to course material, rosters, student grades, lab submissions, and direct ability to create and control the platform",
        imageUrl: riscvTeacherViewImg,
        imagePosition: "right top",
      },
      {
        title: "Grade Flow",
        description:
          "Instructors have the ability to view individual submissions to identify similarity and catch potential cheating.",
        imageUrl: riscvGradingViewImg,
        imagePosition: "left bottom",
      },
    ],
  },
  {
    title: "AZ Lead Dashboard",
    description:
      "A dashboard for entrepreneurs to find new clients anywhere in the world. If interested, please contact me for a demo.",
    tags: ["Vanilla JavaScript", "HTML", "CSS", "API Calls"],
    imageUrl: azleadImg,
    projectUrl: "",
    details: [
      {
        title: "Global Lead Search",
        description:
          "Although it was made for Arizona, this dashboard helps entrepreneurs search for potential clients across different locations and markets.",
        imageUrl: azleadLeadsImg,
        imagePosition: "left top",
        imageFit: "contain",
      },
      {
        title: "Client Discovery",
        description:
          "Using a custom scraper, apify, and google API calls, this dashboard can run multiple different search-jobs at the same time, finding potentially thousands of potential clients",
        imageUrl: azleadJobsImg,
        imagePosition: "center top",
        imageFit: "contain",
      },
      {
        title: "Custom Search Profiles",
        description:
          "Customizable profiles allow the user to describe exactly what they want to search for and what channels to navigate through. Results in much more specific clientele to be found",
        imageUrl: azleadProfilesImg,
        imagePosition: "right top",
        imageFit: "contain",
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
