"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { ArrowRight, BookOpen } from "lucide-react";
import EbookCard from "./EbookCard";

const FILTER_TABS = ["All", "Free", "Paid"];

const FEATURED_EBOOKS = [
    {
        id: "eb-1",
        slug: "prompt-engineering-playbook",
        title: "The Prompt Engineering Playbook",
        author: "Tanvir Ahmed",
        category: "AI & Tech",
        pages: 186,
        rating: "4.9",
        readers: "3.8k",
        theme: "navy",
        isFree: true,
    },
    {
        id: "eb-2",
        slug: "nextjs-app-router-handbook",
        title: "Next.js App Router Handbook",
        author: "Rafiqul Islam",
        category: "Web Dev",
        pages: 242,
        rating: "4.8",
        readers: "2.4k",
        theme: "sky",
        isFree: false,
        price: 18,
        originalPrice: 24,
        discountTag: "25% off",
    },
    {
        id: "eb-3",
        slug: "ui-design-systems-guide",
        title: "UI Design Systems That Scale",
        author: "Sadia Islam",
        category: "Design",
        pages: 198,
        rating: "4.8",
        readers: "1.9k",
        theme: "sand",
        isFree: false,
        price: 16,
        originalPrice: 22,
        discountTag: "27% off",
    },
    {
        id: "eb-4",
        slug: "git-for-teams",
        title: "Git for Teams: A Practical Field Guide",
        author: "Mahmudul Hasan",
        category: "Web Dev",
        pages: 154,
        rating: "4.7",
        readers: "4.1k",
        theme: "mint",
        isFree: true,
    },
    {
        id: "eb-5",
        slug: "career-switch-blueprint",
        title: "Career Switch Blueprint for Developers",
        author: "Farhana Rahman",
        category: "Career",
        pages: 168,
        rating: "4.9",
        readers: "5.2k",
        theme: "rose",
        isFree: true,
    },
    {
        id: "eb-6",
        slug: "ai-agents-in-production",
        title: "AI Agents in Production",
        author: "Tanvir Ahmed",
        category: "AI & Tech",
        pages: 276,
        rating: "4.9",
        readers: "2.1k",
        theme: "slate",
        isFree: false,
        price: 22,
        originalPrice: 30,
        discountTag: "27% off",
    },
    {
        id: "eb-7",
        slug: "tailwind-layout-patterns",
        title: "Tailwind Layout Patterns",
        author: "Nusrat Jahan",
        category: "Web Dev",
        pages: 142,
        rating: "4.8",
        readers: "3.3k",
        theme: "sky",
        isFree: true,
    },
    {
        id: "eb-8",
        slug: "product-thinking-for-builders",
        title: "Product Thinking for Builders",
        author: "Sadia Islam",
        category: "Design",
        pages: 210,
        rating: "4.7",
        readers: "1.6k",
        theme: "navy",
        isFree: false,
        price: 19,
        originalPrice: 26,
        discountTag: "27% off",
    },
];

function MoreEbooksTile({ filter, wide, ref }) {
    const previews = FEATURED_EBOOKS.filter((ebook) => {
        if (filter === "Free") return !ebook.isFree;
        if (filter === "Paid") return ebook.isFree;
        return true;
    }).slice(0, 2);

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
                href="/ebooks"
                className="group h-full min-h-56 flex flex-col justify-between gap-6 rounded-3xl bg-[#EEF4F9] hover:bg-[#E2EDF7] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B6EA5] p-6 sm:p-8 transition-colors duration-300"
            >
                <div className="max-w-md">
                    <h3 className="text-xl sm:text-2xl font-semibold text-slate-800">
                        Looking for more titles?
                    </h3>
                    <p className="mt-2 text-sm sm:text-base text-slate-600">
                        Browse the full e-book library, including free reads and premium guides.
                    </p>
                </div>
                {wide && (
                    <div className="hidden lg:grid grid-cols-2 gap-5">
                        {previews.map((ebook) => (
                            <div
                                key={ebook.id}
                                className="rounded-2xl bg-white/80 border border-[#DCE7F2] px-4 py-5"
                            >
                                <p className="text-xs font-medium text-[#3B6EA5]">{ebook.category}</p>
                                <p className="mt-2 text-sm font-semibold text-slate-800 line-clamp-2">
                                    {ebook.title}
                                </p>
                            </div>
                        ))}
                    </div>
                )}
                <span className="inline-flex items-center gap-2 self-start rounded-xl bg-[#3B6EA5] px-5 py-3 text-sm font-medium text-white">
                    See all e-books
                    <ArrowRight aria-hidden="true" className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
            </Link>
        </motion.div>
    );
}

export default function FeaturedEbooks() {
    const [activeTab, setActiveTab] = useState("All");

    const visibleEbooks =
        activeTab === "All"
            ? FEATURED_EBOOKS
            : FEATURED_EBOOKS.filter((ebook) =>
                  activeTab === "Free" ? ebook.isFree : !ebook.isFree
              );

    const emptySlots = (4 - (visibleEbooks.length % 4)) % 4;

    return (
        <MotionConfig reducedMotion="user">
            <section className="bg-white py-16 sm:py-20 border-b border-slate-200/70">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
                        <div className="max-w-2xl">
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-[#EEF4F9] text-[#3B6EA5] border border-[#DCE7F2]">
                                <BookOpen className="w-3.5 h-3.5" />
                                Free reads & premium guides
                            </span>
                            <h2 className="mt-3 text-2xl sm:text-3xl font-semibold tracking-tight text-slate-800">
                                Featured <span className="text-[#3B6EA5]">E-books</span>
                            </h2>
                            <p className="mt-2 text-sm sm:text-base text-slate-500">
                                Read focused guides on AI, web development, design, and career
                                growth. Start with free titles or unlock premium e-books.
                            </p>
                        </div>

                        <Link
                            href="/ebooks"
                            className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-[#3B6EA5] bg-[#EEF4F9] hover:bg-[#E2EDF7] border border-[#DCE7F2] rounded-xl transition-colors shrink-0 self-start lg:self-auto"
                        >
                            Explore all e-books
                            <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>

                    <div className="-mx-4 px-4 sm:mx-0 sm:px-0 mb-8 overflow-x-auto [scrollbar-width:none]">
                        <div
                            role="group"
                            aria-label="Filter e-books by access"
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
                                        className={`relative px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-[#3B6EA5] transition-colors ${
                                            isActive
                                                ? "text-white"
                                                : "text-slate-600 hover:text-slate-900"
                                        }`}
                                    >
                                        {isActive && (
                                            <motion.span
                                                layoutId="ebookActiveTab"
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

                    <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        <AnimatePresence mode="popLayout">
                            {visibleEbooks.map((ebook) => (
                                <EbookCard key={ebook.id} ebook={ebook} />
                            ))}
                            {emptySlots > 0 && (
                                <MoreEbooksTile
                                    key={`more-${activeTab}`}
                                    filter={activeTab}
                                    wide={emptySlots >= 2}
                                />
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </section>
        </MotionConfig>
    );
}
