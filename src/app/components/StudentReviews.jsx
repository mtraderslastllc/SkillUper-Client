"use client";

import { useState, useEffect, useRef } from "react";
import {
    animate,
    AnimatePresence,
    motion,
    MotionConfig,
    useInView,
    useMotionValue,
    useReducedMotion,
} from "framer-motion";
import { ChevronLeft, ChevronRight, Pause, Play, Star } from "lucide-react";


// highlight অবশ্যই quote এর ভেতরের হুবহু একটা অংশ হতে হবে
const REVIEWS = [
    {
        id: "rv-featured",
        name: "Adnan Rahman",
        role: "Junior Frontend Developer",
        rating: 5,
        course: "Full-Stack Next.js Bootcamp",
        date: "December 2026",
        quote:
            "The lessons stay close to real work. I finished the bootcamp with a deployed app, a clearer portfolio, and the confidence to talk through my decisions in interviews.",
        highlight: "a deployed app, a clearer portfolio,",
    },
    {
        id: "rv-1",
        name: "Imran Hossain",
        role: "Product Designer",
        rating: 5,
        course: "Product UI/UX Design",
        date: "November 2026",
        quote:
            "The critique style is practical. I left with a tighter case study and a component system I still use on client projects.",
        highlight: "I still use on client projects.",
    },
    {
        id: "rv-2",
        name: "Nabila Chowdhury",
        role: "Marketing Associate",
        rating: 5,
        course: "Prompt Engineering Playbook",
        date: "December 2026",
        quote:
            "I started with the free e-book, then used the same prompts at work. Reports that took an afternoon now take under an hour.",
        highlight: "now take under an hour.",
    },
    {
        id: "rv-3",
        name: "Mehedi Hasan",
        role: "Career Switcher",
        rating: 4,
        course: "Job-Ready Frontend Career Track",
        date: "October 2026",
        quote:
            "The weekly structure kept me consistent. The portfolio projects were the part hiring managers actually asked about.",
        highlight: "hiring managers actually asked about.",
    },
    {
        id: "rv-4",
        name: "Rakibul Karim",
        role: "Software Engineer",
        rating: 5,
        course: "Build AI Agents & Automation",
        date: "November 2026",
        quote:
            "Clear explanations, useful labs, and no filler. I shipped an internal workflow the same week I finished the course.",
        highlight: "the same week I finished the course.",
    },
];

const STORY_SECONDS = 8; // প্রতিটা রিভিউ কত সেকেন্ড থাকবে
const WORD_DELAY = 0.05;

// প্রতিটা স্টোরির সাথে কার্ডের রঙও বদলাবে
const THEMES = [
    {
        card: "bg-[#17304D]",
        text: "text-white",
        muted: "text-white/75",
        line: "border-white/15",
        avatar: "bg-[#9CC8F2] text-[#17304D]",
    },
    {
        card: "bg-[#CFE3F7]",
        text: "text-[#17304D]",
        muted: "text-[#17304D]/75",
        line: "border-[#17304D]/15",
        avatar: "bg-[#17304D] text-white",
    },
    {
        card: "bg-[#33639A]",
        text: "text-white",
        muted: "text-white/85",
        line: "border-white/20",
        avatar: "bg-white text-[#33639A]",
    },
];

const getTheme = (index) => THEMES[index % THEMES.length];

const getInitials = (name) =>
    name
        .split(" ")
        .map((part) => part[0])
        .slice(0, 2)
        .join("");

function Words({ text, start }) {
    return text
        .split(" ")
        .filter(Boolean)
        .map((word, i) => (
            <motion.span
                key={`${word}-${i}`}
                initial={{ opacity: 0.15 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3, delay: 0.25 + (start + i) * WORD_DELAY }}
            >
                {word}{" "}
            </motion.span>
        ));
}

function Quote({ review }) {
    const [before, after = ""] = review.quote.split(review.highlight);
    const countWords = (text) => text.split(" ").filter(Boolean).length;
    const highlightStart = countWords(before);
    const highlightCount = countWords(review.highlight);

    return (
        <>
            <Words text={before} start={0} />
            <motion.span
                initial={{ backgroundSize: "0% 100%" }}
                animate={{ backgroundSize: "100% 100%" }}
                transition={{
                    duration: highlightCount * WORD_DELAY + 0.35,
                    delay: 0.2 + highlightStart * WORD_DELAY,
                    ease: "easeOut",
                }}
                className="rounded-md bg-no-repeat bg-[linear-gradient(#FCD34D,#FCD34D)] text-[#17304D] pl-1.5"
            >
                <Words text={review.highlight} start={highlightStart} />
            </motion.span>{" "}
            <Words text={after} start={highlightStart + highlightCount} />
        </>
    );
}

