import {
    BookOpen,
    Check,
    GitMerge,
    MousePointer2,
    Sparkles,
} from "lucide-react";

// প্রতিটি কভার কার্ডের `group` hover-এ সাড়া দেয়, আলাদা করে লুপ অ্যানিমেশন চলে না
const LIFT = "transition-transform duration-500 ease-out motion-reduce:transition-none";

function PromptCover() {
    return (
        <div className="absolute inset-x-6 top-[34%] space-y-3">
            <p className={`ml-auto w-fit rounded-2xl rounded-br-md bg-white px-3.5 py-2 text-xs font-medium text-slate-700 group-hover:-translate-y-1 ${LIFT}`}>
                Summarize this report for my team
            </p>
            <div className={`flex items-start gap-2.5 group-hover:translate-y-1 ${LIFT}`}>
                <span className="w-7 h-7 shrink-0 rounded-full bg-[#9CC8F2] flex items-center justify-center">
                    <Sparkles className="w-3.5 h-3.5 text-[#17304D]" />
                </span>
                <div className="w-44 rounded-2xl rounded-tl-md bg-white/10 border border-white/15 p-3 space-y-2">
                    {["w-full", "w-4/5", "w-3/5"].map((width) => (
                        <span key={width} className={`block h-1.5 rounded-full bg-white/60 ${width}`} />
                    ))}
                </div>
            </div>
        </div>
    );
}

function LayoutCover() {
    return (
        <>
            <div className={`absolute left-6 right-16 top-14 -bottom-4 rounded-xl bg-white shadow-[0_12px_28px_rgba(59,110,165,0.16)] p-3 group-hover:-translate-y-1.5 ${LIFT}`}>
                <div className="flex gap-1.5 mb-3">
                    {[0, 1, 2].map((dot) => (
                        <span key={dot} className="w-2 h-2 rounded-full bg-slate-200" />
                    ))}
                </div>
                <span className="block h-12 rounded-lg bg-[#3B6EA5]" />
                <div className="mt-2 grid grid-cols-3 gap-2">
                    <span className="h-20 rounded-lg bg-[#CFE3F7]" />
                    <span className="h-20 rounded-lg bg-amber-200" />
                    <span className="h-20 rounded-lg bg-[#CFE3F7]" />
                </div>
            </div>
            <div className={`absolute right-6 top-24 -bottom-4 w-20 rounded-t-2xl bg-white border-4 border-b-0 border-[#17304D] p-1.5 space-y-1.5 group-hover:-translate-y-3 ${LIFT}`}>
                <span className="block h-8 rounded-md bg-[#3B6EA5]" />
                <span className="block h-7 rounded-md bg-amber-200" />
                <span className="block h-10 rounded-md bg-[#CFE3F7]" />
            </div>
        </>
    );
}

function FigmaCover() {
    return (
        <>
            <div className="absolute inset-0 bg-[radial-gradient(#E3C98F_1px,transparent_1px)] [background-size:16px_16px]" />
            <div className="absolute inset-0 flex items-center justify-center pt-6">
                <div className={`relative w-52 h-28 bg-white border-2 border-[#3B6EA5] p-3 flex gap-3 group-hover:scale-105 ${LIFT}`}>
                    <span className="w-20 h-full rounded-lg bg-[#F2B84B]" />
                    <div className="flex-1 pt-1 space-y-2">
                        <span className="block h-2 rounded-full bg-slate-300" />
                        <span className="block h-2 w-2/3 rounded-full bg-slate-200" />
                        <span className="block mt-4 h-6 w-14 rounded-md bg-[#3B6EA5]" />
                    </div>
                    {["-left-1.5 -top-1.5", "-right-1.5 -top-1.5", "-left-1.5 -bottom-1.5", "-right-1.5 -bottom-1.5"].map((corner) => (
                        <span key={corner} className={`absolute w-2.5 h-2.5 bg-white border-2 border-[#3B6EA5] ${corner}`} />
                    ))}
                    <MousePointer2 className={`absolute -right-7 -bottom-7 w-6 h-6 fill-[#17304D] text-white group-hover:-translate-x-4 group-hover:-translate-y-4 ${LIFT}`} />
                </div>
            </div>
        </>
    );
}

