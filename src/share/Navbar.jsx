'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
    Search, X, Home, GraduationCap, BookOpen, Bookmark, User,
} from 'lucide-react';

const navLinks = [
    { href: '/courses', label: 'Courses' },
    { href: '/free-courses', label: 'Free Courses' },
    { href: '/ebooks', label: 'E-books' },
    { href: '/about', label: 'About' },
];

const mobileLinks = [
    { href: '/', label: 'Home', icon: Home },
    { href: '/courses', label: 'Courses', icon: GraduationCap },
    { href: '/ebooks', label: 'Books', icon: BookOpen },
    { href: '/my-learning', label: 'My Learning', icon: Bookmark },
    { href: '/profile', label: 'Profile', icon: User },
];

export default function Navbar() {
    const [showAnnouncement, setShowAnnouncement] = useState(true);
    const [scrolled, setScrolled] = useState(false);
    const [searchOpen, setSearchOpen] = useState(false);
    const [query, setQuery] = useState('');
    const [activeTab, setActiveTab] = useState('Home');

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 12);
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    return (
        <>
            <header className="sticky top-0 z-50 w-full shrink-0">
                {showAnnouncement && (
                    <div className="bg-[#EEF4F9] border-b border-[#DCE7F2] text-slate-700 text-xs sm:text-sm">
                        <div className="max-w-7xl mx-auto px-4 h-9 flex items-center justify-center relative">
                            <p className="font-medium truncate pr-6">
                                30% off on new batches/courses —{' '}
                                <Link
                                    href="/courses"
                                    className="text-[#3B6EA5] underline underline-offset-2 hover:text-[#2F5B8A]"
                                >
                                    View details
                                </Link>
                            </p>

                            <button
                                onClick={() => setShowAnnouncement(false)}
                                aria-label="Close announcement"
                                className="absolute right-3 p-1 rounded-full text-slate-500 hover:bg-white/80"
                            >
                                <X className="w-3.5 h-3.5" />
                            </button>
                        </div>
                    </div>
                )}

                <div
                    className={`transition-all duration-300 border-b ${scrolled
                        ? 'bg-white/75 backdrop-blur-md border-slate-200/80 shadow-[0_4px_20px_rgba(15,23,42,0.04)]'
                        : 'bg-white border-slate-200/60'
                        }`}
                >
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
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

                        <nav className="hidden lg:flex items-center gap-1">
                            {navLinks.map((item) => (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className="px-3.5 py-2 text-sm font-medium text-slate-600 hover:text-[#3B6EA5] hover:bg-slate-50 rounded-lg transition-colors"
                                >
                                    {item.label}
                                </Link>
                            ))}
                        </nav>

                        <div className="flex items-center gap-2.5">
                            <div className="hidden md:flex items-center relative">
                                <Search className="w-4 h-4 text-slate-400 absolute left-3 pointer-events-none" />
                                <input
                                    type="search"
                                    value={query}
                                    onChange={(e) => setQuery(e.target.value)}
                                    placeholder="Search courses..."
                                    className="w-48 lg:w-56 pl-9 pr-3 py-1.5 text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-700 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-[#3B6EA5] focus:ring-2 focus:ring-[#3B6EA5]/15 transition-all"
                                />
                            </div>

                            <button
                                onClick={() => setSearchOpen((prev) => !prev)}
                                aria-label="Toggle search"
                                className="md:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100"
                            >
                                <Search className="w-5 h-5" />
                            </button>

                            <Link
                                href="/login"
                                className="hidden sm:inline-flex px-3.5 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors"
                            >
                                Login
                            </Link>
                            <Link
                                href="/signup"
                                className="px-4 py-2 text-sm font-medium text-white bg-[#3B6EA5] hover:bg-[#315E8E] rounded-lg shadow-xs transition-colors whitespace-nowrap"
                            >
                                Start Learning
                            </Link>
                        </div>
                    </div>

                    {searchOpen && (
                        <div className="md:hidden px-4 pb-3 border-t border-slate-100 bg-white/95">
                            <div className="relative mt-2.5">
                                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                                <input
                                    type="search"
                                    autoFocus
                                    value={query}
                                    onChange={(e) => setQuery(e.target.value)}
                                    placeholder="Search courses, e-books..."
                                    className="w-full pl-9 pr-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-[#3B6EA5]"
                                />
                            </div>
                        </div>
                    )}
                </div>
            </header>

            <nav className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white/90 backdrop-blur-md border-t border-slate-200/80">
                <div className="grid grid-cols-5 h-16 px-1">
                    {mobileLinks.map(({ href, label, icon: Icon }) => {
                        const active = activeTab === label;
                        return (
                            <Link
                                key={href}
                                href={href}
                                onClick={() => setActiveTab(label)}
                                className={`flex flex-col items-center justify-center gap-1 text-[11px] font-medium transition-colors ${active ? 'text-[#3B6EA5]' : 'text-slate-500'
                                    }`}
                            >
                                <span className={`px-3 py-0.5 rounded-full ${active ? 'bg-[#EEF4F9]' : ''}`}>
                                    <Icon className="w-4.5 h-4.5" />
                                </span>
                                <span className="truncate">{label}</span>
                            </Link>
                        );
                    })}
                </div>
            </nav>
        </>
    );
}
