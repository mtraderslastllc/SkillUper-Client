"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence, MotionConfig } from "framer-motion";
import {
    ArrowRight,
    ChevronLeft,
    ChevronRight,
    Star,
} from "lucide-react";


const HERO_SLIDES = [
    {
        id: 1,
        image: "/skillup_home_banner_1.jpg",
        alt: "Learner exploring GenAI courses",
        stat: "100+",
        label: "GenAI Courses",
        title: "Stay Ahead of the Future With",
        highlight: "GenAI Courses",
        description:
            "Learn prompt engineering, AI tools, and automation through practical lessons you can apply to your work and projects right away.",
    },
    {
        id: 2,
        image: "/skillup_home_banner_2.jpg",
        alt: "Developer building Next.js projects",
        stat: "50+",
        label: "Web Dev Tracks",
        title: "Build Real-World Projects With",
        highlight: "Web Development",
        description:
            "Go from the basics to full-stack apps with React, Next.js, and modern tools, and build a portfolio you can show with confidence.",
    },
    {
        id: 3,
        image: "/skillup_home_banner_3.jpg",
        alt: "Student holding SkillUper certificate",
        stat: "Free",
        label: "Verified Certificates",
        title: "Achieve Your Career Goals With",
        highlight: "Free Online Courses",
        description:
            "Access a library of free certificate courses and e-books featuring in-demand skills in web development, AI, business, technology, and beyond.",
    },
    {
        id: 4,
        image: "/skillup_home_banner_4.jpg",
        alt: "Learner reading SkillUper e-books",
        stat: "80+",
        label: "Curated E-books",
        title: "Learn Anytime, Anywhere With",
        highlight: "Curated E-books",
        description:
            "Read clear, focused e-books on technology, business, and career growth, and keep learning at your own pace on any device.",
    },
    {
        id: 5,
        image: "/skillup_home_banner_5.jpg",
        alt: "Professionals attending live cohort",
        stat: "12K+",
        label: "Active Learners",
        title: "Grow Your Skills Together With",
        highlight: "12K+ Active Learners",
        description:
            "Join live cohorts, learn alongside mentors and peers, and stay motivated in a community that supports you at every step.",
    },
];

const RATINGS = [
    { score: "4.8", label: "Student Reviews", highlight: "12K+ Learners" },
    { score: "4.7", label: "Course Quality", highlight: "80+ Free Modules" },
    { score: "4.9", label: "Mentor Support", highlight: "Active Community" },
];

const SLIDE_INTERVAL = 4500; // ৪.৫ সেকেন্ড পরপর পরিবর্তন হবে

const HEADLINE_CLASS =
    "text-3xl sm:text-4xl lg:text-[46px] font-semibold tracking-tight text-slate-800 leading-[1.18]";
const DESCRIPTION_CLASS =
    "text-sm sm:text-base text-slate-500 max-w-xl leading-relaxed mx-auto lg:mx-0";

const textContainer = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.08 } },
    exit: { transition: { staggerChildren: 0.04 } },
};

