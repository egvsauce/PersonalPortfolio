"use client";

import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import React, { useRef, useState } from 'react'
import Image from "next/image";
import { projectsData } from "@/lib/data"
import { BsArrowRight, BsChevronDown } from "react-icons/bs";

type ProjectProps = (typeof projectsData)[number];

export default function Project({title, description, tags, imageUrl, projectUrl, details}:
ProjectProps) {
    const [isExpanded, setIsExpanded] = useState(false);
    const ref = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["0 1", "1.33 1"]
    });
    const scaleProgress = useTransform(scrollYProgress, [0,1], [0.7, 1]);
    const opacityProgress = useTransform(scrollYProgress, [0,1], [0.5, 1]);
    return ( <motion.div
            ref={ref}
            style={{
                scale: isExpanded ? 1 : scaleProgress,
                opacity: isExpanded ? 1 : opacityProgress,
            }}
            className="group mb-3 sm:mb-8 last:mb-0"
            >
        <section className="bg-gray-100 max-w-[42rem]
                            border border-black/5 
                            overflow-hidden relative
                            hover:bg-gray-200 transition rounded-lg">

        <div className="group/card relative sm:h-[20rem] sm:pr-8 group-even:pl-8 group-odd:pr-8">
            <div className="pt-4 pb-10 px-5 sm:pl-10 sm:pr-2 sm:pt-10 sm:w-1/2
            flex flex-col h-full gap-3 group-even:ml-[18rem] group-odd:mr-[18rem]">
                <h3 className="mt-2 text-lg font-semibold leading-snug text-gray-700">
                    {title}
                    </h3>
                <p className="text-sm leading-relaxed text-gray-700">{description}</p>
                {projectUrl && (
                    <a
                        href={projectUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="group/link inline-flex w-fit items-center gap-2 rounded-full bg-gray-900 px-5 py-2 text-sm font-medium text-white outline-none transition duration-300 hover:scale-105 hover:bg-blue-300 focus:scale-105 active:scale-100"
                    >
                        Visit Site
                        <BsArrowRight className="opacity-70 transition group-hover/link:translate-x-1" />
                    </a>
                )}
                <ul className="flex flex-wrap gap-2 sm:mt-auto">
                    {tags.map((tag, index) => (
                        <li className="bg-black/[0.7] px-3 py-1
                        text-[0.7rem] uppercase tracking-wider 
                        text-white rounded-full" 
                        key={index}>{tag}</li>
                    ))}
                </ul>
            </div>
            
            <div className="relative mt-6 h-56 w-full overflow-hidden rounded-t shadow-2xl sm:absolute sm:top-8 sm:-right-40 sm:mt-0 sm:h-[17rem] sm:w-[28.25rem] sm:group-even:-right-[initial] sm:group-even:-left-40">
                <Image
                    src={imageUrl}
                    alt={`${title} project preview`}
                    fill
                    quality={95}
                    sizes="(min-width: 640px) 28.25rem, 100vw"
                    className="object-cover object-left-top transition duration-300 group-hover/card:scale-[1.03]"
                />
            </div>
        </div>

        <button
            type="button"
            aria-expanded={isExpanded}
            onClick={() => setIsExpanded((current) => !current)}
            className="flex w-full items-center justify-end gap-1 bg-gray-100 px-5 py-2 text-xs font-medium text-gray-300 transition hover:bg-gray-200 hover:text-gray-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-gray-400"
        >
            <BsChevronDown
                strokeWidth={1.6}
                className={`text-[0.82rem] transition-transform duration-300 ${
                    isExpanded ? "rotate-180" : ""
                }`}
            />
            {isExpanded ? "See less" : "See more"}
        </button>

        <AnimatePresence initial={false}>
            {isExpanded && (
                <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: "easeInOut" }}
                    className="overflow-hidden border-t border-black/5 bg-white"
                >
                    <div className="grid gap-5 p-5 sm:grid-cols-3 sm:p-6">
                        {details.map((detail) => (
                            <div key={detail.title} className="min-w-0">
                                <div className="relative h-36 overflow-hidden rounded-md border border-black/10 bg-gray-100 sm:h-32">
                                    <Image
                                        src={detail.imageUrl}
                                        alt={`${detail.title} screenshot`}
                                        fill
                                        quality={95}
                                        sizes="(min-width: 640px) 12rem, 100vw"
                                        className="object-cover"
                                        style={{ objectPosition: detail.imagePosition }}
                                    />
                                </div>
                                <h4 className="mt-3 text-sm font-semibold text-gray-800">
                                    {detail.title}
                                </h4>
                                <p className="mt-1 text-xs leading-relaxed text-gray-600">
                                    {detail.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    </section>
    </motion.div>
    );
}
