"use client";

import React from "react";
import SectionHeading from "./section-heading";
import { motion } from "framer-motion";
import { useSectionInView } from "@/lib/hooks";
import Image from "next/image";
import gradpicImg from "@/public/gradpic.jpg";

export default function About() {
  const { ref } = useSectionInView("About");

  return (
    <motion.section
      ref={ref}
      id="about"
      className="mx-auto mb-28 max-w-6xl px-6 sm:mb-40"
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.175 }}
    >

      {/* Top label + title */}
      <div className="text-center">
        <p className="text-xs uppercase tracking-[0.2em] text-gray-500">
          My background
        </p>
        <SectionHeading>About Me</SectionHeading>
      </div>

      {/* Content area */}
      <div className="mt-8 grid gap-10 md:grid-cols-2 md:items-stretch">
        <div className="flex overflow-hidden rounded-3xl bg-[#26285A]/70 shadow-xl ring-1 ring-white/20">
          <Image
            src={gradpicImg}
            alt="Ethan at graduation"
            quality={95}
            className="h-[18rem] w-full object-cover object-[center_34%] md:h-[19rem] md:object-[center_38%] lg:object-[center_34%]"
          />
        </div>

        {/* Text */}
        <div className="grid gap-3 bg-[#640008]/70 rounded-3xl ring-3 ring-black/5 lg:h-[19rem] lg:overflow-hidden">
          <p className="text-gray-200 leading-relaxed rounded-xl px-5 pt-5">
            Hello! I&apos;m{" "}
            <span className="font-semibold">Ethan Vasquez</span>, a Computer
            Science student and software engineer focused on building clean,
            efficient, and reliable products. I have hands-on
            experience with{" "}
            <span className="rounded px-1 bg-gradient-to-r from-fuchsia-500/15 to-purple-500/15 text-purple-700 dark:text-purple-300">
              full-stack development
            </span>
            ,{" "}
            <span className="rounded px-1 bg-gradient-to-r from-sky-500/15 to-cyan-500/15 text-sky-700 dark:text-sky-300">
              UI engineering
            </span>
            , and{" "}
            <span className="rounded px-1 bg-gradient-to-r from-amber-500/15 to-yellow-500/15 text-amber-700 dark:text-amber-300">
              agile workflows
            </span>
            .
          </p>
          <p className="text-gray-200 leading-relaxed rounded-xl px-5 pb-5">
      I&apos;m passionate about learning new technologies and optimizing how data moves through systems. Courses like Data Structures & Algorithms and Theoretical Computer Science strengthened my interest in state management and system efficiency.
          </p>
        </div>
      </div>

      {/* Cards row (Education + Skills) */}
      <div className="mt-12 grid gap-6 sm:grid-cols-2">
        {/* Education Card */}
        <div className="rounded-3xl bg-[#26285A]/70 text-gray-200 p-8 shadow-md border border-white/10">
          <h3 className="flex items-center gap-3 text-xl font-semibold mb-4">
            <span className="text-pink-400">🎓</span>
            Education
          </h3>
          <div className="space-y-1 text-gray-300">
            <div className="flex gap-1">
              <p>Computer Science</p>
              <p className="translate-y-[5px] text-xs italic">(Software Engineering)</p>
            </div>
            <p>Arizona State University</p>
            <p>Society of Hispanic Professional Engineers</p>
            <p>Graduated Cum Laude, July 2026</p>
          </div>
        </div>

        {/* Skills Card */}
        <div className="rounded-3xl bg-[#26285A]/70 text-gray-200 p-8 shadow-md border border-white/10">
          <h3 className="flex items-center gap-3 text-xl font-semibold mb-4">
            <span className="text-pink-400">💻</span>
            Skills
          </h3>
          <ul className="space-y-2 text-gray-300">
            <li>Full-Stack Development</li>
            <li>Object-Oriented Programming</li>
            <li>Web Development</li>
            <li>Entrepreneurial Mindset</li>
          </ul>
        </div>
      </div>
    </motion.section>
  );
}
