// components/LoadingSpinner.jsx
export default function LoadingSpinner({
    variant = "brand", // "brand" | "ring" | "dots"
    size = "lg", // "sm" | "md" | "lg"
    label = "Loading...",
    fullScreen = false,
}) {
    const ringSizes = {
        sm: "w-6 h-6 border-2",
        md: "w-11 h-11 border-[3px]",
        lg: "w-16 h-16 border-4",
    };

    const logoOuterSizes = {
        sm: "w-14 h-14",
        md: "w-20 h-20",
        lg: "w-28 h-28",
    };

    const logoInnerSizes = {
        sm: "w-9 h-9 rounded-lg p-1",
        md: "w-14 h-14 rounded-xl p-1.5",
        lg: "w-20 h-20 rounded-2xl p-2.5",
    };

    const dotSizes = {
        sm: "w-2 h-2",
        md: "w-3 h-3",
        lg: "w-4 h-4",
    };

    const content = (
        <div
            role="status"
            aria-live="polite"
            className="flex flex-col items-center justify-center gap-5"
        >
            {variant === "brand" && (
                <>
                    <div
                        className={`relative flex items-center justify-center ${logoOuterSizes[size]}`}
                    >
                        {/* হালকা pulsing outer halo */}
                        <span className="absolute inset-0 rounded-2xl bg-[#3B6EA5]/10 animate-ping [animation-duration:2.2s]" />
                        {/* Rotating border ring */}
                        <span className="absolute inset-0 rounded-2xl border-[3px] border-[#DCE7F2] border-t-[#3B6EA5] animate-spin [animation-duration:1.4s]" />
                        {/* SkillUper Logo Box */}
                        <div
                            className={`relative bg-[#EEF4F9] border border-[#CFE0EF] flex items-center justify-center overflow-hidden shadow-xs ${logoInnerSizes[size]}`}
                        >
                            <img
                                src="/logo.png"
                                alt="SkillUper Logo"
                                className="w-full h-full object-contain animate-pulse [animation-duration:2s]"
                            />
                        </div>
                    </div>

                    <div className="text-center space-y-1.5">
                        <p className="text-xl font-semibold tracking-tight text-slate-800">
                            Skill<span className="text-[#3B6EA5]">Uper</span>
                        </p>
                        {label && (
                            <p className="text-sm font-medium text-slate-500 animate-pulse">
                                {label}
                            </p>
                        )}
                    </div>
                </>
            )}

            {variant === "ring" && (
                <div className="flex flex-col items-center gap-3">
                    <div
                        className={`rounded-full border-[#DCE7F2] border-t-[#3B6EA5] border-r-[#3B6EA5]/40 animate-spin ${ringSizes[size]}`}
                    />
                    {label && (
                        <span className="text-sm font-medium text-slate-500">{label}</span>
                    )}
                </div>
            )}

            {variant === "dots" && (
                <div className="flex flex-col items-center gap-3">
                    <div className="flex items-center gap-2">
                        <span
                            className={`rounded-full bg-[#3B6EA5] animate-bounce [animation-delay:-0.3s] ${dotSizes[size]}`}
                        />
                        <span
                            className={`rounded-full bg-[#3B6EA5]/75 animate-bounce [animation-delay:-0.15s] ${dotSizes[size]}`}
                        />
                        <span
                            className={`rounded-full bg-[#3B6EA5]/50 animate-bounce ${dotSizes[size]}`}
                        />
                    </div>
                    {label && (
                        <span className="text-sm font-medium text-slate-500">{label}</span>
                    )}
                </div>
            )}

            <span className="sr-only">{label}</span>
        </div>
    );

    if (fullScreen) {
        return (
            <div className="fixed inset-0 z-50 bg-[#F7F9FC]/90 backdrop-blur-sm flex items-center justify-center p-4">
                {content}
            </div>
        );
    }

    return (
        <div className="min-h-dvh w-full flex items-center justify-center bg-[#F7F9FC] px-4">
            {content}
        </div>
    );
}
