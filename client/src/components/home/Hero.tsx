'use client';
import { Shield, ShieldCheck, Heart, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import { useLanguage } from '@/i18n/LanguageContext';

export default function Hero() {
    const [currentSlide, setCurrentSlide] = useState(0);
    const { t } = useLanguage();

    const slides = [
        {
            image: '/images/bg/hero_1.png',
            title: t('hero.slide1_title'),
            subtitle: t('hero.slide1_subtitle')
        },
        {
            image: '/images/bg/hero_2.png',
            title: t('hero.slide2_title'),
            subtitle: t('hero.slide2_subtitle')
        },
        {
            image: '/images/bg/hero_3.png',
            title: t('hero.slide3_title'),
            subtitle: t('hero.slide3_subtitle')
        },
        {
            image: '/images/bg/hero_4.png',
            title: t('hero.slide4_title'),
            subtitle: t('hero.slide4_subtitle')
        }
    ];

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % slides.length);
        }, 5000); // Change chaque 5 secondes
        return () => clearInterval(timer);
    }, [slides.length]);

    return (
        <section role="region" aria-label="Carrousel d'accueil" className="relative min-h-screen flex items-center pt-16 overflow-hidden bg-slate-950">
            {/* Background Image Carousel with Overlay */}
            <div className="absolute inset-0 z-0" aria-live="polite">
                {slides.map((slide, index) => (
                    <div
                        key={index}
                        className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === currentSlide ? 'opacity-100' : 'opacity-0'
                            }`}
                        aria-hidden={index !== currentSlide}
                    >
                        <Image
                            src={slide.image}
                            alt=""
                            fill
                            className="object-cover object-center"
                            priority={index === 0}
                            quality={100}
                            aria-hidden="true"
                        />
                    </div>
                ))}
                {/* Overlay for readability - Balanced for clarity (V2) */}
                <div className="absolute inset-0 bg-gradient-to-b from-slate-950/60 via-slate-950/40 to-slate-950/80 backdrop-blur-[0.5px]" aria-hidden="true"></div>
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32 w-full">
                <div className="text-center max-w-3xl mx-auto">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-teal-500/20 border border-teal-500/30 text-teal-400 text-sm font-black mb-6 animate-in fade-in slide-in-from-bottom-4 duration-700 uppercase tracking-widest backdrop-blur-md">
                        <ShieldCheck size={18} />
                        {t('common.platform_name')}
                    </div>

                    <div className="mb-8 animate-in fade-in slide-in-from-bottom-5 duration-1000 delay-200">
                        <p className="text-lg md:text-xl text-teal-50 font-bold italic bg-teal-600/10 inline-block px-6 py-2 rounded-2xl border border-teal-500/20 backdrop-blur-sm">
                            {t('common.reassuring_message')}
                        </p>
                    </div>

                    <h1 className="text-5xl md:text-7xl font-black text-white mb-8 leading-[1.1] tracking-tighter animate-in fade-in slide-in-from-bottom-6 duration-1000 h-[3.3em] md:h-[2.2em] flex items-center justify-center">
                        {slides[currentSlide].title}
                    </h1>

                    <p className="text-xl md:text-2xl text-slate-200 mb-12 leading-relaxed animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-200 font-medium h-[4em] md:h-[3em]">
                        {slides[currentSlide].subtitle}
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-6 animate-in fade-in slide-in-from-bottom-10 duration-1000 delay-300">
                        <Link
                            href="/report"
                            className="w-full sm:w-auto px-10 py-5 bg-teal-600 hover:bg-teal-500 text-white rounded-2xl font-black transition-all flex items-center justify-center gap-3 shadow-xl hover:shadow-teal-500/40 hover:-translate-y-1 uppercase tracking-widest text-sm"
                        >
                            <Shield size={22} strokeWidth={2.5} />
                            {t('hero.report_btn')}
                        </Link>

                        <Link
                            href="/blog"
                            className="w-full sm:w-auto px-10 py-5 bg-white/10 hover:bg-white/20 text-white rounded-2xl font-black transition-all flex items-center justify-center gap-3 backdrop-blur-xl border border-white/20 hover:border-white/40 shadow-xl hover:-translate-y-1 uppercase tracking-widest text-sm"
                        >
                            {t('hero.blog_btn')}
                            <ArrowRight size={22} strokeWidth={2.5} />
                        </Link>
                    </div>

                    {/* Progress Indicator Dots */}
                    <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex gap-3 z-20">
                        {slides.map((_, index) => (
                            <button
                                key={index}
                                onClick={() => setCurrentSlide(index)}
                                className={`h-2 rounded-full transition-all duration-500 ${index === currentSlide
                                    ? 'w-10 bg-teal-500 shadow-lg shadow-teal-500/50'
                                    : 'w-2 bg-white/30 hover:bg-white/50'
                                    }`}
                                aria-label={`${t('hero.go_to_slide')} ${index + 1}`}
                                aria-current={index === currentSlide ? 'true' : 'false'}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

