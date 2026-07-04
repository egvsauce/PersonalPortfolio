"use client";

import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import React, { useEffect, useRef, useState } from 'react'
import { createPortal } from "react-dom";
import Image from "next/image";
import { projectsData } from "@/lib/data"
import { BsArrowRight, BsArrowsFullscreen, BsChevronDown } from "react-icons/bs";

type ProjectProps = (typeof projectsData)[number] & {
    isExpanded: boolean;
    onToggle: () => void;
};

type ProjectDetail = ProjectProps["details"][number];
type PreviewPosition = {
    height: number;
    left: number;
    top: number;
    width: number;
};

export default function Project({title, description, tags, imageUrl, projectUrl, details, isExpanded, onToggle}:
ProjectProps) {
    const [previewedDetail, setPreviewedDetail] = useState<ProjectDetail | null>(null);
    const [isPreviewPinned, setIsPreviewPinned] = useState(false);
    const [previewPosition, setPreviewPosition] = useState<PreviewPosition | null>(null);
    const [isMounted, setIsMounted] = useState(false);
    const ref = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["0 1", "1.33 1"]
    });
    const scaleProgress = useTransform(scrollYProgress, [0,1], [0.7, 1]);
    const opacityProgress = useTransform(scrollYProgress, [0,1], [0.5, 1]);

    useEffect(() => {
        setIsMounted(true);
    }, []);

    useEffect(() => {
        if (!isExpanded) {
            setPreviewedDetail(null);
            setIsPreviewPinned(false);
            setPreviewPosition(null);
        }
    }, [isExpanded]);

    useEffect(() => {
        if (!isPreviewPinned) return;

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                setPreviewedDetail(null);
                setIsPreviewPinned(false);
                setPreviewPosition(null);
            }
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [isPreviewPinned]);

    const getPreviewPosition = (
        detail: ProjectDetail,
        triggerElement: HTMLButtonElement
    ): PreviewPosition => {
        const triggerRect = triggerElement.getBoundingClientRect();
        const margin = 16;
        const gap = 18;
        const maxWidth = Math.min(560, window.innerWidth - margin * 2);
        const maxHeight = Math.min(520, window.innerHeight - margin * 2);
        const imageRatio = detail.imageUrl.width / detail.imageUrl.height;

        let width = Math.min(detail.imageUrl.width, maxWidth);
        let height = width / imageRatio;

        if (height > maxHeight) {
            height = maxHeight;
            width = height * imageRatio;
        }

        const hasRoomOnRight = triggerRect.right + gap + width + margin <= window.innerWidth;
        const hasRoomOnLeft = triggerRect.left - gap - width - margin >= 0;
        let left = hasRoomOnRight || !hasRoomOnLeft
            ? triggerRect.right + gap
            : triggerRect.left - gap - width;

        if (window.innerWidth < 768) {
            left = triggerRect.left + triggerRect.width / 2 - width / 2;
        }

        let top = triggerRect.top + triggerRect.height / 2 - height / 2;

        if (window.innerWidth < 768) {
            top = triggerRect.bottom + 12;
            if (top + height + margin > window.innerHeight) {
                top = triggerRect.top - height - 12;
            }
        }

        return {
            height,
            left: Math.min(Math.max(left, margin), window.innerWidth - width - margin),
            top: Math.min(Math.max(top, margin), window.innerHeight - height - margin),
            width,
        };
    };

    const openPreview = (
        detail: ProjectDetail,
        pinned: boolean,
        triggerElement: HTMLButtonElement
    ) => {
        setPreviewedDetail(detail);
        setIsPreviewPinned(pinned);
        setPreviewPosition(getPreviewPosition(detail, triggerElement));
    };

    const closePreview = () => {
        setPreviewedDetail(null);
        setIsPreviewPinned(false);
        setPreviewPosition(null);
    };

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
            onClick={onToggle}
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
                                <button
                                    type="button"
                                    aria-label={`Preview ${detail.title} screenshot`}
                                    onMouseEnter={(event) => openPreview(detail, false, event.currentTarget)}
                                    onMouseLeave={() => {
                                        if (!isPreviewPinned) closePreview();
                                    }}
                                    onFocus={(event) => openPreview(detail, false, event.currentTarget)}
                                    onBlur={() => {
                                        if (!isPreviewPinned) closePreview();
                                    }}
                                    onClick={(event) => {
                                        event.stopPropagation();
                                        openPreview(detail, true, event.currentTarget);
                                    }}
                                    className="group/preview relative block h-36 w-full overflow-hidden rounded-md border border-black/10 bg-gray-100 text-left shadow-sm outline-none transition duration-300 hover:-translate-y-0.5 hover:border-black/20 hover:shadow-lg focus-visible:ring-2 focus-visible:ring-gray-500 sm:h-32"
                                >
                                    <Image
                                        src={detail.imageUrl}
                                        alt={`${detail.title} screenshot`}
                                        fill
                                        quality={95}
                                        sizes="(min-width: 640px) 12rem, 100vw"
                                        className="object-cover"
                                        style={{
                                            objectFit: "imageFit" in detail ? detail.imageFit : "cover",
                                            objectPosition: detail.imagePosition,
                                        }}
                                    />
                                    <span className="absolute inset-0 bg-black/0 transition group-hover/preview:bg-black/10 group-focus-visible/preview:bg-black/10" />
                                    <span className="absolute right-2 top-2 grid h-8 w-8 place-items-center rounded-full bg-white/90 text-gray-800 opacity-0 shadow-lg backdrop-blur transition group-hover/preview:opacity-100 group-focus-visible/preview:opacity-100">
                                        <BsArrowsFullscreen className="text-sm" />
                                    </span>
                                </button>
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

        {isMounted ? createPortal(<AnimatePresence>
            {previewedDetail && previewPosition && (
                <motion.div
                    className="fixed z-50"
                    style={{
                        height: previewPosition.height,
                        left: previewPosition.left,
                        top: previewPosition.top,
                        width: previewPosition.width,
                        pointerEvents: isPreviewPinned ? "auto" : "none",
                    }}
                    initial={{ opacity: 0, scale: 0.96, y: 8 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.18, ease: "easeOut" }}
                >
                    <button
                        type="button"
                        aria-label="Close image preview"
                        onClick={closePreview}
                        className={`fixed inset-0 -z-10 cursor-default bg-transparent ${
                            isPreviewPinned ? "block" : "hidden"
                        }`}
                        tabIndex={isPreviewPinned ? 0 : -1}
                    />
                    <button
                        role="dialog"
                        aria-modal={isPreviewPinned}
                        aria-label={`${previewedDetail.title} enlarged screenshot`}
                        type="button"
                        onClick={closePreview}
                        className="block h-full w-full overflow-hidden rounded-md shadow-2xl ring-1 ring-black/15 outline-none focus-visible:ring-2 focus-visible:ring-gray-600"
                    >
                        <Image
                            src={previewedDetail.imageUrl}
                            alt={`${previewedDetail.title} enlarged screenshot`}
                            width={previewedDetail.imageUrl.width}
                            height={previewedDetail.imageUrl.height}
                            quality={95}
                            sizes="(min-width: 768px) 35rem, calc(100vw - 2rem)"
                            className="h-full w-full object-contain"
                        />
                    </button>
                </motion.div>
            )}
        </AnimatePresence>, document.body) : null}
    </section>
    </motion.div>
    );
}
