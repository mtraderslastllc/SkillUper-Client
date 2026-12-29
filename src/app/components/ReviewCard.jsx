"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";

function StarRating({ rating, light = false }) {
    return (
        <span className="inline-flex items-center gap-0.5" aria-label={`Rated ${rating} out of 5`}>
            {Array.from({ length: 5 }, (_, index) => {
                const filled = index < rating;
                return (
                    <Star
                        key={index}
                        aria-hidden="true"
                        className={`w-4 h-4 ${
                            filled
                                ? "fill-amber-400 text-amber-400"
                                : light
                                  ? "text-white/25"
                                  : "text-slate-200"
                        }`}
                    />
                );
            })}
        </span>
    );
}

export default function ReviewCard({ review, featured = false, ref }) {
    const { name, role, photo, quote, course, rating, date } = review;

    return (
        <motion.article
            ref={ref}
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className={`group relative h-full overflow-hidden rounded-[28px] transition-[transform,box-shadow,border-color] duration-300 ${
                featured
                    ? "bg-gradient-to-br from-[#12263F] via-[#1C3F66] to-[#2F5F94] text-white shadow-[0_28px_60px_rgba(18,38,63,0.22)]"
                    : "bg-white border border-slate-200/80 hover:border-[#BFD6EA] hover:shadow-[0_22px_48px_rgba(59,110,165,0.12)] hover:-translate-y-1"
            }`}
        >
            {featured && (
                <>
                    <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.12)_1px,transparent_1px)] [background-size:20px_20px] opacity-35" />
                    <div className="pointer-events-none absolute -top-16 -right-10 w-56 h-56 rounded-full bg-[#7FB0DE]/25 blur-3xl" />
                    <div className="pointer-events-none absolute -bottom-20 -left-8 w-48 h-48 rounded-full bg-[#4F86C0]/20 blur-3xl" />
                </>
            )}

            <div className={`relative z-10 flex h-full flex-col ${featured ? "p-7 sm:p-9" : "p-6 sm:p-7"}`}>
                <div className="flex items-start justify-between gap-3">
                    <StarRating rating={rating} light={featured} />
                    <span
                        className={`flex h-10 w-10 items-center justify-center rounded-2xl ${
                            featured ? "bg-white/10 text-white/70" : "bg-[#EEF4F9] text-[#3B6EA5]"
                        }`}
                    >
                        <Quote aria-hidden="true" className="w-4 h-4" />
                    </span>
                </div>

                <blockquote
                    className={`mt-5 flex-1 leading-relaxed ${
                        featured
                            ? "text-lg sm:text-[22px] sm:leading-9 text-white/92"
                            : "text-[15px] sm:text-base text-slate-600"
                    }`}
                >
                    “{quote}”
                </blockquote>

                <div className={`mt-7 pt-5 border-t ${featured ? "border-white/12" : "border-slate-100"}`}>
                    <div className="flex items-center gap-3">
                        <span
                            className={`relative h-12 w-12 shrink-0 overflow-hidden rounded-full flex items-center justify-center text-sm font-bold ${
                                featured
                                    ? "bg-white/12 text-white ring-2 ring-white/15"
                                    : "bg-[#DCEBFA] text-[#2E5886] ring-2 ring-white"
                            }`}
                        >
                            <span aria-hidden="true">{name.charAt(0)}</span>
                            {photo && (
                                <Image
                                    src={photo}
                                    alt=""
                                    fill
                                    sizes="48px"
                                    className="object-cover object-[center_30%]"
                                />
                            )}
                        </span>
                        <div className="min-w-0">
                            <p className={`font-semibold truncate ${featured ? "text-white" : "text-slate-800"}`}>
                                {name}
                            </p>
                            <p className={`text-sm truncate ${featured ? "text-white/65" : "text-slate-500"}`}>
                                {role}
                            </p>
                        </div>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center gap-2">
                        <span
                            className={`inline-flex max-w-full truncate rounded-full px-3 py-1 text-xs font-medium ${
                                featured
                                    ? "bg-white/10 text-white/80"
                                    : "bg-[#F4F8FC] text-[#3B6EA5]"
                            }`}
                        >
                            {course}
                        </span>
                        {date && (
                            <span className={`text-xs ${featured ? "text-white/50" : "text-slate-400"}`}>
                                {date}
                            </span>
                        )}
                    </div>
                </div>
            </div>
        </motion.article>
    );
}
