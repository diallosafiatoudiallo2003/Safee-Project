'use client';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { useLanguage } from '@/i18n/LanguageContext';
import { Languages, ChevronDown } from 'lucide-react';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [user, setUser] = useState<any>(null);
    const { language, setLanguage, t } = useLanguage();
    const [isLangOpen, setIsLangOpen] = useState(false);

    useEffect(() => {
        const checkUser = () => {
            const userData = localStorage.getItem('safee_user_data');
            const adminData = localStorage.getItem('safee_admin_user');
            const savedUser = userData || adminData;

            if (savedUser) {
                setUser(JSON.parse(savedUser));
            } else {
                setUser(null);
            }
        };

        checkUser();
        window.addEventListener('storage', checkUser);
        return () => window.removeEventListener('storage', checkUser);
    }, []);

    const handleLogout = () => {
        localStorage.removeItem('safee_user_token');
        localStorage.removeItem('safee_user_data');
        localStorage.removeItem('safee_admin_token');
        localStorage.removeItem('safee_admin_user');
        setUser(null);
        window.location.href = '/';
    };

    const languages = [
        { code: 'fr', label: 'FR' },
        { code: 'en', label: 'EN' },
        { code: 'pular', label: 'PULAR' }
    ];

    return (
        <nav role="navigation" aria-label={t('navbar.menu_main')} className="fixed w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 dark:bg-slate-900/80 dark:border-slate-800 transition-all duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16 items-center">
                    <div className="flex-shrink-0 flex items-center">
                        <Link href="/" className="flex items-center gap-2">
                            <span className="text-2xl font-bold bg-gradient-to-r from-teal-600 to-emerald-700 bg-clip-text text-transparent">
                                SAFEE
                            </span>
                        </Link>
                    </div>

                    <div className="hidden md:block">
                        <div className="ml-10 flex items-center space-x-6">
                            <Link href="/" className="text-gray-700 hover:text-teal-700 dark:text-gray-200 dark:hover:text-teal-400 px-3 py-2 rounded-md font-medium transition-colors">
                                {t('navbar.home')}
                            </Link>
                            <Link href="/about" className="text-gray-700 hover:text-teal-700 dark:text-gray-200 dark:hover:text-teal-400 px-3 py-2 rounded-md font-medium transition-colors">
                                {t('navbar.about')}
                            </Link>
                            <Link href="/blog" className="text-gray-700 hover:text-teal-700 dark:text-gray-200 dark:hover:text-teal-400 px-3 py-2 rounded-md font-medium transition-colors">
                                {t('navbar.blog')}
                            </Link>
                            <Link href="/map" className="text-gray-700 hover:text-teal-700 dark:text-gray-200 dark:hover:text-teal-400 px-3 py-2 rounded-md font-medium transition-colors">
                                {t('navbar.map')}
                            </Link>
                            <Link href="/#impact" className="text-gray-700 hover:text-teal-700 dark:text-gray-200 dark:hover:text-teal-400 px-3 py-2 rounded-md font-bold text-teal-700 dark:text-teal-400 transition-colors">
                                {t('navbar.impact')}
                            </Link>
                            <Link href="/report" className="text-gray-700 hover:text-teal-700 dark:text-gray-200 dark:hover:text-teal-400 px-3 py-2 rounded-md font-medium transition-colors">
                                {t('navbar.report')}
                            </Link>

                            {/* Language Switcher */}
                            <div className="relative">
                                <button
                                    onClick={() => setIsLangOpen(!isLangOpen)}
                                    aria-expanded={isLangOpen}
                                    aria-haspopup="true"
                                    aria-label={t('navbar.change_lang')}
                                    className="flex items-center gap-1 text-gray-700 dark:text-gray-200 hover:text-teal-700 px-3 py-2 rounded-md font-bold text-xs uppercase"
                                >
                                    <Languages size={16} aria-hidden="true" />
                                    {language}
                                    <ChevronDown size={14} aria-hidden="true" className={`transition-transform ${isLangOpen ? 'rotate-180' : ''}`} />
                                </button>
                                {isLangOpen && (
                                    <div className="absolute top-full right-0 mt-2 w-32 bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700 rounded-xl shadow-xl py-2 animate-in fade-in slide-in-from-top-2">
                                        {languages.map((lang) => (
                                            <button
                                                key={lang.code}
                                                onClick={() => {
                                                    setLanguage(lang.code as any);
                                                    setIsLangOpen(false);
                                                }}
                                                className={`w-full text-left px-4 py-2 text-xs font-bold uppercase hover:bg-teal-50 dark:hover:bg-teal-900/20 ${language === lang.code ? 'text-teal-600' : 'text-gray-600 dark:text-gray-300'
                                                    }`}
                                            >
                                                {lang.label}
                                            </button>
                                        ))}
                                    </div>
                                )}
                            </div>

                            {user ? (
                                <button
                                    onClick={handleLogout}
                                    className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 px-4 py-2 rounded-full font-bold shadow-sm hover:bg-slate-200 transition-all text-sm uppercase tracking-tighter"
                                >
                                    {t('navbar.logout')}
                                </button>
                            ) : (
                                <Link href="/login" className="bg-teal-50 text-teal-700 dark:bg-teal-900/30 dark:text-teal-300 px-4 py-2 rounded-full font-bold shadow-sm hover:bg-teal-100 transition-all text-sm border border-teal-100 dark:border-teal-800 uppercase tracking-tighter">
                                    {t('navbar.login')}
                                </Link>
                            )}

                            <Link href="/urgence" className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-full font-bold shadow-lg hover:shadow-red-500/30 transition-all transform hover:scale-105 text-sm">
                                URGENCE
                            </Link>
                        </div>
                    </div>

                    {/* Mobile menu button */}
                    <div className="-mr-2 flex md:hidden items-center gap-4">
                        <button
                            onClick={() => setIsLangOpen(!isLangOpen)}
                            className="text-gray-700 dark:text-gray-200 p-2"
                        >
                            <Languages size={20} />
                        </button>
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            aria-expanded={isOpen}
                            aria-label={t('navbar.mobile_menu')}
                            className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-teal-600 focus:outline-none"
                        >
                            <span className="sr-only">Menu</span>
                            {!isOpen ? (
                                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                                </svg>
                            ) : (
                                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            )}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Lang Menu */}
            {isLangOpen && (
                <div className="md:hidden bg-slate-50 dark:bg-slate-950 border-b border-gray-100 dark:border-slate-800 py-2">
                    <div className="flex justify-center gap-4">
                        {languages.map((lang) => (
                            <button
                                key={lang.code}
                                onClick={() => {
                                    setLanguage(lang.code as any);
                                    setIsLangOpen(false);
                                }}
                                className={`px-4 py-2 text-xs font-black rounded-lg border ${language === lang.code
                                    ? 'bg-teal-600 text-white border-teal-500'
                                    : 'bg-white dark:bg-slate-900 text-gray-500 border-gray-200 dark:border-slate-800'
                                    }`}
                            >
                                {lang.label}
                            </button>
                        ))}
                    </div>
                </div>
            )}

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden bg-white dark:bg-slate-900 border-b border-gray-100 dark:border-slate-800">
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                        <Link href="/" className="block text-gray-700 hover:text-teal-600 px-3 py-2 rounded-md text-base font-medium">{t('navbar.home')}</Link>
                        <Link href="/about" className="block text-gray-700 hover:text-teal-600 px-3 py-2 rounded-md text-base font-medium">{t('navbar.about')}</Link>
                        <Link href="/blog" className="block text-gray-700 hover:text-teal-600 px-3 py-2 rounded-md text-base font-medium">{t('navbar.blog')}</Link>
                        <Link href="/map" className="block text-gray-700 hover:text-teal-600 px-3 py-2 rounded-md text-base font-medium">{t('navbar.map')}</Link>
                        <Link href="/#impact" className="block text-teal-600 font-bold px-3 py-2 rounded-md text-base">{t('navbar.impact')}</Link>
                        <Link href="/report" className="block text-gray-700 hover:text-teal-600 px-3 py-2 rounded-md text-base font-medium">{t('navbar.report')}</Link>

                        {user ? (
                            <button
                                onClick={handleLogout}
                                className="block w-full text-left text-red-500 font-bold px-3 py-2 rounded-md text-base"
                            >
                                {t('navbar.logout')}
                            </button>
                        ) : (
                            <Link href="/login" className="block text-teal-600 font-bold px-3 py-2 rounded-md text-base">{t('navbar.login')}</Link>
                        )}

                        <Link href="/urgence" className="block text-red-500 font-bold px-3 py-2 rounded-md text-base uppercase tracking-widest">URGENCE</Link>
                    </div>
                </div>
            )}
        </nav>
    );
}

