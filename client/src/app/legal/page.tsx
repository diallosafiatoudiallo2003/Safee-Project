'use client';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { Shield, Lock, EyeOff, FileText, Scale, UserCheck } from 'lucide-react';

export default function LegalPage() {
    return (
        <div className="min-h-screen bg-white dark:bg-slate-950 flex flex-col">
            <Navbar />

            <main className="flex-1 pt-32 pb-20">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Header Section */}
                    <div className="text-center mb-16">
                        <div className="inline-flex items-center justify-center p-3 bg-teal-50 dark:bg-teal-900/20 rounded-2xl text-teal-600 mb-4">
                            <Shield size={32} />
                        </div>
                        <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight sm:text-5xl">
                            Mentions Légales & Confidentialité
                        </h1>
                        <p className="mt-4 text-xl text-slate-600 dark:text-slate-400">
                            Votre sécurité et la protection de votre vie privée sont au cœur de SAFEE.
                        </p>
                    </div>

                    <div className="space-y-12">
                        {/* 1. Engagement Anonymat */}
                        <section className="bg-slate-50 dark:bg-slate-900 p-8 rounded-3xl border border-slate-100 dark:border-slate-800">
                            <div className="flex items-center gap-3 mb-6">
                                <EyeOff className="text-teal-600" size={24} />
                                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Engagement d'Anonymat</h2>
                            </div>
                            <div className="prose prose-slate dark:prose-invert max-w-none text-slate-600 dark:text-slate-400 leading-relaxed">
                                <p>
                                    La plateforme SAFEE permet aux victimes et témoins de Violences Basées sur le Genre (VBG) de signaler des incidents de manière totalement anonyme.
                                    Aucune adresse IP n'est enregistrée lors du signalement, et aucune donnée de géolocalisation n'est collectée sans votre consentement explicite.
                                </p>
                            </div>
                        </section>

                        {/* 2. Protection des Données */}
                        <section className="p-2">
                            <div className="flex items-center gap-3 mb-6">
                                <Lock className="text-teal-600" size={24} />
                                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Collecte et Traitement des Données</h2>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-4">
                                    <h3 className="font-bold text-slate-800 dark:text-slate-200">Ce que nous collectons :</h3>
                                    <ul className="list-disc pl-5 space-y-2 text-slate-600 dark:text-slate-400">
                                        <li>Détails du type de violence (statistiques).</li>
                                        <li>Description anonymisée des faits.</li>
                                        <li>Informations de contact (optionnel).</li>
                                        <li>Localisation approximative pour orientation.</li>
                                    </ul>
                                </div>
                                <div className="space-y-4">
                                    <h3 className="font-bold text-slate-800 dark:text-slate-200">Comment nous les protégeons :</h3>
                                    <ul className="list-disc pl-5 space-y-2 text-slate-600 dark:text-slate-400">
                                        <li>Hachage de sécurité des accès admin.</li>
                                        <li>Cryptage des données en base de données.</li>
                                        <li>Accès limité aux ONG et personnels habilités.</li>
                                        <li>Suppression périodique des données sensibles.</li>
                                    </ul>
                                </div>
                            </div>
                        </section>

                        {/* 3. Cadre Légal */}
                        <section className="bg-teal-600 rounded-3xl p-8 text-white shadow-xl shadow-teal-500/20">
                            <div className="flex items-center gap-3 mb-6">
                                <Scale size={24} />
                                <h2 className="text-2xl font-bold">Cadre Légal (Guinée)</h2>
                            </div>
                            <p className="mb-6 opacity-90 leading-relaxed">
                                SAFEE s'inscrit dans le cadre de la Loi L/2016/037/AN relative à la cyber-sécurité et à la protection des données à caractère personnel en République de Guinée.
                                Nous collaborons avec les autorités locales pour assurer que le traitement des données des victimes est conforme aux protocoles de sécurité nationaux.
                            </p>
                            <div className="flex flex-wrap gap-4">
                                <div className="bg-white/10 px-4 py-2 rounded-xl border border-white/20 text-sm flex items-center gap-2">
                                    <FileText size={16} /> Loi 2016 Protection Données
                                </div>
                                <div className="bg-white/10 px-4 py-2 rounded-xl border border-white/20 text-sm flex items-center gap-2">
                                    <UserCheck size={16} /> Droits de Rectification
                                </div>
                            </div>
                        </section>

                        {/* 4. Éditeur du Site */}
                        <section className="text-center pt-8">
                            <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Éditeur du Site</h2>
                            <p className="text-slate-600 dark:text-slate-400 text-sm">
                                SAFEE est un projet dirigé par Safiatou Diallo.<br />
                                Labé, République de Guinée.<br />
                                Contact : contact@safee.gn
                            </p>
                        </section>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}
