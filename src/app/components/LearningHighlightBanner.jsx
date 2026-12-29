"use client";

import Link from "next/link";
import { motion, MotionConfig } from "framer-motion";
import {
    ArrowRight,
    BookOpen,
    Flame,
    Play,
    Sparkles,
    Star,
    Trophy,
} from "lucide-react";

const LEARNER_PHOTOS = [
    {
        src: "/studest-learning-1.jpg",
        alt: "Learner focused on a laptop session",
    },
    {
        src: "/studest-learning-3.jpg",
        alt: "Student studying with headphones",
    },
    {
        src: "/studest-learning-2.jpg",
        alt: "Developer workspace with code on screen",
    },
];

const LEARNING_PATHS = [
    { label: "AI & GenAI", href: "/courses?category=ai-genai" },
    { label: "Web Development", href: "/courses?category=web-development" },
    { label: "UI/UX Design", href: "/courses?category=ui-ux-design" },
    { label: "Free Courses", href: "/free-courses" },
];

const HIGHLIGHTS = [
    { icon: Flame, value: "21 days", label: "Avg. streak" },
    { icon: Trophy, value: "8,400+", label: "Certificates" },
    { icon: BookOpen, value: "120+", label: "Learning paths" },
];

const fadeUp = {
    hidden: { opacity: 0, y: 18 },
    visible: { opacity: 1, y: 0 },
};