const textItem = {
    hidden: { opacity: 0, y: 18 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" } },
    exit: { opacity: 0, y: -12, transition: { duration: 0.3, ease: "easeIn" } },
};

export default function HeroSection() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isPaused, setIsPaused] = useState(false);

    useEffect(() => {
        if (isPaused) return;

        const timer = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % HERO_SLIDES.length);
        }, SLIDE_INTERVAL);

        return () => clearInterval(timer);
    }, [isPaused]);

    const handleNext = () => {
        setCurrentIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    };

    const handlePrev = () => {
        setCurrentIndex(
            (prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length
        );
    };

    const activeSlide = HERO_SLIDES[currentIndex];

    return (
        <MotionConfig reducedMotion="user">
            <section className="relative bg-white overflow-hidden border-b border-slate-200/70">
                {/* Main Content Container (pb-0 so right photo reaches the bottom behind blurred bar) */}
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-0">
                    {/* Main 2-Column Grid */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-end min-h-[480px] lg:min-h-[540px]">
                        {/* Left Content Column */}
                        <div className="lg:col-span-6 space-y-6 relative z-10 pb-20 lg:pb-28 self-center text-center lg:text-left flex flex-col items-center lg:items-start">
                            {/* Exact SkillUper Brand Logo */}
                            <motion.div
                                initial={{ opacity: 0, y: 12 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.45 }}
                            >
                            </motion.div>

                            {/* Auto-Changing Headline + Subheading (synced with the photo) */}
                            <div className="grid">
                                {/* Invisible copies reserve the tallest slide's height, so the buttons never jump */}
                                {HERO_SLIDES.map((slide) => (
                                    <div
                                        key={`sizer-${slide.id}`}
                                        aria-hidden="true"
                                        className="invisible col-start-1 row-start-1 space-y-6"
                                    >
                                        <p className={HEADLINE_CLASS}>
                                            {slide.title} <span>{slide.highlight}</span>
                                        </p>
                                        <p className={DESCRIPTION_CLASS}>{slide.description}</p>
                                    </div>
                                ))}

                                <AnimatePresence mode="wait">
                                    <motion.div
                                        key={`text-${activeSlide.id}`}
                                        variants={textContainer}
                                        initial="hidden"
                                        animate="visible"
                                        exit="exit"
                                        className="col-start-1 row-start-1 space-y-6"
                                    >
                                        <motion.h1 variants={textItem} className={HEADLINE_CLASS}>
                                            {activeSlide.title}{" "}
                                            <span className="text-[#3B6EA5]">
                                                {activeSlide.highlight}
                                            </span>
                                        </motion.h1>
                                        <motion.p variants={textItem} className={DESCRIPTION_CLASS}>
                                            {activeSlide.description}
                                        </motion.p>
                                    </motion.div>
                                </AnimatePresence>
                            </div>

                            {/* CTA Buttons */}
                            <motion.div
                                initial={{ opacity: 0, y: 16 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: 0.24 }}
                                className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-1"
                            >
                                <Link
                                    href="/courses"
                                    className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-white bg-[#3B6EA5] hover:bg-[#315E8E] rounded-xl shadow-[0_4px_14px_rgba(59,110,165,0.22)] hover:-translate-y-0.5 transition-all"
                                >
                                    Start Learning for Free
                                    <ArrowRight className="w-4 h-4" />
                                </Link>
                                <Link
                                    href="/free-courses"
                                    className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-[#3B6EA5] bg-white border border-[#CFE0EF] hover:bg-[#EEF4F9] rounded-xl transition-colors"
                                >
                                    Explore E-books
                                </Link>
                            </motion.div>

                            {/* Interactive Slide Dots (5 slides) */}
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ duration: 0.5, delay: 0.32 }}
                                className="pt-2 flex items-center justify-center lg:justify-start gap-3"
                            >
                                <div className="flex items-center gap-1.5">
                                    {HERO_SLIDES.map((slide, idx) => (
                                        <button
                                            key={slide.id}
                                            type="button"
                                            onClick={() => setCurrentIndex(idx)}
                                            aria-label={`Show slide ${idx + 1}`}
                                            className={`h-2 rounded-full transition-all duration-300 ${idx === currentIndex
                                                ? "w-7 bg-[#3B6EA5]"
                                                : "w-2 bg-slate-200 hover:bg-[#CFE0EF]"
                                                }`}
                                        />
                                    ))}
                                </div>
                                <span className="text-xs text-slate-400">
                                    {isPaused
                                        ? "Paused"
                                        : `0${currentIndex + 1} / 0${HERO_SLIDES.length}`}
                                </span>
                            </motion.div>
                        </div>

                        {/* Right Column: Animated Concentric Blue Circles + Image flush to bottom */}
                        <div
                            className="lg:col-span-6 relative flex items-end justify-center self-end min-h-[380px] sm:min-h-[460px] lg:min-h-[520px] w-full"
                            onMouseEnter={() => setIsPaused(true)}
                            onMouseLeave={() => setIsPaused(false)}
                        >
                            {/* Outer Circle: floating base + rotating light sweep + orbit ring */}
                            <div className="pointer-events-none absolute -top-10 lg:-top-28 right-1/2 translate-x-1/2 lg:right-[-70px] lg:translate-x-0 w-[460px] h-[460px] sm:w-[580px] sm:h-[580px] lg:w-[680px] lg:h-[680px]">
                                <motion.div
                                    animate={{
                                        scale: [1, 1.05, 0.98, 1],
                                        x: [0, 14, -10, 0],
                                        y: [0, -12, 8, 0],
                                    }}
                                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                                    className="absolute inset-0 rounded-full bg-[#EEF5FC] overflow-hidden"
                                >
                                    <motion.div
                                        animate={{ rotate: 360 }}
                                        transition={{ duration: 7, repeat: Infinity, ease: "linear" }}
                                        className="absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,transparent_0deg,transparent_200deg,rgba(147,190,232,0.45)_345deg,transparent_360deg)]"
                                    />
                                </motion.div>

                                <motion.div
                                    animate={{ rotate: -360 }}
                                    transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
                                    className="absolute inset-[6%] rounded-full border border-dashed border-[#3B6EA5]/30"
                                >
                                    <span className="absolute -top-1.5 left-1/2 -ml-1.5 w-3 h-3 rounded-full bg-[#3B6EA5] shadow-[0_0_0_5px_rgba(59,110,165,0.15)]" />
                                    <span className="absolute top-1/2 -left-1 -mt-1 w-2 h-2 rounded-full bg-[#7FB0DE]" />
                                    <span className="absolute top-1/2 -right-1.5 -mt-1.5 w-3 h-3 rounded-full bg-white border-2 border-[#3B6EA5]" />
                                </motion.div>
                            </div>

                            {/* Inner Circle: moves opposite to the outer one for depth */}
                            <div className="pointer-events-none absolute bottom-0 sm:bottom-2 right-1/2 translate-x-1/2 lg:right-[15px] lg:translate-x-0 w-[340px] h-[340px] sm:w-[440px] sm:h-[440px] lg:w-[510px] lg:h-[510px]">
                                <motion.div
                                    animate={{
                                        scale: [1, 0.97, 1.04, 1],
                                        x: [0, -10, 8, 0],
                                        y: [0, 8, -8, 0],
                                    }}
                                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                                    className="w-full h-full rounded-full bg-linear-to-br from-[#E3F0FC] via-[#D0E4F8] to-[#B5D3F0] opacity-90 shadow-[inset_0_2px_30px_rgba(255,255,255,0.7)]"
                                />
                            </div>

                            {/* Auto-Changing Person Image (reaches bottom behind the absolute blur div) */}
                            <div className="relative z-10 w-[300px] h-[380px] sm:w-[390px] sm:h-[460px] lg:w-[440px] lg:h-[510px] flex items-end justify-center">
                                <AnimatePresence mode="wait">
                                    <motion.div
                                        key={activeSlide.id}
                                        initial={{ opacity: 0, scale: 0.97, y: 12 }}
                                        animate={{ opacity: 1, scale: 1, y: 0 }}
                                        exit={{ opacity: 0, scale: 1.02, y: -8 }}
                                        transition={{ duration: 0.45, ease: "easeOut" }}
                                        className="w-full h-full flex items-end justify-center"
                                    >
                                        <img
                                            src={activeSlide.image}
                                            alt={activeSlide.alt}
                                            className="w-full h-full object-contain object-bottom select-none"
                                        />
                                    </motion.div>
                                </AnimatePresence>

                                {/* Floating Text Card on the RIGHT side of the photo (changes with each slide) */}
                                <AnimatePresence mode="wait">
                                    <motion.div
                                        key={`stat-${activeSlide.id}`}
                                        initial={{ opacity: 0, x: 18, y: 8 }}
                                        animate={{ opacity: 1, x: 0, y: 0 }}
                                        exit={{ opacity: 0, x: 10, y: -6 }}
                                        transition={{ duration: 0.35, ease: "easeOut" }}
                                        className="absolute right-0 sm:-right-6 lg:-right-10 top-[44%] -translate-y-1/2 bg-white/95 backdrop-blur-md border border-slate-200/80 rounded-2xl px-4 py-3 shadow-[0_12px_30px_rgba(15,23,42,0.08)] min-w-[132px] text-left z-20"
                                    >
                                        <p className="text-lg sm:text-xl font-semibold tracking-tight text-slate-800 leading-none">
                                            {activeSlide.stat}
                                        </p>
                                        <p className="text-xs font-medium text-slate-500 mt-1 whitespace-nowrap">
                                            {activeSlide.label}
                                        </p>
                                    </motion.div>
                                </AnimatePresence>

                                {/* Subtle Prev / Next Controls positioned cleanly above the bottom blur bar */}
                                <div className="hidden sm:flex items-center gap-1.5 absolute right-0 bottom-20 z-20">
                                    <button
                                        type="button"
                                        onClick={handlePrev}
                                        aria-label="Previous slide"
                                        className="w-8 h-8 rounded-full bg-white/90 border border-slate-200 text-slate-600 hover:text-[#3B6EA5] hover:border-[#CFE0EF] shadow-xs flex items-center justify-center transition-colors"
                                    >
                                        <ChevronLeft className="w-4 h-4" />
                                    </button>
                                    <button
                                        type="button"
                                        onClick={handleNext}
                                        aria-label="Next slide"
                                        className="w-8 h-8 rounded-full bg-white/90 border border-slate-200 text-slate-600 hover:text-[#3B6EA5] hover:border-[#CFE0EF] shadow-xs flex items-center justify-center transition-colors"
                                    >
                                        <ChevronRight className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Absolute Bottom Blurred Trust / Rating Bar (sits right over the bottom of the photo) */}
                <div className="absolute bottom-0 inset-x-0 z-20 bg-white/65 backdrop-blur-md border-t border-white/70">
                    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 sm:gap-x-12">
                        {RATINGS.map((item, idx) => (
                            <div
                                key={item.label}
                                className="flex items-center gap-2 text-xs sm:text-sm"
                            >
                                <Star className="w-4 h-4 fill-amber-400 text-amber-400 shrink-0" />
                                <span className="font-semibold text-slate-800">{item.score}</span>
                                <span className="text-slate-600 font-medium">{item.label}</span>
                                <span className="hidden md:inline-block text-[11px] font-medium text-[#3B6EA5] bg-white/80 border border-[#DCE7F2] px-2 py-0.5 rounded-full">
                                    {item.highlight}
                                </span>
                                {idx !== RATINGS.length - 1 && (
                                    <span className="hidden sm:inline-block h-4 w-px bg-slate-300/70 ml-4" />
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </MotionConfig>
    );
}