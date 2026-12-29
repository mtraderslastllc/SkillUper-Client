"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import CourseCard from "./CourseCard";
import CourseCover from "./CourseCover";

const FILTER_TABS = ["All", "AI & Tech", "Web Dev", "Design", "Career"];

const PAID_COURSES = [
    {
        id: "pc-1",
        slug: "ai-agents-automation",
        title: "Build AI Agents & Automation Workflows for Real Teams",
        thumbnail: "/images/courses/ai-agents.jpg",
        cover: "prompt",
        category: "AI & Tech",
        level: "Intermediate",
        duration: "12h 20m",
        lessons: 42,
        students: "2.6k",
        rating: "4.9",
        instructor: "Tanvir Ahmed",
        instructorAvatar: "/images/instructors/tanvir.jpg",
        isFree: false,
        price: 35,
        originalPrice: 50,
        discountTag: "30% off",
        certificate: true,
    },
    {
        id: "pc-2",
        slug: "fullstack-nextjs-bootcamp",
        title: "Full-Stack Next.js Bootcamp: Apps, Auth & Deployment",
        thumbnail: "/images/courses/nextjs-bootcamp.jpg",
        cover: "router",
        category: "Web Dev",
        level: "Intermediate",
        duration: "18h 40m",
        lessons: 64,
        students: "3.4k",
        rating: "4.8",
        instructor: "Rafiqul Islam",
        instructorAvatar: "/images/instructors/rafiq.jpg",
        isFree: false,
        price: 36,
        originalPrice: 50,
        discountTag: "28% off",
        certificate: true,
    },
    {
        id: "pc-3",
        slug: "product-ui-ux-design",
        title: "Product UI/UX Design: Research, Systems & Prototypes",
        thumbnail: "/images/courses/uiux-product.jpg",
        cover: "figma",
        category: "Design",
        level: "All Levels",
        duration: "14h 10m",
        lessons: 48,
        students: "2.1k",
        rating: "4.8",
        instructor: "Sadia Islam",
        instructorAvatar: "/images/instructors/sadia.jpg",
        isFree: false,
        price: 30,
        originalPrice: 40,
        discountTag: "25% off",
        certificate: true,
    },
    {
        id: "pc-4",
        slug: "react-tailwind-saas",
        title: "Build a Production SaaS with React, Tailwind & APIs",
        thumbnail: "/images/courses/react-saas.jpg",
        cover: "layout",
        category: "Web Dev",
        level: "Intermediate",
        duration: "16h 05m",
        lessons: 52,
        students: "2.8k",
        rating: "4.7",
        instructor: "Nusrat Jahan",
        instructorAvatar: "/images/instructors/nusrat.jpg",
        isFree: false,
        price: 36,
        originalPrice: 50,
        discountTag: "28% off",
        certificate: true,
    },
    {
        id: "pc-5",
        slug: "job-ready-frontend-career",
        title: "Job-Ready Frontend Career Track with Portfolio Projects",
        thumbnail: "/images/courses/frontend-career.jpg",
        cover: "resume",
        category: "Career",
        level: "Beginner",
        duration: "20h 30m",
        lessons: 70,
        students: "4.1k",
        rating: "4.9",
        instructor: "Farhana Rahman",
        instructorAvatar: "/images/instructors/farhana.jpg",
        isFree: false,
        price: 42,
        originalPrice: 60,
        discountTag: "30% off",
        certificate: true,
    },
    {
        id: "pc-6",
        slug: "advanced-git-devops",
        title: "Advanced Git, CI/CD & Team DevOps Practices",
        thumbnail: "/images/courses/git-devops.jpg",
        cover: "git",
        category: "Web Dev",
        level: "Intermediate",
        duration: "9h 45m",
        lessons: 34,
        students: "1.9k",
        rating: "4.8",
        instructor: "Mahmudul Hasan",
        instructorAvatar: "/images/instructors/mahmud.jpg",
        isFree: false,
        price: 25,
        originalPrice: 35,
        discountTag: "29% off",
        certificate: true,
    },
];

