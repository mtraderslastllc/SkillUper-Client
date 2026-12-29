import Link from 'next/link';
import {
    Home,
    GraduationCap,
    BookOpen,
    Compass,
    Bookmark,
    ArrowLeft,
    ArrowRight,
    Search,
    HelpCircle,
} from 'lucide-react';

const quickLinks = [
    {
        title: 'All Courses',
        desc: 'Explore structured batches & guided tracks.',
        href: '/courses',
        icon: GraduationCap,
    },
    {
        title: 'Free Courses',
        desc: 'Start learning core skills at no cost.',
        href: '/free-courses',
        icon: Compass,
    },
    {
        title: 'E-books Library',
        desc: 'Download study guides and handbooks.',
        href: '/ebooks',
        icon: BookOpen,
    },
    {
        title: 'My Learning',
        desc: 'Continue your enrolled courses.',
        href: '/my-learning',
        icon: Bookmark,
    },
];

export default function NotFound() {
    return (
        <main className="min-h-screen bg-[#F7F9FC] text-slate-800 flex flex-col justify-between px-4 sm:px-6 py-8">
            {/* Brand Header */}
            <div className="max-w-5xl w-full mx-auto flex items-center justify-between">
                <Link href="/" className="inline-flex items-center gap-2.5 group">
                    <div className="w-9 h-9 rounded-xl bg-[#EEF4F9] border border-[#CFE0EF] flex items-center justify-center overflow-hidden p-1.5 group-hover:bg-[#E4EEF7] transition-colors">
                        <img
                            src="/logo.png"
                            alt="SkillUper Logo"
                            className="w-full h-full object-contain"
                        />
                    </div>
                    <span className="text-lg font-semibold tracking-tight text-slate-800">
                        Skill<span className="text-[#3B6EA5]">Uper</span>
                    </span>
                </Link>



                <Link
                    href="/support"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-[#3B6EA5] transition-colors"
                >
                    <HelpCircle className="w-4 h-4" />
                    Need help?
                </Link>
            </div>

            {/* Main 404 Card */}
            <section className="max-w-3xl w-full mx-auto my-12 text-center">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EEF4F9] border border-[#DCE7F2] text-[#3B6EA5] text-xs font-medium tracking-wide uppercase">
                    Error 404 · Page Not Found
                </div>

                <div className="mt-6 flex items-center justify-center gap-3 select-none">
                    <span className="text-7xl sm:text-8xl font-bold tracking-tight text-[#3B6EA5]/90">
                        4
                    </span>
                    <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-white border border-[#DCE7F2] shadow-[0_8px_24px_rgba(59,110,165,0.08)] flex items-center justify-center">
                        {/* <BookOpen className="w-8 h-8 sm:w-10 sm:h-10 text-[#3B6EA5]" /> */}
                        <img
                            src="/logo.png"
                            alt="SkillUper Logo"
                            className="w-8 h-8 sm:w-10 sm:h-10 object-contain"
                        />
                    </div>
                    <span className="text-7xl sm:text-8xl font-bold tracking-tight text-[#3B6EA5]/90">
                        4
                    </span>
                </div>

                <h1 className="mt-6 text-2xl sm:text-3xl font-semibold tracking-tight text-slate-800">
                    We couldn&apos;t find this page on SkillUper
                </h1>
                <p className="mt-3 text-sm sm:text-base text-slate-500 max-w-xl mx-auto leading-relaxed">
                    The lesson, course, or resource you&apos;re looking for may have been moved,
                    renamed, or the link might contain a typo.
                </p>

                {/* Search Form (navigates to /courses?q=...) */}
                <form
                    action="/courses"
                    method="GET"
                    className="mt-7 max-w-md mx-auto relative flex items-center"
                >
                    <Search className="w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none" />
                    <input
                        type="search"
                        name="q"
                        placeholder="Search courses, free classes, or e-books..."
                        className="w-full pl-10 pr-24 py-2.5 text-sm bg-white border border-slate-200 rounded-xl text-slate-700 placeholder:text-slate-400 shadow-xs focus:outline-none focus:border-[#3B6EA5] focus:ring-2 focus:ring-[#3B6EA5]/15"
                    />
                    <button
                        type="submit"
                        className="absolute right-1.5 px-3.5 py-1.5 text-xs font-medium text-white bg-[#3B6EA5] hover:bg-[#315E8E] rounded-lg transition-colors"
                    >
                        Search
                    </button>
                </form>

                {/* Primary Actions */}
                <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                    <Link
                        href="/"
                        className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#3B6EA5] hover:bg-[#315E8E] rounded-xl shadow-[0_1px_3px_rgba(59,110,165,0.2)] transition-colors"
                    >
                        <Home className="w-4 h-4" />
                        Back to Home
                    </Link>
                    <Link
                        href="/courses"
                        className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 hover:border-slate-300 rounded-xl transition-colors"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        Browse Courses
                    </Link>
                </div>

                {/* Helpful Destination Cards */}
                <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-left">
                    {quickLinks.map(({ title, desc, href, icon: Icon }) => (
                        <Link
                            key={href}
                            href={href}
                            className="group bg-white border border-slate-200/80 rounded-2xl p-4 hover:border-[#CFE0EF] hover:shadow-[0_8px_24px_rgba(59,110,165,0.06)] transition-all flex flex-col justify-between"
                        >
                            <div>
                                <div className="w-9 h-9 rounded-xl bg-[#EEF4F9] flex items-center justify-center mb-3 group-hover:bg-[#E4EEF7] transition-colors">
                                    <Icon className="w-4.5 h-4.5 text-[#3B6EA5]" />
                                </div>
                                <h2 className="text-sm font-semibold text-slate-800">{title}</h2>
                                <p className="text-xs text-slate-500 mt-1 leading-relaxed">{desc}</p>
                            </div>
                            <span className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-[#3B6EA5]">
                                Explore <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                            </span>
                        </Link>
                    ))}
                </div>
            </section>

            {/* Footer */}
            <footer className="max-w-5xl w-full mx-auto pt-6 border-t border-slate-200/70 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-400">
                <p>© 2027 SkillUper. All rights reserved.</p>
                <div className="flex items-center gap-4">
                    <Link href="/about" className="hover:text-slate-600 transition-colors">
                        About
                    </Link>
                    <Link href="/contact" className="hover:text-slate-600 transition-colors">
                        Contact
                    </Link>
                    <Link href="/courses" className="hover:text-slate-600 transition-colors">
                        Courses
                    </Link>
                </div>
            </footer>
        </main>
    );
}