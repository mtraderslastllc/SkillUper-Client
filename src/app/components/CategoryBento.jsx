"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence, MotionConfig } from "framer-motion";
import {
    Sparkles,
    Code2,
    Palette,
    Database,
    Briefcase,
    ShieldCheck,
    Smartphone,
    ArrowRight,
    ArrowUpRight,
    BookOpen,
    Bell,
    Check,
    Cloud,
    Lock,
    MousePointer2,
    Server,
    TrendingUp,
} from "lucide-react";


const CATEGORIES = [
    {
        id: "ai-genai",
        slug: "ai-genai",
        title: "AI & Generative AI",
        description:
            "Master prompt engineering, LLM apps, automation workflows, and practical AI tools built for modern careers.",
        courses: 32,
        freeCount: 12,
        icon: Sparkles,
        featured: true,
        topics: ["Prompting", "ChatGPT & Gemini", "AI Agents", "Python for AI"],
    },
    {
        id: "web-dev",
        slug: "web-development",
        title: "Web Development",
        description: "Build fast, modern apps with Next.js, React, and Tailwind CSS.",
        courses: 28,
        icon: Code2,
        visual: CodeVisual,
    },
    {
        id: "ui-ux",
        slug: "ui-ux-design",
        title: "UI/UX Design",
        description: "Design clean interfaces, prototypes, and user-friendly systems.",
        courses: 18,
        icon: Palette,
        visual: DesignVisual,
    },
    {
        id: "data-analytics",
        slug: "data-analytics",
        title: "Data & Analytics",
        description: "Turn raw data into insights using SQL, Excel, and Power BI.",
        courses: 21,
        icon: Database,
        visual: DataVisual,
    },
    {
        id: "mobile-dev",
        slug: "mobile-development",
        title: "Mobile Apps",
        description: "Create cross-platform iOS and Android apps with React Native.",
        courses: 14,
        icon: Smartphone,
        visual: MobileVisual,
    },
    {
        id: "business-growth",
        slug: "business-marketing",
        title: "Business & Digital Marketing",
        description:
            "Grow brands with SEO, analytics, content strategy, and structured project management.",
        courses: 24,
        icon: Briefcase,
        wide: true,
        visual: GrowthVisual,
    },
    {
        id: "cyber-cloud",
        slug: "cybersecurity-cloud",
        title: "Cloud & Cybersecurity",
        description:
            "Learn cloud fundamentals, deployment best practices, and essential web security habits.",
        courses: 16,
        icon: ShieldCheck,
        wide: true,
        visual: SecurityVisual,
    },
];

const AI_CHATS = [
    {
        prompt: "Make me a 4-week plan to learn React",
        reply: ["Week 1: Components and props", "Week 2: State and events", "Week 3: Data fetching"],
    },
    {
        prompt: "Turn my meeting notes into tasks",
        reply: ["Send the proposal to the client", "Fix the checkout page", "Plan the next sprint"],
    },
    {
        prompt: "Give me project ideas for my portfolio",
        reply: ["A personal finance tracker", "An AI recipe finder", "A job application board"],
    },
];

const cardVariants = {
    hidden: { opacity: 0, y: 22 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.5, ease: "easeOut" },
    },
};

// কার্ড স্ক্রিনে এলে ভেতরের ভিজ্যুয়ালগুলো একে একে অ্যানিমেট হবে
const growX = {
    hidden: { scaleX: 0 },
    visible: (i) => ({
        scaleX: 1,
        transition: { duration: 0.45, delay: 0.25 + i * 0.12, ease: "easeOut" },
    }),
};

const growY = {
    hidden: { scaleY: 0 },
    visible: (i) => ({
        scaleY: 1,
        transition: { duration: 0.6, delay: 0.25 + i * 0.08, ease: "easeOut" },
    }),
};

const popIn = {
    hidden: { opacity: 0, scale: 0.7 },
    visible: (i) => ({
        opacity: 1,
        scale: 1,
        transition: { type: "spring", stiffness: 260, damping: 18, delay: 0.3 + i * 0.15 },
    }),
};