function StoryCard({ review, theme, animated }) {
    return (
        <div
            className={`h-full flex flex-col justify-between gap-8 rounded-[28px] p-6 sm:p-9 lg:p-11 ${theme.card} ${theme.text}`}
        >
            <div>
                <div className="flex items-center justify-between gap-4">
                    <div
                        role="img"
                        aria-label={`${review.rating} out of 5 stars`}
                        className="flex items-center gap-1"
                    >
                        {[1, 2, 3, 4, 5].map((star) => (
                            <Star
                                key={star}
                                className={`w-5 h-5 ${star <= review.rating
                                    ? "fill-amber-400 text-amber-400"
                                    : "fill-current opacity-20"
                                    }`}
                            />
                        ))}
                    </div>
                    <span className={`text-sm ${theme.muted}`}>{review.date}</span>
                </div>

                <blockquote className="mt-7 text-[22px] sm:text-[28px] lg:text-[32px] font-medium tracking-tight leading-[1.4]">
                    {animated ? <Quote review={review} /> : review.quote}
                </blockquote>
            </div>

            <div className={`flex items-center gap-3.5 pt-5 border-t ${theme.line}`}>
                <span
                    aria-hidden="true"
                    className={`w-12 h-12 shrink-0 rounded-full flex items-center justify-center text-sm font-semibold ${theme.avatar}`}
                >
                    {getInitials(review.name)}
                </span>
                <div className="min-w-0">
                    <p className="font-semibold">
                        {review.name}
                        <span className={`font-normal ${theme.muted}`}>, {review.role}</span>
                    </p>
                    <p className={`mt-0.5 text-sm ${theme.muted}`}>{review.course}</p>
                </div>
            </div>
        </div>
    );
}

