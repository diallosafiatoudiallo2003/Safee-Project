'use client';

import React, { useEffect } from 'react';
import { LogOut, X, Shield } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import Link from 'next/link';

/**
 * QuickExit Component
 * Provides a persistent floating button and keyboard shortcut (Esc) 
 * to instantly leave the site and redirect to a neutral page.
 */
const QuickExit: React.FC = () => {
    const { t } = useLanguage();
    const handleQuickExit = () => {
        // Use replace to prevent back button from returning to the site
        window.location.replace('https://www.google.com');
    };

    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                handleQuickExit();
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, []);

    return (
        <div className="fixed bottom-6 left-6 z-[9999] flex flex-col items-start gap-3">
            <Link
                href="/security-guide"
                className="ml-2 px-3 py-1 bg-teal-600/20 backdrop-blur-md border border-teal-500/30 text-teal-100 rounded-full text-[10px] font-bold hover:bg-teal-600/40 transition-all flex items-center gap-2 shadow-xl"
            >
                <Shield size={12} />
                {t('security_guide.title')}
            </Link>
            <button
                onClick={handleQuickExit}
                aria-label="Sortie rapide de sécurité"
                title="Appuyez sur Échap pour quitter instantanément"
                className="flex items-center gap-2 px-4 py-3 bg-red-900/40 backdrop-blur-xl border border-red-500/30 text-red-100 rounded-full shadow-2xl hover:bg-red-800/60 hover:border-red-500/50 transition-all duration-300 group shadow-red-900/20"
            >
                <div className="p-1.5 bg-red-500 rounded-full animate-pulse group-hover:animate-none">
                    <X size={16} strokeWidth={3} />
                </div>
                <span className="font-black text-xs uppercase tracking-widest pr-1">{t('common.quit')}</span>
                <span className="hidden md:inline-block px-1.5 py-0.5 rounded-md bg-white/10 text-[10px] font-mono border border-white/10">ESC</span>
            </button>
        </div>
    );
};

export default QuickExit;