function GitCover() {
    return (
        <>
            <svg viewBox="0 0 360 225" className="absolute inset-0 w-full h-full" fill="none">
                <path d="M-10 145 H370" stroke="#17304D" strokeWidth="4" />
                <path d="M70 145 C105 145 100 90 135 90 H215 C250 90 245 145 280 145" stroke="#2F9E75" strokeWidth="4" />
                {[[70, 145], [175, 145], [280, 145]].map(([x, y]) => (
                    <circle key={x} cx={x} cy={y} r="9" fill="#fff" stroke="#17304D" strokeWidth="4" />
                ))}
                {[140, 210].map((x) => (
                    <circle key={x} cx={x} cy="90" r="9" fill="#fff" stroke="#2F9E75" strokeWidth="4" />
                ))}
            </svg>
            <span className={`absolute right-6 bottom-5 inline-flex items-center gap-1.5 rounded-xl bg-white px-3 py-2 text-xs font-medium text-slate-700 shadow-[0_8px_20px_rgba(15,23,42,0.1)] group-hover:-translate-y-1.5 ${LIFT}`}>
                <GitMerge className="w-4 h-4 text-[#2F9E75]" />
                Merged to main
            </span>
        </>
    );
}

function ResumeCover() {
    return (
        <>
            <div className={`absolute left-1/2 top-16 w-40 h-52 -translate-x-[70%] -rotate-6 rounded-lg bg-white/60 group-hover:-rotate-12 ${LIFT}`} />
            <div className={`absolute left-1/2 top-12 w-44 h-56 -translate-x-1/2 rounded-lg bg-white shadow-[0_12px_28px_rgba(59,110,165,0.18)] p-4 group-hover:-translate-y-2 ${LIFT}`}>
                <div className="flex items-center gap-3">
                    <span className="w-10 h-10 rounded-full bg-[#3B6EA5]" />
                    <div className="flex-1 space-y-2">
                        <span className="block h-2 rounded-full bg-slate-400" />
                        <span className="block h-1.5 w-2/3 rounded-full bg-slate-200" />
                    </div>
                </div>
                <div className="mt-5 space-y-2.5">
                    {["w-3/4", "w-full", "w-5/6"].map((width) => (
                        <div key={width} className="flex items-center gap-2">
                            <Check className="w-3.5 h-3.5 shrink-0 text-emerald-600" />
                            <span className={`h-1.5 rounded-full bg-slate-200 ${width}`} />
                        </div>
                    ))}
                </div>
            </div>
        </>
    );
}

function RouterCover() {
    const files = [
        { name: "app", indent: "" },
        { name: "layout.jsx", indent: "ml-5" },
        { name: "page.jsx", indent: "ml-5", active: true },
        { name: "courses/[slug]", indent: "ml-5" },
    ];

    return (
        <div className={`absolute left-6 right-6 top-14 -bottom-4 rounded-xl bg-white/[0.07] border border-white/15 p-4 space-y-1 font-mono text-xs text-white/75 group-hover:-translate-y-1.5 ${LIFT}`}>
            {files.map(({ name, indent, active }) => (
                <p key={name} className={`${indent} w-fit rounded-md px-2 py-1 ${active ? "bg-[#9CC8F2] text-[#17304D]" : ""}`}>
                    {name}
                </p>
            ))}
        </div>
    );
}

function DefaultCover() {
    return (
        <div className="absolute inset-0 flex items-center justify-center">
            <span className={`w-20 h-20 rounded-3xl bg-white shadow-[0_12px_28px_rgba(59,110,165,0.16)] flex items-center justify-center group-hover:scale-110 ${LIFT}`}>
                <BookOpen className="w-9 h-9 text-[#3B6EA5]" />
            </span>
        </div>
    );
}

const COVERS = {
    prompt: { Visual: PromptCover, background: "bg-[#17304D]" },
    layout: { Visual: LayoutCover, background: "bg-[#DCEBFA]" },
    figma: { Visual: FigmaCover, background: "bg-[#FCF1D9]" },
    git: { Visual: GitCover, background: "bg-[#DDF3E9]" },
    resume: { Visual: ResumeCover, background: "bg-[#CADFF4]" },
    router: { Visual: RouterCover, background: "bg-[#25507F]" },
};

const DEFAULT_COVER = { Visual: DefaultCover, background: "bg-[#EEF4F9]" };

export default function CourseCover({ name }) {
    const { Visual, background } = COVERS[name] ?? DEFAULT_COVER;

    return (
        <div aria-hidden="true" className={`absolute inset-0 overflow-hidden ${background}`}>
            <Visual />
        </div>
    );
}
