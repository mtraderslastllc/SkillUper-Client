"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, BookOpen, Star } from "lucide-react";

const COVER_THEMES = {
    navy: {
        panel: "from-[#12263F] via-[#1C3F66] to-[#2F5F94]",
        spine: "bg-[#0E1C30]",
        accent: "bg-[#9CC8F2]",
        title: "text-white",
        meta: "text-white/70",
    },
    sky: {
        panel: "from-[#DCEBFA] via-[#CFE3F7] to-[#B7D4F0]",
        spine: "bg-[#8FB6DC]",
        accent: "bg-[#3B6EA5]",
        title: "text-[#17304D]",
        meta: "text-[#2E5886]",
    },
    sand: {
        panel: "from-[#FCF1D9] via-[#F6E3B8] to-[#E8C98A]",
        spine: "bg-[#D4B06A]",
        accent: "bg-[#3B6EA5]",
        title: "text-[#3F2E12]",
        meta: "text-[#6B5428]",
    },
    mint: {
        panel: "from-[#DDF3E9] via-[#C7E8D8] to-[#A9D9C4]",
        spine: "bg-[#7FBEA3]",
        accent: "bg-[#2F9E75]",
        title: "text-[#143528]",
        meta: "text-[#2A6B50]",
    },
    slate: {
        panel: "from-[#1E293B] via-[#334155] to-[#475569]",
        spine: "bg-[#0F172A]",
        accent: "bg-amber-300",
        title: "text-white",
        meta: "text-white/70",
    },
    rose: {
        panel: "from-[#F8E8EA] via-[#F0D4D8] to-[#E4B8C0]",
        spine: "bg-[#C98B96]",
        accent: "bg-[#9F3D4E]",
        title: "text-[#4A1F28]",
        meta: "text-[#7A3A46]",
    },
};

const DEFAULT_THEME = COVER_THEMES.navy;

function BookCover({ title, author, theme }) {
    const palette = COVER_THEMES[theme] ?? DEFAULT_THEME;

    return (
        <div className="relative mx-auto w-[78%] max-w-[220px] aspect-[3/4.15]">
            <div
                aria-hidden="true"
                className="absolute left-2 right-3 top-2 bottom-0 rounded-r-md bg-white/80 shadow-[2px_0_0_rgba(15,23,42,0.06)]"
            />
            <div
                aria-hidden="true"
                className="absolute left-1.5 right-2 top-1.5 bottom-0.5 rounded-r-md bg-slate-100"
            />
            <div
                className={`relative h-full overflow-hidden rounded-r-xl rounded-l-sm bg-gradient-to-br ${palette.panel} shadow-[0_18px_36px_rgba(15,23,42,0.18)] group-hover:-translate-y-1.5 group-hover:shadow-[0_24px_44px_rgba(59,110,165,0.22)] transition-[transform,box-shadow] duration-300`}
            >
                <span className={`absolute inset-y-0 left-0 w-2.5 ${palette.spine}`} />
                <span className="absolute inset-y-0 left-2.5 w-px bg-white/20" />
                <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.16)_1px,transparent_1px)] [background-size:14px_14px] opacity-40" />

                <div className="relative z-10 flex h-full flex-col px-5 py-5 pl-7">
                    <div className="flex items-start justify-between gap-2">
                        <span className={`h-1.5 w-10 rounded-full ${palette.accent}`} />
                        <BookOpen className={`w-4 h-4 ${palette.meta}`} />
                    </div>
                    <p className={`mt-6 text-[15px] sm:text-base font-semibold leading-snug line-clamp-4 ${palette.title}`}>
                        {title}
                    </p>
                    <p className={`mt-auto text-xs font-medium ${palette.meta}`}>{author}</p>
                </div>
            </div>
        </div>
    );
}

export default function EbookCard({ ebook, ref }) {
    const {
        slug,
        title,
        author,
        category,
        pages,
        rating,
        readers,
        theme = "navy",
        isFree = false,
        price = 0,
        originalPrice = null,
        discountTag = null,
    } = ebook;

    const href = `/ebooks/${slug}`;

    return (
        <motion.article
            ref={ref}
            layout
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.2 } }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="h-full"
        >
            <Link
                href={href}
                className="group h-full flex flex-col rounded-3xl bg-white border border-slate-200/80 hover:border-[#BFD6EA] hover:shadow-[0_20px_44px_rgba(59,110,165,0.14)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B6EA5] transition-[border-color,box-shadow] duration-300 overflow-hidden"
            >
                <div className="relative bg-gradient-to-b from-[#F4F8FC] to-white px-4 pt-7 pb-5">
                    <div className="absolute inset-x-4 top-4 flex items-center justify-between gap-2">
                        <span className="px-3 py-1 rounded-full bg-white text-xs font-medium text-slate-700 border border-slate-200/80">
                            {category}
                        </span>
                        <span className="flex items-center gap-1.5">
                            {discountTag && (
                                <span className="px-3 py-1 rounded-full bg-amber-300 text-xs font-medium text-slate-800">
                                    {discountTag}
                                </span>
                            )}
                            <span
                                className={`px-3 py-1 rounded-full text-xs font-medium ${
                                    isFree
                                        ? "bg-emerald-50 text-emerald-700 border border-emerald-200/80"
                                        : "bg-white text-slate-700 border border-slate-200/80"
                                }`}
                            >
                                {isFree ? "Free" : "Paid"}
                            </span>
                        </span>
                    </div>
                    <div className="pt-6">
                        <BookCover title={title} author={author} theme={theme} />
                    </div>
                </div>

                <div className="flex-1 flex flex-col p-5 sm:p-6">
                    <p className="flex flex-wrap items-center text-xs text-slate-500">
                        <span>{pages} pages</span>
                        <span aria-hidden="true" className="mx-2 text-slate-300">•</span>
                        <span>E-book</span>
                    </p>

                    <h3 className="mt-2.5 text-lg font-semibold leading-snug text-slate-800 group-hover:text-[#3B6EA5] transition-colors line-clamp-2">
                        {title}
                    </h3>
                    <p className="mt-1.5 text-sm text-slate-500 truncate">{author}</p>

                    <div className="mt-4 mb-5 flex items-center justify-between gap-3 text-sm">
                        <span className="inline-flex items-center gap-1.5 text-slate-500">
                            <Star aria-hidden="true" className="w-4 h-4 fill-amber-400 text-amber-400" />
                            <span className="font-bold text-slate-700">
                                <span className="sr-only">Rating </span>
                                {rating}
                            </span>
                            {readers && (
                                <span>
                                    ({readers}
                                    <span className="sr-only"> readers</span>)
                                </span>
                            )}
                        </span>
                    </div>

                    <div className="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                            <span className={`text-xl font-bold leading-none ${isFree ? "text-emerald-700" : "text-slate-800"}`}>
                                {isFree ? "Free" : `$${price.toLocaleString("en-US")}`}
                            </span>
                            {!isFree && originalPrice && (
                                <span className="text-sm text-slate-500 line-through">
                                    ${originalPrice.toLocaleString("en-US")}
                                </span>
                            )}
                        </div>

                        <span className="inline-flex items-center gap-1.5 shrink-0 rounded-xl bg-[#EEF4F9] px-4 py-2.5 text-sm font-medium text-[#3B6EA5] group-hover:bg-[#3B6EA5] group-hover:text-white transition-colors duration-300">
                            {isFree ? "Read" : "Details"}
                            <ArrowUpRight aria-hidden="true" className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                        </span>
                    </div>
                </div>
            </Link>
        </motion.article>
    );
}
