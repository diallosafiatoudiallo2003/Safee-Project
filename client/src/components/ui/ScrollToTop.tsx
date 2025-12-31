'use client';

import { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';

export default function ScrollToTop() {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const toggleVisibility = () => {
            if (window.scrollY > 500) {
                setIsVisible(true);
            } else {
                setIsVisible(false);
            }
        };

        window.addEventListener('scroll', toggleVisibility);
        return () => window.removeEventListener('scroll', toggleVisibility);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth',
        });
    };

    return (
        <button
            onClick={scrollToTop}
            className={`fixed bottom-28 right-8 z-[60] p-4 bg-teal-600 text-white rounded-full shadow-2xl hover:bg-teal-700 transition-all transform hover:-translate-y-2 focus:outline-none focus:ring-4 focus:ring-teal-500/50 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-40 opacity-0'
                }`}
            aria-label="Retour en haut de la page"
        >
            <ArrowUp size={24} strokeWidth={3} />
        </button>
    );
}
