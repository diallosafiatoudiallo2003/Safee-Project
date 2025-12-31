'use client';

import React from 'react';
import { useLanguage } from '@/i18n/LanguageContext';
import {
    Heart,
    ArrowLeft,
    Phone,
    Stethoscope,
    MessageSquare,
    Scale,
    CheckCircle2,
    ChevronRight
} from 'lucide-react';
import Link from 'next/link';

const SupportPath: React.FC = () => {
    const { t } = useLanguage();

    const steps = [
        {
            icon: <Phone className="text-red-600" size={24} />,
            title: t('support_path.step1_title'),
            desc: t('support_path.step1_desc'),
            color: "border-red-500",
            bg: "bg-red-50 dark:bg-red-900/10"
        },
        {
            icon: <Stethoscope className="text-emerald-600" size={24} />,
            title: t('support_path.step2_title'),
            desc: t('support_path.step2_desc'),
            color: "border-emerald-500",
            bg: "bg-emerald-50 dark:bg-emerald-900/10"
        },
        {
            icon: <MessageSquare className="text-blue-600" size={24} />,
            title: t('support_path.step3_title'),
            desc: t('support_path.step3_desc'),
            color: "border-blue-500",
            bg: "bg-blue-50 dark:bg-blue-900/10"
        },
        {
            icon: <Scale className="text-purple-600" size={24} />,
            title: t('support_path.step4_title'),
            desc: t('support_path.step4_desc'),
            color: "border-purple-500",
            bg: "bg-purple-50 dark:bg-purple-900/10"
        }
    ];

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950 pt-24 pb-12">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-16">
                    <Link
                        href="/"
                        className="inline-flex items-center gap-2 text-teal-600 font-bold hover:gap-3 transition-all mb-8"
                    >
                        <ArrowLeft size={20} />
                        {t('support_path.back_to_home')}
                    </Link>
                    <div className="flex justify-center mb-6">
                        <div className="p-4 bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-100 dark:border-slate-800 animate-bounce">
                            <Heart className="text-red-500" size={40} fill="currentColor" />
                        </div>
                    </div>
                    <h1 className="text-3xl md:text-5xl font-black text-slate-800 dark:text-white mb-6">
                        {t('support_path.title')}
                    </h1>
                    <p className="text-lg text-slate-600 dark:text-slate-400 font-medium max-w-2xl mx-auto">
                        {t('support_path.subtitle')}
                    </p>
                </div>

                {/* Step-by-Step Path */}
                <div className="relative">
                    {/* Vertical Line (Desktop) */}
                    <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-slate-200 dark:bg-slate-800 hidden md:block"></div>

                    <div className="space-y-12">
                        {steps.map((step, index) => (
                            <div key={index} className="relative flex flex-col md:flex-row gap-8 items-start md:items-center group">
                                {/* Icon / Circle */}
                                <div className={`z-10 w-16 h-16 rounded-2xl flex items-center justify-center shrink-0 shadow-lg border-2 ${step.color} ${step.bg} transition-transform group-hover:scale-110 duration-300`}>
                                    {step.icon}
                                </div>

                                {/* Content Card */}
                                <div className="flex-1 bg-white dark:bg-slate-900 p-8 rounded-3xl shadow-xl shadow-slate-200/50 dark:shadow-none border border-slate-100 dark:border-slate-800 transition-all hover:border-teal-500/30">
                                    <div className="flex justify-between items-start mb-4">
                                        <h3 className="text-xl font-black text-slate-800 dark:text-white">
                                            {step.title}
                                        </h3>
                                        <CheckCircle2 className="text-slate-200 dark:text-slate-700" size={20} />
                                    </div>
                                    <p className="text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
                                        {step.desc}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Footer CTA */}
                <div className="mt-20 p-8 bg-gradient-to-br from-teal-600 to-emerald-700 rounded-3xl text-white shadow-2xl shadow-teal-500/20 text-center">
                    <h2 className="text-2xl font-bold mb-4">Besoin d'en parler ?</h2>
                    <p className="mb-8 opacity-90 font-medium">Nos conseillères sont disponibles 24/7 pour vous accompagner en toute discrétion.</p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link
                            href="/contact"
                            className="px-8 py-4 bg-white text-teal-700 rounded-2xl font-black hover:bg-slate-50 transition-all flex items-center justify-center gap-2"
                        >
                            <MessageSquare size={20} />
                            {t('support_path.contact_expert')}
                        </Link>
                        <Link
                            href="/map"
                            className="px-8 py-4 bg-teal-800/30 backdrop-blur-md border border-white/20 text-white rounded-2xl font-black hover:bg-teal-800/40 transition-all"
                        >
                            Voir l'annuaire
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SupportPath;
