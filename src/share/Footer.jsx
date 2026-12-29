"use client";

import Link from "next/link";
import { motion, MotionConfig } from "framer-motion";
import {
    ArrowRight,
    ArrowUp,
    ArrowUpRight,
    Award,
    Code2,
    PlayCircle,
    Search,
} from "lucide-react";


const FOOTER_COLUMNS = [
    {
        title: "Learn",
        links: [
            { label: "All Courses", href: "/courses" },
            { label: "Free Courses", href: "/free-courses" },
            { label: "E-books", href: "/ebooks" },
            { label: "My Learning", href: "/my-learning" },
        ],
    },
    {
        title: "Categories",
        links: [
            { label: "AI & Generative AI", href: "/courses?category=ai-genai" },
            { label: "Web Development", href: "/courses?category=web-development" },
            { label: "UI/UX Design", href: "/courses?category=ui-ux-design" },
            { label: "Data & Analytics", href: "/courses?category=data-analytics" },
        ],
    },
    {
        title: "SkillUper",
        links: [
            { label: "About", href: "/about" },
            { label: "Contact", href: "/contact" },
            { label: "Login", href: "/login" },
            { label: "Create Account", href: "/signup" },
        ],
    },
];

// এখানে নিজের পেজের লিংক বসাতে হবে
const SOCIAL_LINKS = [
    { label: "Facebook", href: "#" },
    { label: "YouTube", href: "#" },
    { label: "LinkedIn", href: "#" },
];

const LEGAL_LINKS = [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Use", href: "/terms" },
];

const STEPS = [
    { label: "Pick", icon: Search, height: "h-12 sm:h-14", color: "bg-white" },
    { label: "Learn", icon: PlayCircle, height: "h-20 sm:h-24", color: "bg-[#A9CBEB]" },
    { label: "Build", icon: Code2, height: "h-28 sm:h-36", color: "bg-[#6FA3D4]" },
    { label: "Certify", icon: Award, height: "h-36 sm:h-48", color: "bg-[#3B6EA5]" },
];

const stepBar = {
    hidden: { scaleY: 0 },
    visible: (i) => ({
        scaleY: 1,
        transition: { duration: 0.55, delay: i * 0.15, ease: "easeOut" },
    }),
};

const stepLabel = {
    hidden: { opacity: 0, y: 12 },
    visible: (i) => ({
        opacity: 1,
        y: 0,
        transition: { duration: 0.35, delay: 0.35 + i * 0.15, ease: "easeOut" },
    }),
};

const letter = {
    hidden: { y: "60%", opacity: 0 },
    visible: (i) => ({
        y: 0,
        opacity: 1,
        transition: { duration: 0.6, delay: i * 0.05, ease: "easeOut" },
    }),
};