function AiChatVisual() {
    const [index, setIndex] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setIndex((prev) => (prev + 1) % AI_CHATS.length);
        }, 4500);

        return () => clearInterval(timer);
    }, []);

    const chat = AI_CHATS[index];

    return (
        <div
            aria-hidden="true"
            className="h-[214px] rounded-2xl bg-white/10 border border-white/20 backdrop-blur-md p-4 overflow-hidden"
        >
            <AnimatePresence mode="wait">
                <motion.div
                    key={index}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-3"
                >
                    <motion.p
                        initial={{ opacity: 0, x: 16 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.35 }}
                        className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-md bg-white px-3.5 py-2 text-xs sm:text-[13px] font-medium text-slate-700"
                    >
                        {chat.prompt}
                    </motion.p>

                    <div className="flex items-start gap-2.5">
                        <div className="w-7 h-7 shrink-0 rounded-full bg-[#9CC8F2] flex items-center justify-center">
                            <Sparkles className="w-3.5 h-3.5 text-[#17304D]" />
                        </div>
                        <div className="flex-1 max-w-[320px] rounded-2xl rounded-tl-md bg-[#17304D]/70 border border-white/10 px-3.5 py-3 space-y-2">
                            {chat.reply.map((line, i) => (
                                <motion.p
                                    key={line}
                                    initial={{ opacity: 0, y: 8 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.35, delay: 0.6 + i * 0.35 }}
                                    className="flex items-center gap-2 text-xs sm:text-[13px] text-white/90"
                                >
                                    <Check className="w-3.5 h-3.5 shrink-0 text-[#9CC8F2]" />
                                    {line}
                                </motion.p>
                            ))}
                        </div>
                    </div>
                </motion.div>
            </AnimatePresence>
        </div>
    );
}

function CodeVisual() {
    const lines = [
        [["w-8", "bg-[#7FB0DE]"], ["w-14", "bg-white/70"]],
        [["ml-3 w-10", "bg-amber-300"], ["w-16", "bg-[#7FB0DE]"]],
        [["ml-6 w-20", "bg-white/40"], ["w-6", "bg-emerald-300"]],
        [["ml-6 w-12", "bg-emerald-300"], ["w-10", "bg-white/40"]],
        [["ml-3 w-9", "bg-amber-300"]],
    ];

    return (
        <div className="absolute inset-x-5 top-5 -bottom-3 rounded-xl bg-[#17304D] shadow-[0_12px_28px_rgba(23,48,77,0.25)] p-3.5 group-hover:-translate-y-1.5 transition-transform duration-500">
            <div className="flex gap-1.5 mb-3.5">
                <span className="w-2 h-2 rounded-full bg-white/25" />
                <span className="w-2 h-2 rounded-full bg-white/25" />
                <span className="w-2 h-2 rounded-full bg-white/25" />
            </div>
            <div className="space-y-2">
                {lines.map((line, i) => (
                    <motion.div
                        key={i}
                        custom={i}
                        variants={growX}
                        className="flex items-center gap-1.5 origin-left"
                    >
                        {line.map(([width, color], j) => (
                            <span key={j} className={`h-1.5 rounded-full ${width} ${color}`} />
                        ))}
                        {i === lines.length - 1 && (
                            <motion.span
                                animate={{ opacity: [1, 0, 1] }}
                                transition={{ duration: 1.1, repeat: Infinity }}
                                className="w-0.5 h-3 bg-white"
                            />
                        )}
                    </motion.div>
                ))}
            </div>
        </div>
    );
}