export default function LearningHighlightBanner() {
    return (
        <MotionConfig reducedMotion="user">
            <section className="bg-white py-12 sm:py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="relative overflow-hidden rounded-[28px] sm:rounded-[32px] bg-gradient-to-br from-[#12263F] via-[#1C3F66] to-[#2F5F94] shadow-[0_24px_60px_rgba(18,38,63,0.22)]">
                        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.12)_1px,transparent_1px)] [background-size:22px_22px] opacity-40" />
                        <motion.div
                            animate={{ x: [0, 28, 0], y: [0, -18, 0] }}
                            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                            className="pointer-events-none absolute -top-24 -right-16 w-80 h-80 rounded-full bg-[#7FB0DE]/30 blur-3xl"
                        />
                        <motion.div
                            animate={{ x: [0, -20, 0], y: [0, 16, 0] }}
                            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
                            className="pointer-events-none absolute -bottom-28 -left-10 w-72 h-72 rounded-full bg-[#4F86C0]/25 blur-3xl"
                        />

                        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch px-5 py-8 sm:px-10 sm:py-12 lg:px-12 lg:py-14">
                            <motion.div
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true, amount: 0.3 }}
                                transition={{ staggerChildren: 0.08 }}
                                className="lg:col-span-6 flex flex-col justify-center"
                            >
                                <motion.div
                                    variants={fadeUp}
                                    transition={{ duration: 0.4, ease: "easeOut" }}
                                    className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-white/10 border border-white/15 backdrop-blur-md self-start"
                                >
                                    <div className="flex -space-x-2">
                                        {LEARNER_PHOTOS.slice(0, 3).map((photo) => (
                                            <img
                                                key={photo.src}
                                                src={photo.src}
                                                alt=""
                                                className="w-6 h-6 rounded-full object-cover object-top border-2 border-[#1C3F66]"
                                            />
                                        ))}
                                    </div>
                                    <span className="text-xs font-medium text-white/90 pr-1">
                                        <span className="text-white font-semibold">12,000+</span> learners building skills daily
                                    </span>
                                </motion.div>

                                <motion.h2
                                    variants={fadeUp}
                                    transition={{ duration: 0.45, ease: "easeOut" }}
                                    className="mt-5 text-2xl sm:text-3xl lg:text-[40px] font-semibold tracking-tight text-white leading-[1.15]"
                                >
                                    Stay consistent.{" "}
                                    <span className="text-[#9EC4EA]">Grow with SkillUper.</span>
                                </motion.h2>

                                <motion.p
                                    variants={fadeUp}
                                    transition={{ duration: 0.45, ease: "easeOut" }}
                                    className="mt-4 text-sm sm:text-base text-white/75 max-w-xl leading-relaxed"
                                >
                                    Short daily sessions, practical projects, and clear paths keep
                                    you moving. Pick a track, start today, and come back tomorrow
                                    with a next lesson already waiting.
                                </motion.p>

                                <motion.div
                                    variants={fadeUp}
                                    transition={{ duration: 0.45, ease: "easeOut" }}
                                    className="mt-6 flex flex-wrap gap-2"
                                >
                                    {LEARNING_PATHS.map((path) => (
                                        <Link
                                            key={path.label}
                                            href={path.href}
                                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs sm:text-sm font-medium text-white/90 bg-white/8 border border-white/15 hover:bg-white hover:text-[#1C3F66] hover:border-white transition-colors"
                                        >
                                            {path.label}
                                            <ArrowRight className="w-3.5 h-3.5" />
                                        </Link>
                                    ))}
                                </motion.div>

                                <motion.div
                                    variants={fadeUp}
                                    transition={{ duration: 0.45, ease: "easeOut" }}
                                    className="mt-7 flex flex-wrap items-center gap-3"
                                >
                                    <Link
                                        href="/courses"
                                        className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-[#17304D] bg-white hover:bg-[#F4F8FC] rounded-xl shadow-[0_8px_20px_rgba(0,0,0,0.16)] hover:-translate-y-0.5 transition-all"
                                    >
                                        Continue exploring
                                        <ArrowRight className="w-4 h-4" />
                                    </Link>
                                    <Link
                                        href="/free-courses"
                                        className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-white bg-white/10 border border-white/20 hover:bg-white/16 rounded-xl transition-colors"
                                    >
                                        <Play className="w-4 h-4 fill-current" />
                                        Start a free lesson
                                    </Link>
                                </motion.div>

                                <motion.div
                                    variants={fadeUp}
                                    transition={{ duration: 0.45, ease: "easeOut" }}
                                    className="mt-7 grid grid-cols-3 gap-2.5 sm:gap-3 max-w-lg"
                                >
                                    {HIGHLIGHTS.map((item) => {
                                        const Icon = item.icon;
                                        return (
                                            <div
                                                key={item.label}
                                                className="rounded-2xl bg-white/8 border border-white/12 px-3 py-3"
                                            >
                                                <Icon className="w-4 h-4 text-[#9EC4EA] mb-2" />
                                                <p className="text-sm sm:text-base font-semibold text-white leading-none">
                                                    {item.value}
                                                </p>
                                                <p className="mt-1.5 text-[11px] sm:text-xs text-white/60 leading-snug">
                                                    {item.label}
                                                </p>
                                            </div>
                                        );
                                    })}
                                </motion.div>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.25 }}
                                transition={{ duration: 0.5, ease: "easeOut" }}
                                className="lg:col-span-6 relative h-[280px] sm:h-[360px] lg:h-full lg:min-h-[520px]"
                            >
                                <div className="grid h-full grid-cols-2 grid-rows-2 gap-3">
                                    <motion.div
                                        whileHover={{ y: -4 }}
                                        className="row-span-2 overflow-hidden rounded-[22px] sm:rounded-3xl border border-white/15 shadow-[0_18px_40px_rgba(0,0,0,0.22)]"
                                    >
                                        <img
                                            src={LEARNER_PHOTOS[0].src}
                                            alt={LEARNER_PHOTOS[0].alt}
                                            className="w-full h-full object-cover object-top"
                                        />
                                    </motion.div>
                                    <motion.div
                                        whileHover={{ y: -4 }}
                                        className="overflow-hidden rounded-[22px] sm:rounded-3xl border border-white/15 shadow-[0_18px_40px_rgba(0,0,0,0.18)]"
                                    >
                                        <img
                                            src={LEARNER_PHOTOS[1].src}
                                            alt={LEARNER_PHOTOS[1].alt}
                                            className="w-full h-full object-cover object-top"
                                        />
                                    </motion.div>
                                    <motion.div
                                        whileHover={{ y: -4 }}
                                        className="overflow-hidden rounded-[22px] sm:rounded-3xl border border-white/15 shadow-[0_18px_40px_rgba(0,0,0,0.18)]"
                                    >
                                        <img
                                            src={LEARNER_PHOTOS[2].src}
                                            alt={LEARNER_PHOTOS[2].alt}
                                            className="w-full h-full object-cover"
                                        />
                                    </motion.div>
                                </div>

                                <motion.div
                                    animate={{ y: [0, -6, 0] }}
                                    transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                                    className="absolute top-3 left-3 sm:top-4 sm:left-4 inline-flex items-center gap-2 px-2.5 py-1.5 sm:px-3 sm:py-2 rounded-2xl bg-white/95 backdrop-blur-md shadow-[0_12px_28px_rgba(15,23,42,0.16)]"
                                >
                                    <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-[#EEF4F9] flex items-center justify-center">
                                        <Star className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-amber-400 text-amber-400" />
                                    </span>
                                    <div>
                                        <p className="text-sm font-semibold text-slate-800 leading-none">4.8</p>
                                        <p className="text-[11px] text-slate-500 mt-0.5">Learner rating</p>
                                    </div>
                                </motion.div>

                                <motion.div
                                    animate={{ y: [0, 6, 0] }}
                                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                                    className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4 inline-flex items-center gap-2 px-2.5 py-1.5 sm:px-3 sm:py-2 rounded-2xl bg-white/95 backdrop-blur-md shadow-[0_12px_28px_rgba(15,23,42,0.16)]"
                                >
                                    <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-[#EEF4F9] flex items-center justify-center">
                                        <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#3B6EA5]" />
                                    </span>
                                    <div>
                                        <p className="text-sm font-semibold text-slate-800 leading-none">Today&apos;s lesson</p>
                                        <p className="text-[11px] text-slate-500 mt-0.5">18 min · Prompt basics</p>
                                    </div>
                                </motion.div>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </section>
        </MotionConfig>
    );
}