export default function Footer() {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    return (
        <MotionConfig reducedMotion="user">
            {/* White top half + navy bottom half, so the CTA card sits across both */}
            <footer className="relative bg-[#17304D] overflow-hidden">
                <div className="absolute top-0 inset-x-0 h-56 bg-white" />

                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20">
                    {/* CTA Card */}
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.35 }}
                        className="grid lg:grid-cols-2 items-end gap-10 rounded-3xl bg-gradient-to-br from-[#EEF5FC] to-[#D8E9FA] border border-[#CFE0EF] px-6 sm:px-10 lg:px-12 pt-10 sm:pt-12 overflow-hidden"
                    >
                        <div className="lg:self-center lg:pb-12">
                            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-slate-800 leading-[1.18]">
                                Your next skill is{" "}
                                <span className="text-[#3B6EA5]">four steps away</span>
                            </h2>
                            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed max-w-md">
                                Start with a free course today and finish with a certificate you
                                can share.
                            </p>
                            <div className="mt-6 flex flex-wrap items-center gap-3">
                                <Link
                                    href="/signup"
                                    className="group inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-white bg-[#3B6EA5] hover:bg-[#315E8E] rounded-xl shadow-[0_4px_14px_rgba(59,110,165,0.22)] transition-colors"
                                >
                                    Start Learning
                                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                </Link>
                                <Link
                                    href="/free-courses"
                                    className="inline-flex items-center px-6 py-3 text-sm font-medium text-[#3B6EA5] bg-white border border-[#CFE0EF] hover:bg-[#F4F8FC] rounded-xl transition-colors"
                                >
                                    Browse Free Courses
                                </Link>
                            </div>
                        </div>

                        {/* Rising Learning Steps */}
                        <div aria-hidden="true" className="grid grid-cols-4 items-end gap-2 sm:gap-3">
                            {STEPS.map(({ label, icon: Icon, height, color }, i) => (
                                <div key={label}>
                                    <motion.div
                                        custom={i}
                                        variants={stepLabel}
                                        className="mb-3 flex flex-col items-center gap-2"
                                    >
                                        <span className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-white border border-[#CFE0EF] shadow-[0_6px_16px_rgba(15,23,42,0.08)] flex items-center justify-center">
                                            <Icon className="w-5 h-5 text-[#3B6EA5]" />
                                        </span>
                                        <span className="text-xs sm:text-sm font-medium text-slate-700">
                                            {label}
                                        </span>
                                    </motion.div>
                                    <motion.div
                                        custom={i}
                                        variants={stepBar}
                                        className={`rounded-t-xl origin-bottom ${height} ${color}`}
                                    />
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Brand + Link Columns */}
                    <div className="pt-14 sm:pt-16 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-12 gap-x-6 gap-y-10">
                        <div className="col-span-2 md:col-span-3 lg:col-span-5">
                            <Link href="/" className="inline-flex items-center gap-2.5">
                                <div className="w-9 h-9 rounded-xl bg-[#EEF4F9] flex items-center justify-center overflow-hidden p-1.5">
                                    <img
                                        src="/logo.png"
                                        alt="SkillUper Logo"
                                        className="w-full h-full object-contain"
                                    />
                                </div>
                                <span className="text-lg font-semibold tracking-tight text-white">
                                    Skill<span className="text-[#9CC8F2]">Uper</span>
                                </span>
                            </Link>
                            <p className="mt-4 text-sm text-white/70 leading-relaxed max-w-sm">
                                Courses and e-books in web development, AI, design, and business,
                                made for people who learn by doing.
                            </p>
                            <div className="mt-6 flex flex-wrap gap-2">
                                {SOCIAL_LINKS.map((item) => (
                                    <a
                                        key={item.label}
                                        href={item.href}
                                        className="group inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-medium text-white/90 bg-white/10 border border-white/15 hover:bg-white hover:text-[#17304D] transition-colors"
                                    >
                                        {item.label}
                                        <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                                    </a>
                                ))}
                            </div>
                        </div>

                        {FOOTER_COLUMNS.map((column, idx) => (
                            <nav
                                key={column.title}
                                aria-label={column.title}
                                className={idx === 1 ? "lg:col-span-3" : "lg:col-span-2"}
                            >
                                <h3 className="text-sm font-semibold text-white">{column.title}</h3>
                                <ul className="mt-3 space-y-1">
                                    {column.links.map((item) => (
                                        <li key={item.href}>
                                            <Link
                                                href={item.href}
                                                className="inline-block py-1 text-sm text-white/70 hover:text-white hover:translate-x-1 transition-all duration-200"
                                            >
                                                {item.label}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </nav>
                        ))}
                    </div>

                    {/* Bottom Row */}
                    <div className="mt-12 pt-6 border-t border-white/15 flex flex-wrap items-center justify-between gap-x-6 gap-y-4 text-sm text-white/70">
                        <p>© {new Date().getFullYear()} SkillUper. All rights reserved.</p>
                        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                            {LEGAL_LINKS.map((item) => (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className="hover:text-white transition-colors"
                                >
                                    {item.label}
                                </Link>
                            ))}
                            <button
                                type="button"
                                onClick={scrollToTop}
                                aria-label="Back to top"
                                className="w-10 h-10 rounded-full bg-white/10 border border-white/15 text-white flex items-center justify-center hover:bg-white hover:text-[#17304D] transition-colors"
                            >
                                <ArrowUp className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                </div>

                {/* Giant Wordmark (letters light up on hover; bottom space clears the mobile tab bar) */}
                <motion.div
                    aria-hidden="true"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    className="mt-6 pb-16 lg:pb-0 flex justify-center select-none text-[21vw] font-semibold tracking-tight leading-[0.95] lg:-mb-[3vw]"
                >
                    {"SkillUper".split("").map((char, i) => (
                        <motion.span
                            key={i}
                            custom={i}
                            variants={letter}
                            className="text-[#234468] hover:text-[#9CC8F2] transition-colors duration-500"
                        >
                            {char}
                        </motion.span>
                    ))}
                </motion.div>
            </footer>
        </MotionConfig>
    );
}