function DesignVisual() {
    return (
        <>
            <div className="absolute inset-0 bg-[radial-gradient(#BCD3E9_1px,transparent_1px)] [background-size:14px_14px]" />
            <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative w-40 h-24 rounded-lg bg-white border-2 border-[#3B6EA5] p-2.5 flex gap-2.5 group-hover:scale-105 transition-transform duration-500">
                    <motion.span
                        custom={0}
                        variants={popIn}
                        className="w-14 h-full rounded-md bg-gradient-to-br from-[#9CC8F2] to-[#3B6EA5]"
                    />
                    <div className="flex-1 pt-1 space-y-2">
                        <motion.span custom={1} variants={growX} className="block h-2 w-full rounded-full bg-slate-300 origin-left" />
                        <motion.span custom={2} variants={growX} className="block h-2 w-2/3 rounded-full bg-slate-200 origin-left" />
                        <motion.span custom={2} variants={popIn} className="block h-5 w-12 rounded-md bg-amber-300" />
                    </div>
                    {["-left-1.5 -top-1.5", "-right-1.5 -top-1.5", "-left-1.5 -bottom-1.5", "-right-1.5 -bottom-1.5"].map((position) => (
                        <span
                            key={position}
                            className={`absolute w-2.5 h-2.5 bg-white border-2 border-[#3B6EA5] ${position}`}
                        />
                    ))}
                    <motion.div
                        animate={{ x: [0, -46, -20, 0], y: [0, -20, -44, 0] }}
                        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute -right-5 -bottom-5"
                    >
                        <MousePointer2 className="w-5 h-5 fill-[#17304D] text-white" />
                    </motion.div>
                </div>
            </div>
        </>
    );
}

function DataVisual() {
    const bars = ["h-[38%]", "h-[56%]", "h-[46%]", "h-[72%]", "h-[62%]", "h-[94%]"];

    return (
        <div className="absolute inset-x-5 top-5 bottom-0 rounded-t-xl bg-white border border-b-0 border-[#DCE7F2] shadow-[0_8px_24px_rgba(59,110,165,0.1)] px-4 pt-4 flex items-end gap-2.5">
            {bars.map((height, i) => (
                <motion.span
                    key={i}
                    custom={i}
                    variants={growY}
                    className={`flex-1 rounded-t-md origin-bottom ${height} ${i === bars.length - 1
                        ? "bg-amber-300"
                        : "bg-[#A9CBEB] group-hover:bg-[#3B6EA5] transition-colors duration-500"
                        }`}
                />
            ))}
        </div>
    );
}

function MobileVisual() {
    return (
        <div className="absolute inset-0 flex justify-center">
            <div className="absolute top-5 w-28 h-44 rounded-[20px] bg-white border-[5px] border-[#17304D] shadow-[0_12px_28px_rgba(23,48,77,0.2)] p-2 group-hover:-translate-y-2 transition-transform duration-500">
                <span className="block mx-auto w-8 h-1.5 rounded-full bg-[#17304D]" />
                <span className="block mt-2.5 h-10 rounded-lg bg-gradient-to-r from-[#3B6EA5] to-[#7FB0DE]" />
                <div className="mt-2 grid grid-cols-3 gap-1.5">
                    {["bg-[#D0E4F8]", "bg-amber-200", "bg-emerald-200"].map((color, i) => (
                        <motion.span key={color} custom={i} variants={popIn} className={`h-7 rounded-md ${color}`} />
                    ))}
                </div>
            </div>
            <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-12 left-1/2 ml-6 flex items-center gap-2 rounded-xl bg-white border border-slate-200/80 shadow-[0_8px_20px_rgba(15,23,42,0.1)] pl-2 pr-3 py-2"
            >
                <span className="w-6 h-6 rounded-lg bg-[#3B6EA5] flex items-center justify-center">
                    <Bell className="w-3.5 h-3.5 text-white" />
                </span>
                <span className="space-y-1">
                    <span className="block w-10 h-1.5 rounded-full bg-slate-300" />
                    <span className="block w-7 h-1.5 rounded-full bg-slate-200" />
                </span>
            </motion.div>
        </div>
    );
}

function GrowthVisual() {
    return (
        <>
            <svg
                viewBox="0 0 280 200"
                preserveAspectRatio="none"
                className="absolute inset-0 w-full h-full"
            >
                <defs>
                    <linearGradient id="category-growth-fill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#3B6EA5" stopOpacity="0.28" />
                        <stop offset="100%" stopColor="#3B6EA5" stopOpacity="0" />
                    </linearGradient>
                </defs>
                {[50, 100, 150].map((y) => (
                    <line key={y} x1="0" x2="280" y1={y} y2={y} stroke="#CFE0EF" strokeDasharray="4 6" />
                ))}
                <motion.path
                    variants={{
                        hidden: { opacity: 0 },
                        visible: { opacity: 1, transition: { duration: 0.6, delay: 1 } },
                    }}
                    d="M0 165 C40 155 55 125 95 130 S150 100 180 92 S235 55 280 38 V200 H0 Z"
                    fill="url(#category-growth-fill)"
                />
                <motion.path
                    variants={{
                        hidden: { pathLength: 0 },
                        visible: {
                            pathLength: 1,
                            transition: { duration: 1.3, delay: 0.25, ease: "easeInOut" },
                        },
                    }}
                    d="M0 165 C40 155 55 125 95 130 S150 100 180 92 S235 55 280 38"
                    fill="none"
                    stroke="#3B6EA5"
                    strokeWidth="3"
                    strokeLinecap="round"
                />
            </svg>
            <motion.div custom={4} variants={popIn} className="absolute left-5 top-5">
                <span className="inline-flex items-center gap-1.5 rounded-xl bg-white border border-[#DCE7F2] shadow-[0_8px_20px_rgba(15,23,42,0.08)] px-3 py-2 text-xs font-semibold text-slate-700">
                    <TrendingUp className="w-4 h-4 text-emerald-500" />
                    Organic traffic
                </span>
            </motion.div>
        </>
    );
}

function SecurityVisual() {
    return (
        <div className="absolute inset-0 flex items-center justify-center">
            <motion.span
                animate={{ scale: [0.7, 1.5], opacity: [0.5, 0] }}
                transition={{ duration: 2.6, repeat: Infinity, ease: "easeOut" }}
                className="absolute w-28 h-28 rounded-full bg-[#9CC8F2]"
            />
            <span className="absolute w-36 h-36 rounded-full border border-dashed border-[#3B6EA5]/40" />
            <div className="relative w-16 h-16 rounded-2xl bg-[#17304D] shadow-[0_12px_28px_rgba(23,48,77,0.3)] flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                <ShieldCheck className="w-8 h-8 text-[#9CC8F2]" />
            </div>
            {[
                { icon: Cloud, position: "-translate-x-[72px] -translate-y-7" },
                { icon: Lock, position: "translate-x-[72px] -translate-y-6" },
                { icon: Server, position: "translate-x-10 translate-y-16" },
            ].map(({ icon: NodeIcon, position }, i) => (
                <div key={position} className={`absolute ${position}`}>
                    <motion.span
                        custom={i}
                        variants={popIn}
                        className="w-9 h-9 rounded-xl bg-white border border-[#CFE0EF] shadow-[0_6px_16px_rgba(15,23,42,0.08)] flex items-center justify-center"
                    >
                        <NodeIcon className="w-4 h-4 text-[#3B6EA5]" />
                    </motion.span>
                </div>
            ))}
        </div>
    );
}

export default function CategoryBento() {
    return (
        <MotionConfig reducedMotion="user">
            <section className="bg-[#F7F9FC] py-8 sm:py-10 border-b border-slate-200/70">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Section Header */}
                    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
                        <div className="max-w-2xl">
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-[#EEF4F9] text-[#3B6EA5] border border-[#DCE7F2]">
                                <BookOpen className="w-3.5 h-3.5" />
                                Learning Paths
                            </span>
                            <h2 className="mt-3 text-2xl sm:text-3xl font-semibold tracking-tight text-slate-800">
                                Explore Courses by{" "}
                                <span className="text-[#3B6EA5]">Category</span>
                            </h2>
                            <p className="mt-2 text-sm sm:text-base text-slate-500">
                                Pick a focused path on SkillUper to browse curated courses, free
                                modules, and downloadable e-books.
                            </p>
                        </div>

                        <Link
                            href="/courses"
                            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#3B6EA5] hover:text-[#2E5886] transition-colors shrink-0"
                        >
                            View all courses
                            <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>

                    {/* Bento Grid: 1 Featured (2x2) + 4 Small + 2 Wide Bottom Tiles */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
                        {CATEGORIES.map((category) => {
                            const Icon = category.icon;
                            const targetUrl = `/courses?category=${category.slug}`;

                            // বড় Featured Category Card
                            if (category.featured) {
                                return (
                                    <motion.div
                                        key={category.id}
                                        variants={cardVariants}
                                        initial="hidden"
                                        whileInView="visible"
                                        viewport={{ once: true, amount: 0.2 }}
                                        className="md:col-span-2 lg:row-span-2"
                                    >
                                        <Link
                                            href={targetUrl}
                                            className="group relative h-full flex flex-col justify-between gap-7 p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-[#17304D] via-[#25507F] to-[#3B6EA5] hover:shadow-[0_20px_44px_rgba(23,48,77,0.28)] transition-shadow duration-300 overflow-hidden"
                                        >
                                            {/* Slow drifting glow */}
                                            <motion.div
                                                animate={{ x: [0, -50, 0], y: [0, 40, 0] }}
                                                transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
                                                className="pointer-events-none absolute -right-20 -top-20 w-80 h-80 rounded-full bg-[#7FB0DE]/40 blur-3xl"
                                            />

                                            <div className="relative z-10">
                                                <div className="flex items-center justify-between gap-3">
                                                    <div className="w-12 h-12 rounded-2xl bg-white/15 border border-white/25 flex items-center justify-center">
                                                        <Icon className="w-6 h-6 text-white" />
                                                    </div>
                                                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-white/15 text-white border border-white/25">
                                                        Featured Path
                                                    </span>
                                                </div>

                                                <h3 className="mt-6 text-2xl sm:text-[28px] font-semibold tracking-tight text-white">
                                                    {category.title}
                                                </h3>
                                                <p className="mt-2.5 text-sm sm:text-[15px] text-white/80 leading-relaxed max-w-md">
                                                    {category.description}
                                                </p>

                                                {/* Topic Pills */}
                                                <div className="mt-5 flex flex-wrap gap-2">
                                                    {category.topics.map((topic) => (
                                                        <span
                                                            key={topic}
                                                            className="px-2.5 py-1 text-xs font-medium text-white/90 bg-white/10 border border-white/20 rounded-lg"
                                                        >
                                                            {topic}
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>

                                            <div className="relative z-10">
                                                <AiChatVisual />

                                                <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                                                    <div className="flex items-center gap-3 text-sm">
                                                        <span className="font-semibold text-white">
                                                            {category.courses} Courses
                                                        </span>
                                                        <span className="text-white/40">•</span>
                                                        <span className="text-white/80">
                                                            {category.freeCount} Free
                                                        </span>
                                                    </div>

                                                    <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white text-sm font-medium text-[#25507F]">
                                                        Start Path
                                                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                                    </span>
                                                </div>
                                            </div>
                                        </Link>
                                    </motion.div>
                                );
                            }

                            const Visual = category.visual;

                            // ছোট / ওয়াইড Bento Tiles
                            return (
                                <motion.div
                                    key={category.id}
                                    variants={cardVariants}
                                    initial="hidden"
                                    whileInView="visible"
                                    viewport={{ once: true, amount: 0.3 }}
                                    className={category.wide ? "md:col-span-2" : ""}
                                >
                                    <Link
                                        href={targetUrl}
                                        className={`group h-full flex flex-col rounded-3xl bg-white border border-slate-200/80 hover:border-[#CFE0EF] hover:shadow-[0_16px_36px_rgba(59,110,165,0.12)] hover:-translate-y-1 transition-all duration-300 overflow-hidden ${category.wide ? "sm:flex-row-reverse" : ""
                                            }`}
                                    >
                                        {/* Animated Illustration */}
                                        <div
                                            aria-hidden="true"
                                            className={`relative shrink-0 overflow-hidden bg-gradient-to-br from-[#EEF5FC] to-[#D8E9FA] ${category.wide ? "h-48 sm:h-auto sm:min-h-[210px] sm:w-[46%]" : "h-40"
                                                }`}
                                        >
                                            <Visual />
                                        </div>

                                        <div className="flex-1 flex flex-col justify-between p-5">
                                            <div>
                                                <div className="flex items-center gap-2.5">
                                                    <Icon className="w-5 h-5 shrink-0 text-[#3B6EA5]" />
                                                    <h3 className="text-base font-semibold text-slate-800 group-hover:text-[#3B6EA5] transition-colors">
                                                        {category.title}
                                                    </h3>
                                                </div>
                                                <p className="mt-2 text-sm text-slate-500 leading-relaxed">
                                                    {category.description}
                                                </p>
                                            </div>

                                            <div className="mt-4 flex items-center justify-between">
                                                <span className="text-sm font-medium text-[#3B6EA5]">
                                                    {category.courses} Courses
                                                </span>
                                                <span className="w-8 h-8 rounded-full bg-[#EEF4F9] text-[#3B6EA5] flex items-center justify-center group-hover:bg-[#3B6EA5] group-hover:text-white transition-colors duration-300">
                                                    <ArrowUpRight className="w-4 h-4" />
                                                </span>
                                            </div>
                                        </div>
                                    </Link>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </section>
        </MotionConfig>
    );
}