"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Award, Star } from "lucide-react";
import CourseCover from "./CourseCover";

// ছবি লোড হলে তবেই দেখা যায়; না থাকলে নিচের কভার বা নামের অক্ষর দেখা যাবে
function FadeInImage({ src, alt, sizes, className = "" }) {
    const [loaded, setLoaded] = useState(false);

    if (!src) return null;

    return (
        <Image
            src={src}
            alt={alt}
            fill
            sizes={sizes}
            onLoad={() => setLoaded(true)}
            className={`object-cover ${loaded ? "opacity-100" : "opacity-0"} ${className}`}
        />
    );
}

export default function CourseCard({ course, ref }) {
    const {
        slug,
        title,
        thumbnail,
        cover,
        category,
        level,
        duration,
        lessons,
        students,
        rating,
        instructor,
        instructorAvatar,
        isFree = false,
        price = 0,
        originalPrice = null,
        discountTag = null,
        certificate = true,
    } = course;

    const courseHref = isFree ? `/free-courses/${slug}` : `/courses/${slug}`;
    const meta = [level, duration, lessons && `${lessons} lessons`].filter(Boolean);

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
                href={courseHref}
                className="group h-full flex flex-col rounded-3xl bg-white border border-slate-200/80 hover:border-[#BFD6EA] hover:shadow-[0_20px_44px_rgba(59,110,165,0.14)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B6EA5] transition-[border-color,box-shadow] duration-300 overflow-hidden"
            >
                {/* Cover: illustration first, real thumbnail on top once it loads */}
                <div className="relative aspect-[16/10] overflow-hidden">
                    <CourseCover name={cover} />
                    <FadeInImage
                        src={thumbnail}
                        alt=""
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 400px"
                        className="group-hover:scale-105 transition duration-500 ease-out"
                    />

                    <div className="absolute inset-x-4 top-4 flex items-center justify-between gap-2">
                        <span className="px-3 py-1 rounded-full bg-white text-xs font-medium text-slate-700">
                            {category}
                        </span>
                        {discountTag && (
                            <span className="px-3 py-1 rounded-full bg-amber-300 text-xs font-medium text-slate-800">
                                {discountTag}
                            </span>
                        )}
                    </div>
                </div>

                <div className="flex-1 flex flex-col p-5 sm:p-6">
                    <p className="flex flex-wrap items-center text-xs text-slate-500">
                        {meta.map((item, i) => (
                            <span key={item}>
                                {i > 0 && <span aria-hidden="true" className="mx-2 text-slate-300">•</span>}
                                {item}
                            </span>
                        ))}
                    </p>

                    <h3 className="mt-2.5 text-lg sm:text-xl font-semibold leading-snug text-slate-800 group-hover:text-[#3B6EA5] transition-colors line-clamp-2">
                        {title}
                    </h3>

                    <div className="mt-4 mb-5 flex items-center justify-between gap-3 text-sm">
                        <div className="flex items-center gap-2.5 min-w-0">
                            <span className="relative w-8 h-8 shrink-0 rounded-full overflow-hidden bg-[#DCEBFA] text-[#2E5886] text-xs font-bold flex items-center justify-center">
                                <span aria-hidden="true">{instructor?.charAt(0)}</span>
                                <FadeInImage src={instructorAvatar} alt="" sizes="32px" />
                            </span>
                            <span className="text-slate-600 truncate">{instructor}</span>
                        </div>

                        <span className="inline-flex items-center gap-1.5 shrink-0 text-slate-500">
                            <Star aria-hidden="true" className="w-4 h-4 fill-amber-400 text-amber-400" />
                            <span className="font-bold text-slate-700">
                                <span className="sr-only">Rating </span>
                                {rating}
                            </span>
                            {students && (
                                <span>
                                    ({students}
                                    <span className="sr-only"> students</span>)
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
                            {certificate && (
                                <span className="inline-flex items-center gap-1 text-xs text-slate-500">
                                    <Award aria-hidden="true" className="w-4 h-4 text-[#3B6EA5]" />
                                    Certificate
                                </span>
                            )}
                        </div>

                        <span className="inline-flex items-center gap-1.5 shrink-0 rounded-xl bg-[#EEF4F9] px-4 py-2.5 text-sm font-medium text-[#3B6EA5] group-hover:bg-[#3B6EA5] group-hover:text-white transition-colors duration-300">
                            {isFree ? "Enroll" : "Details"}
                            <ArrowUpRight aria-hidden="true" className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                        </span>
                    </div>
                </div>
            </Link>
        </motion.article>
    );
}
