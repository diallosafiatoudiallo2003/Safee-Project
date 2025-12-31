'use client';

import React from 'react';
import { useLanguage } from '@/i18n/LanguageContext';
import { Shield, EyeOff, Trash2, Key, AlertTriangle, ArrowLeft, Chrome, Smartphone, Globe } from 'lucide-react';
import Link from 'next/link';

const SecurityGuide: React.FC = () => {
    const { t } = useLanguage();

    const sections = [
        {
            icon: <EyeOff className="text-teal-600" size={32} />,
            title: t('security_guide.incognito_title'),
            desc: t('security_guide.incognito_desc'),
            bg: "bg-teal-50 dark:bg-teal-900/20"
        },
        {
            icon: <Trash2 className="text-blue-600" size={32} />,
            title: t('security_guide.history_title'),
            desc: t('security_guide.history_desc'),
            bg: "bg-blue-50 dark:bg-blue-900/20"
        },
        {
            icon: <Key className="text-purple-600" size={32} />,
            title: t('security_guide.password_title'),
            desc: t('security_guide.password_desc'),
            bg: "bg-purple-50 dark:bg-purple-900/20"
        }
    ];

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950 pt-24 pb-12">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="mb-12">
                    <Link
                        href="/"
                        className="inline-flex items-center gap-2 text-teal-600 font-bold hover:gap-3 transition-all mb-6"
                    >
                        <ArrowLeft size={20} />
                        {t('security_guide.back_to_home')}
                    </Link>
                    <div className="flex items-center gap-4 mb-4">
                        <div className="p-3 bg-teal-600 rounded-2xl text-white shadow-lg shadow-teal-500/30">
                            <Shield size={32} />
                        </div>
                        <h1 className="text-3xl md:text-4xl font-black text-slate-800 dark:text-white">
                            {t('security_guide.title')}
                        </h1>
                    </div>
                    <p className="text-lg text-slate-600 dark:text-slate-400 font-medium">
                        {t('security_guide.subtitle')}
                    </p>
                </div>

                {/* Main Content */}
                <div className="grid gap-8 mb-12">
                    {sections.map((section, index) => (
                        <div
                            key={index}
                            className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-xl shadow-slate-200/50 dark:shadow-none flex flex-col md:flex-row gap-6 items-start"
                        >
                            <div className={`p-4 rounded-2xl ${section.bg} shrink-0`}>
                                {section.icon}
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-3">
                                    {section.title}
                                </h3>
                                <p className="text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
                                    {section.desc}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Warning Section */}
                <div className="bg-red-50 dark:bg-red-900/10 border border-red-100 dark:border-red-900/30 p-8 rounded-3xl">
                    <div className="flex items-center gap-3 text-red-600 dark:text-red-400 mb-4">
                        <AlertTriangle size={24} />
                        <h2 className="text-xl font-bold uppercase tracking-wider">
                            {t('security_guide.warning_title')}
                        </h2>
                    </div>
                    <p className="text-red-700 dark:text-red-300 font-medium leading-relaxed">
                        {t('security_guide.warning_desc')}
                    </p>
                </div>

                {/* Quick Tips */}
                <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="flex items-center gap-3 p-4 bg-slate-100 dark:bg-slate-800/50 rounded-2xl text-slate-600 dark:text-slate-400 font-bold text-sm">
                        <Chrome size={18} />
                        Ctrl + Shift + N
                    </div>
                    <div className="flex items-center gap-3 p-4 bg-slate-100 dark:bg-slate-800/50 rounded-2xl text-slate-600 dark:text-slate-400 font-bold text-sm">
                        <Smartphone size={18} />
                        Clear Safari Mobile
                    </div>
                    <div className="flex items-center gap-3 p-4 bg-slate-100 dark:bg-slate-800/50 rounded-2xl text-slate-600 dark:text-slate-400 font-bold text-sm">
                        <Globe size={18} />
                        DuckDuckGo Search
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SecurityGuide;