export default function StudentReviews() {
    const [current, setCurrent] = useState(0);
    const [isHovered, setIsHovered] = useState(false);
    const [isStopped, setIsStopped] = useState(false);

    const stageRef = useRef(null);
    const timerRef = useRef(null);
    const progress = useMotionValue(0);
    const isInView = useInView(stageRef, { amount: 0.4 });
    const reduceMotion = useReducedMotion();

    const isPaused = isHovered || isStopped || !isInView || Boolean(reduceMotion);

    const goTo = (index) => setCurrent((index + REVIEWS.length) % REVIEWS.length);

    // নতুন স্টোরি এলে প্রগ্রেস শুরু থেকে চলবে, শেষ হলে পরেরটা আসবে
    useEffect(() => {
        progress.set(0);
        const controls = animate(progress, 1, {
            duration: STORY_SECONDS,
            ease: "linear",
            onComplete: () => setCurrent((prev) => (prev + 1) % REVIEWS.length),
        });
        controls.pause();
        timerRef.current = controls;

        return () => controls.stop();
    }, [current, progress]);

    useEffect(() => {
        if (isPaused) timerRef.current?.pause();
        else timerRef.current?.play();
    }, [isPaused, current]);

    const handleDragEnd = (_, info) => {
        if (info.offset.x < -60) goTo(current + 1);
        else if (info.offset.x > 60) goTo(current - 1);
    };

    const controlClass =
        "w-11 h-11 rounded-full bg-white border border-[#CFE0EF] text-[#3B6EA5] flex items-center justify-center hover:bg-[#3B6EA5] hover:border-[#3B6EA5] hover:text-white transition-colors";

    return (
        <MotionConfig reducedMotion="user">
            <section className="relative overflow-hidden bg-white py-16 sm:py-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 lg:items-center">
                    {/* Heading + Learner Picker */}
                    <div className="lg:col-span-5 min-w-0">
                        <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-semibold tracking-tight text-slate-800 leading-[1.15]">
                            What students say about{" "}
                            <span className="text-[#3B6EA5]">SkillUper</span>
                        </h2>
                        <p className="mt-3 text-sm sm:text-base text-slate-500 leading-relaxed max-w-md">
                            Real notes from learners who used the courses, e-books, and career
                            tracks to build skills they can use at work.
                        </p>

                        <div className="mt-7 flex lg:flex-col gap-2 lg:gap-1">
                            {REVIEWS.map((review, idx) => {
                                const isActive = idx === current;
                                return (
                                    <button
                                        key={review.id}
                                        type="button"
                                        onClick={() => goTo(idx)}
                                        aria-label={`Read the review from ${review.name}`}
                                        aria-pressed={isActive}
                                        className="group relative flex-1 lg:flex-none flex items-center justify-center lg:justify-start gap-3.5 rounded-2xl p-2 lg:px-3.5 lg:py-3 text-left"
                                    >
                                        {isActive && (
                                            <motion.span
                                                layoutId="active-review"
                                                transition={{ type: "spring", stiffness: 320, damping: 32 }}
                                                className="absolute inset-0 rounded-2xl bg-[#EEF4F9] overflow-hidden"
                                            >
                                                <motion.span
                                                    style={{ scaleX: progress }}
                                                    className="absolute bottom-0 inset-x-0 h-[3px] origin-left bg-[#3B6EA5]"
                                                />
                                            </motion.span>
                                        )}
                                        <span
                                            className={`relative w-11 h-11 shrink-0 rounded-full flex items-center justify-center text-sm font-semibold transition-colors duration-300 ${isActive
                                                ? "bg-[#3B6EA5] text-white"
                                                : "bg-[#E4EEF7] text-[#3B6EA5] group-hover:bg-[#CFE0EF]"
                                                }`}
                                        >
                                            {getInitials(review.name)}
                                        </span>
                                        <span className="relative hidden lg:block min-w-0">
                                            <span
                                                className={`block text-[15px] font-semibold transition-colors ${isActive
                                                    ? "text-slate-800"
                                                    : "text-slate-600 group-hover:text-[#3B6EA5]"
                                                    }`}
                                            >
                                                {review.name}
                                            </span>
                                            <span className="block text-sm text-slate-500 truncate">
                                                {review.course}
                                            </span>
                                        </span>
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    {/* Story Stage */}
                    <div className="lg:col-span-7 min-w-0">
                        <div
                            ref={stageRef}
                            onPointerEnter={(e) => e.pointerType === "mouse" && setIsHovered(true)}
                            onPointerLeave={() => setIsHovered(false)}
                            className="relative grid"
                        >
                            {/* Next cards peeking out from behind */}
                            <motion.div
                                key={`back-2-${current}`}
                                initial={{ rotate: 0 }}
                                animate={{ rotate: 5 }}
                                transition={{ type: "spring", stiffness: 140, damping: 16 }}
                                className={`absolute inset-3 rounded-[28px] ${getTheme((current + 2) % REVIEWS.length).card}`}
                            />
                            <motion.div
                                key={`back-1-${current}`}
                                initial={{ rotate: 5 }}
                                animate={{ rotate: -3 }}
                                transition={{ type: "spring", stiffness: 140, damping: 16 }}
                                className={`absolute inset-2 rounded-[28px] ${getTheme((current + 1) % REVIEWS.length).card}`}
                            />

                            {/* Invisible copies reserve the tallest review's height, so nothing jumps */}
                            {REVIEWS.map((review) => (
                                <div
                                    key={`sizer-${review.id}`}
                                    aria-hidden="true"
                                    className="invisible col-start-1 row-start-1"
                                >
                                    <StoryCard review={review} theme={THEMES[0]} />
                                </div>
                            ))}

                            <AnimatePresence initial={false}>
                                <motion.div
                                    key={REVIEWS[current].id}
                                    initial={{ opacity: 0, scale: 0.94, rotate: -3 }}
                                    animate={{ opacity: 1, scale: 1, rotate: 0, zIndex: 1 }}
                                    exit={{ opacity: 0, x: -140, rotate: -10, zIndex: 2 }}
                                    transition={{ duration: 0.45, ease: "easeOut" }}
                                    drag="x"
                                    dragConstraints={{ left: 0, right: 0 }}
                                    dragElastic={0.35}
                                    onDragEnd={handleDragEnd}
                                    className="relative col-start-1 row-start-1 cursor-grab active:cursor-grabbing select-none"
                                >
                                    <StoryCard
                                        review={REVIEWS[current]}
                                        theme={getTheme(current)}
                                        animated
                                    />
                                </motion.div>
                            </AnimatePresence>
                        </div>

                        {/* Controls */}
                        <div className="relative z-10 mt-10 flex items-center justify-center lg:justify-end gap-2.5">
                            <button
                                type="button"
                                onClick={() => goTo(current - 1)}
                                aria-label="Previous review"
                                className={controlClass}
                            >
                                <ChevronLeft className="w-5 h-5" />
                            </button>
                            {!reduceMotion && (
                                <button
                                    type="button"
                                    onClick={() => setIsStopped((prev) => !prev)}
                                    aria-label={isStopped ? "Play reviews" : "Pause reviews"}
                                    className={controlClass}
                                >
                                    {isStopped ? (
                                        <Play className="w-4 h-4 fill-current" />
                                    ) : (
                                        <Pause className="w-4 h-4 fill-current" />
                                    )}
                                </button>
                            )}
                            <button
                                type="button"
                                onClick={() => goTo(current + 1)}
                                aria-label="Next review"
                                className={controlClass}
                            >
                                <ChevronRight className="w-5 h-5" />
                            </button>
                        </div>
                    </div>
                </div>
            </section>
        </MotionConfig>
    );
}