// গ্রিডের শেষ সারিতে ফাঁকা জায়গা থাকলে এই টাইলটি তা পূরণ করে
function MoreCoursesTile({ category, wide, ref }) {
    const previews = PAID_COURSES.filter((course) => course.category !== category).slice(0, 2);

    return (
        <motion.div
            ref={ref}
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, transition: { duration: 0.2 } }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className={wide ? "lg:col-span-2" : ""}
        >
            <Link
                href="/courses"
                className="group h-full min-h-56 flex flex-col justify-between gap-6 rounded-3xl bg-[#EEF4F9] hover:bg-[#E2EDF7] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B6EA5] p-6 sm:p-8 transition-colors duration-300"
            >
                <div className="max-w-md">
                    <h3 className="text-xl sm:text-2xl font-semibold text-slate-800">
                        Looking beyond {category}?
                    </h3>
                    <p className="mt-2 text-sm sm:text-base text-slate-600">
                        Browse the full course catalog and pick the skill you want to learn next.
                    </p>
                </div>
                {wide && (
                    <div className="hidden lg:grid grid-cols-2 gap-5">
                        {previews.map((course) => (
                            <div key={course.id} className="relative aspect-[16/10] rounded-2xl overflow-hidden">
                                <CourseCover name={course.cover} />
                            </div>
                        ))}
                    </div>
                )}
                <span className="inline-flex items-center gap-2 self-start rounded-xl bg-[#3B6EA5] px-5 py-3 text-sm font-medium text-white">
                    See all courses
                    <ArrowRight aria-hidden="true" className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
            </Link>
        </motion.div>
    );
}

export default function FeaturedPaidCourses() {
    const [activeTab, setActiveTab] = useState("All");

    const visibleCourses =
        activeTab === "All"
            ? PAID_COURSES
            : PAID_COURSES.filter((course) => course.category === activeTab);

    // lg-তে ৩ কলামের গ্রিডে শেষ সারির কয়টি ঘর ফাঁকা থাকে
    const emptySlots = (3 - (visibleCourses.length % 3)) % 3;

    return (
        <MotionConfig reducedMotion="user">
            <section className="bg-[#F7F9FC] py-16 sm:py-20 border-b border-slate-200/70">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Header Row */}
                    <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
                        <div className="max-w-2xl">
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-[#EEF4F9] text-[#3B6EA5] border border-[#DCE7F2]">
                                <Sparkles className="w-3.5 h-3.5" />
                                Mentor-led & job-ready
                            </span>
                            <h2 className="mt-3 text-2xl sm:text-3xl font-semibold tracking-tight text-slate-800">
                                Featured <span className="text-[#3B6EA5]">Paid Courses</span>
                            </h2>
                            <p className="mt-2 text-sm sm:text-base text-slate-500">
                                Go deeper with structured tracks, real projects, and
                                completion certificates on SkillUper.
                            </p>
                        </div>

                        <Link
                            href="/courses"
                            className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-[#3B6EA5] bg-[#EEF4F9] hover:bg-[#E2EDF7] border border-[#DCE7F2] rounded-xl transition-colors shrink-0 self-start lg:self-auto"
                        >
                            Explore all courses
                            <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>

                    {/* Category Filter */}
                    <div className="-mx-4 px-4 sm:mx-0 sm:px-0 mb-8 overflow-x-auto [scrollbar-width:none]">
                        <div
                            role="group"
                            aria-label="Filter paid courses by category"
                            className="flex w-max items-center gap-1 rounded-2xl bg-[#F1F5F9] p-1.5"
                        >
                            {FILTER_TABS.map((tab) => {
                                const isActive = activeTab === tab;
                                return (
                                    <button
                                        key={tab}
                                        type="button"
                                        aria-pressed={isActive}
                                        onClick={() => setActiveTab(tab)}
                                        className={`relative px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-[#3B6EA5] transition-colors ${isActive
                                            ? "text-white"
                                            : "text-slate-600 hover:text-slate-900"
                                            }`}
                                    >
                                        {isActive && (
                                            <motion.span
                                                layoutId="paidCourseActiveTab"
                                                transition={{ type: "spring", stiffness: 380, damping: 32 }}
                                                className="absolute inset-0 rounded-xl bg-[#3B6EA5]"
                                            />
                                        )}
                                        <span className="relative z-10">{tab}</span>
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    {/* Courses Grid */}
                    <div className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        <AnimatePresence mode="popLayout">
                            {visibleCourses.map((course) => (
                                <CourseCard key={course.id} course={course} />
                            ))}
                            {emptySlots > 0 && (
                                <MoreCoursesTile
                                    key={`more-${activeTab}`}
                                    category={activeTab}
                                    wide={emptySlots === 2}
                                />
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </section>
        </MotionConfig>
    );
}
