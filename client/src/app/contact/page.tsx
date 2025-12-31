'use client';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { Mail, Phone, MapPin, Send, MessageCircle, Clock } from 'lucide-react';

export default function ContactPage() {
    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col">
            <Navbar />

            <main className="flex-1 pt-32 pb-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Header */}
                    <div className="text-center mb-16">
                        <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white sm:text-5xl">
                            Besoin d'aide ?
                        </h1>
                        <p className="mt-4 text-xl text-slate-600 dark:text-slate-400">
                            Notre équipe est à votre écoute pour toute question technique ou partenariat.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                        {/* Contact Info cards */}
                        <div className="space-y-6">
                            <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm flex items-start gap-4">
                                <div className="p-3 bg-teal-50 dark:bg-teal-900/20 text-teal-600 rounded-2xl">
                                    <Mail size={24} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-slate-900 dark:text-white">Email</h3>
                                    <p className="text-sm text-slate-500 dark:text-slate-400">contact@safee.gn</p>
                                    <p className="text-xs text-slate-400 mt-1">Réponse sous 24h</p>
                                </div>
                            </div>

                            <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm flex items-start gap-4">
                                <div className="p-3 bg-blue-50 dark:bg-blue-900/20 text-blue-600 rounded-2xl">
                                    <Phone size={24} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-slate-900 dark:text-white">Téléphone</h3>
                                    <p className="text-sm text-slate-500 dark:text-slate-400">+224 000 00 00 00</p>
                                    <p className="text-xs text-slate-400 mt-1">Lundi - Vendredi (8h-18h)</p>
                                </div>
                            </div>

                            <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm flex items-start gap-4">
                                <div className="p-3 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 rounded-2xl">
                                    <MapPin size={24} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-slate-900 dark:text-white">Siège Social</h3>
                                    <p className="text-sm text-slate-500 dark:text-slate-400">Labé, Centre-Ville</p>
                                    <p className="text-xs text-slate-400 mt-1">République de Guinée</p>
                                </div>
                            </div>
                        </div>

                        {/* Contact Form */}
                        <div className="lg:col-span-2">
                            <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] p-8 md:p-10 shadow-2xl shadow-slate-200/50 dark:shadow-none border border-slate-100 dark:border-slate-800">
                                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-8">Envoyez-nous un message</h2>
                                <form className="space-y-6">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Nom Complet</label>
                                            <input type="text" className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-2xl px-5 py-4 text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-teal-500 transition-all font-medium" placeholder="Ex: Safiatou Diallo" />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Email</label>
                                            <input type="email" className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-2xl px-5 py-4 text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-teal-500 transition-all font-medium" placeholder="email@exemple.com" />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Message</label>
                                        <textarea rows={5} className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-3xl px-5 py-4 text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-teal-500 transition-all font-medium resize-none" placeholder="Comment pouvons-nous vous aider ?"></textarea>
                                    </div>
                                    <button type="submit" className="w-full md:w-auto px-10 py-4 bg-teal-600 text-white font-bold rounded-2xl shadow-xl shadow-teal-500/20 hover:bg-teal-700 transition-all transform active:scale-95 flex items-center justify-center gap-2">
                                        Envoyer le message
                                        <Send size={20} />
                                    </button>
                                </form>
                            </div>
                        </div>
                    </div>

                    {/* FAQ / Support direct */}
                    <div className="mt-20 bg-gradient-to-br from-teal-600 to-emerald-700 rounded-[3rem] p-12 text-white overflow-hidden relative">
                        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
                            <div className="max-w-xl">
                                <h2 className="text-3xl font-black mb-4 tracking-tight leading-tight">Vous êtes une organisation ?</h2>
                                <p className="text-teal-50 text-lg opacity-90 leading-relaxed">
                                    Nous recherchons des partenaires à Labé pour élargir notre réseau d'assistance. Contactez-nous pour devenir un partenaire agréé SAFEE.
                                </p>
                            </div>
                            <div className="flex gap-4">
                                <a href="https://wa.me/224000000000" target="_blank" className="bg-white text-teal-700 px-8 py-4 rounded-2xl font-bold flex items-center gap-2 hover:bg-teal-50 transition-all active:scale-95 shadow-xl">
                                    <MessageCircle size={24} />
                                    WhatsApp
                                </a>
                            </div>
                        </div>
                        {/* Abstract shapes */}
                        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
                        <div className="absolute bottom-0 left-0 w-48 h-48 bg-emerald-400/20 rounded-full translate-y-1/2 -translate-x-1/2 blur-2xl"></div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}
