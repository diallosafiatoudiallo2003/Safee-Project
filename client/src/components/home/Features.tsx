'use client';
import { Lock, Heart, Zap } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';

export default function Features() {
    const { t } = useLanguage();

    const data = [
        { id: 1, title: t('features.f1_title'), description: t('features.f1_desc'), icon: 'lock' },
        { id: 2, title: t('features.f2_title'), description: t('features.f2_desc'), icon: 'heart' },
        { id: 3, title: t('features.f3_title'), description: t('features.f3_desc'), icon: 'zap' },
    ];

    const getIcon = (iconName: string) => {
        switch (iconName) {
            case 'lock': return <Lock className="w-8 h-8 text-teal-700" aria-hidden="true" />;
            case 'heart': return <Heart className="w-8 h-8 text-teal-700" aria-hidden="true" />;
            case 'zap': return <Zap className="w-8 h-8 text-teal-700" aria-hidden="true" />;
            default: return <Heart className="w-8 h-8 text-teal-700" aria-hidden="true" />;
        }
    };

    return (
        <section className="py-24 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">{t('features.title')}</h2>
                    <div className="w-20 h-1 bg-teal-500 mx-auto rounded-full"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    {data.map((feature) => (
                        <div key={feature.id} className="flex flex-col items-center text-center group">
                            <div className="w-20 h-20 bg-teal-50 dark:bg-teal-900/20 rounded-2xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110 duration-300">
                                {getIcon(feature.icon)}
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">{feature.title}</h3>
                            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                                {feature.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

