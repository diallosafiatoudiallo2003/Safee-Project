'use client';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { Phone, Shield, UserX, LogOut } from 'lucide-react';

export default function UrgencePage() {
    const handleQuickExit = () => {
        // Quick exit strategy: Open Google in current tab, open innocuous page in new tab if possible
        window.location.href = "https://www.google.com";
    };

    return (
        <main className="min-h-screen bg-red-50 dark:bg-red-950 font-sans">
            <Navbar />

            <div className="pt-24 pb-16 px-4 max-w-4xl mx-auto text-center">

                <div className="mb-12 animate-pulse">
                    <h1 className="text-5xl font-extrabold text-red-600 dark:text-red-400 mb-4 uppercase tracking-widest">
                        URGENCE
                    </h1>
                    <p className="text-xl text-red-800 dark:text-red-200 font-bold">
                        Besoin d&apos;aide immédiate ?
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
                    <a href="tel:117" className="group bg-red-600 hover:bg-red-700 text-white p-10 rounded-3xl shadow-2xl transform hover:scale-105 transition-all flex flex-col items-center justify-center gap-4 border-4 border-red-500 hover:border-white">
                        <Shield size={64} className="animate-bounce" />
                        <span className="text-3xl font-black">POLICE</span>
                        <span className="text-5xl font-mono">117</span>
                        <span className="text-sm font-medium opacity-80">Appel Gratuit & Anonyme</span>
                    </a>

                    <a href="tel:115" className="group bg-white dark:bg-slate-800 text-red-600 dark:text-red-400 p-10 rounded-3xl shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all flex flex-col items-center justify-center gap-4 border-4 border-red-100 dark:border-red-900">
                        <Phone size={64} />
                        <span className="text-3xl font-black">SAMU / MÉDICAL</span>
                        <span className="text-5xl font-mono">115</span>
                        <span className="text-sm font-medium opacity-80">Urgence Santé</span>
                    </a>
                </div>

                <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-lg border-l-8 border-orange-500 text-left mb-12">
                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                        <UserX className="text-orange-500" /> Conseils de Sécurité Immédiate
                    </h3>
                    <ul className="space-y-3 text-lg text-slate-700 dark:text-slate-300">
                        <li className="flex items-start gap-2">👉 Mettez-vous à l&apos;abri dans un lieu public ou chez une personne de confiance.</li>
                        <li className="flex items-start gap-2">👉 Effacez votre historique de navigation si vous utilisez un appareil partagé.</li>
                        <li className="flex items-start gap-2">👉 Ne restez pas seule si vous vous sentez menacée.</li>
                    </ul>
                </div>

                <button
                    onClick={handleQuickExit}
                    className="fixed bottom-8 right-8 z-50 bg-slate-800 text-white px-6 py-4 rounded-full shadow-2xl flex items-center gap-3 font-bold hover:bg-black transition-colors border-2 border-slate-600"
                >
                    <LogOut size={24} />
                    QUITTER RAPIDEMENT
                </button>

            </div>

            <Footer />
        </main>
    );
}
