'use client';
import { useState } from 'react';
import axios from 'axios';
import Image from 'next/image';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { Shield, AlertTriangle, MessageSquare, Lock, CheckCircle, ArrowRight, ArrowLeft } from 'lucide-react';

export default function ReportPage() {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        type: '',
        description: '',
        isAnonymous: true,
        contactInfo: { name: '', phone: '' },
        location: ''
    });
    const [loading, setLoading] = useState(false);
    const [successData, setSuccessData] = useState<{ trackingCode: string } | null>(null);
    const [error, setError] = useState('');

    const violenceTypes = [
        'Violences Physiques', 'Violences Sexuelles', 'Violences Psychologiques',
        'Mariage Forcé', 'Harcèlement', 'Autre'
    ];

    const handleNext = () => {
        if (step === 1 && !formData.type) return;
        if (step === 2 && !formData.description) return;
        setStep(s => s + 1);
    };

    const handleBack = () => setStep(s => s - 1);

    const handleSubmit = async () => {
        setLoading(true);
        setError('');
        try {
            const res = await axios.post('http://localhost:5000/api/reports', formData);
            setSuccessData(res.data);
            setStep(4); // Success Step
        } catch (err: any) {
            console.error(err);
            setError("Une erreur est survenue lors de l'envoi. Veuillez réessayer.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="min-h-screen relative font-sans overflow-hidden">
            <Navbar />

            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="/images/bg/report.png"
                    alt="Background"
                    fill
                    className="object-cover object-center"
                    priority
                    quality={100}
                />
                <div className="absolute inset-0 bg-slate-950/20 backdrop-blur-[0.5px]"></div>
            </div>

            <div className="relative z-10 pt-28 pb-16 px-4 max-w-3xl mx-auto">

                {/* Progress Bar */}
                <div className="mb-12">
                    <div className="flex justify-between mb-4">
                        {['Type', 'Détails', 'Identité', 'Envoi'].map((label, idx) => (
                            <span key={idx} className={`text-sm font-black tracking-wider uppercase ${step > idx ? 'text-teal-400' : step === idx + 1 ? 'text-white' : 'text-slate-400 opacity-60'}`}>
                                {label}
                            </span>
                        ))}
                    </div>
                    <div className="h-2 bg-white/10 rounded-full overflow-hidden backdrop-blur-md">
                        <div
                            className="h-full bg-gradient-to-r from-teal-400 to-emerald-500 transition-all duration-300 ease-out shadow-[0_0_10px_rgba(45,212,191,0.5)]"
                            style={{ width: `${(step / 4) * 100}%` }}
                        ></div>
                    </div>
                </div>

                <div className="bg-white/80 dark:bg-slate-950/80 backdrop-blur-xl rounded-[2.5rem] shadow-2xl border border-white/20 dark:border-slate-800/50 p-8 md:p-12 relative overflow-hidden">
                    {/* Decorative element */}
                    <div className="absolute -top-24 -right-24 w-48 h-48 bg-teal-500/10 rounded-full blur-3xl"></div>

                    {/* Step 1: Type de Violence */}
                    {step === 1 && (
                        <div className="animate-in fade-in slide-in-from-right-4 duration-300">
                            <h2 className="text-2xl font-bold mb-6 text-slate-900 dark:text-white flex items-center gap-2">
                                <AlertTriangle className="text-teal-500" /> Quel est le type de violence ?
                            </h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {violenceTypes.map(type => (
                                    <button
                                        key={type}
                                        onClick={() => setFormData({ ...formData, type })}
                                        className={`p-4 rounded-xl border-2 text-left transition-all ${formData.type === type
                                            ? 'border-teal-500 bg-teal-50 dark:bg-teal-900/20 text-teal-800 dark:text-teal-200 shadow-md'
                                            : 'border-slate-200 dark:border-slate-700 hover:border-teal-300 dark:hover:border-teal-700'
                                            }`}
                                    >
                                        {type}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Step 2: Description */}
                    {step === 2 && (
                        <div className="animate-in fade-in slide-in-from-right-4 duration-300">
                            <h2 className="text-2xl font-bold mb-6 text-slate-900 dark:text-white flex items-center gap-2">
                                <MessageSquare className="text-teal-500" /> Détaillez la situation
                            </h2>
                            <textarea
                                value={formData.description}
                                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                placeholder="Décrivez ce qu&apos;il s&apos;est passé (lieu, contexte, faits)..."
                                className="w-full h-48 p-4 rounded-xl border border-slate-300 dark:border-slate-700 focus:ring-2 focus:ring-teal-500 focus:border-transparent dark:bg-slate-800 dark:text-white resize-none"
                            ></textarea>
                            <div className="mt-4">
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Lieu (Optionnel)</label>
                                <input
                                    type="text"
                                    placeholder="Ville, Quartier..."
                                    value={formData.location}
                                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                                    className="w-full p-3 rounded-xl border border-slate-300 dark:border-slate-700 focus:ring-2 focus:ring-teal-500 dark:bg-slate-800 dark:text-white"
                                />
                            </div>
                        </div>
                    )}

                    {/* Step 3: Identité (Anonymat) */}
                    {step === 3 && (
                        <div className="animate-in fade-in slide-in-from-right-4 duration-300">
                            <h2 className="text-2xl font-bold mb-6 text-slate-900 dark:text-white flex items-center gap-2">
                                <Shield className="text-teal-500" /> Vos informations
                            </h2>

                            <div className="flex gap-4 mb-8">
                                <button
                                    onClick={() => setFormData({ ...formData, isAnonymous: true })}
                                    className={`flex-1 p-6 rounded-xl border-2 flex flex-col items-center justify-center gap-3 transition-all ${formData.isAnonymous
                                        ? 'border-teal-500 bg-teal-50 dark:bg-teal-900/20 text-teal-800 dark:text-teal-200'
                                        : 'border-slate-200 dark:border-slate-700 opacity-60'
                                        }`}
                                >
                                    <Lock size={32} />
                                    <span className="font-bold">Rester Anonyme</span>
                                </button>
                                <button
                                    onClick={() => setFormData({ ...formData, isAnonymous: false })}
                                    className={`flex-1 p-6 rounded-xl border-2 flex flex-col items-center justify-center gap-3 transition-all ${!formData.isAnonymous
                                        ? 'border-teal-500 bg-teal-50 dark:bg-teal-900/20 text-teal-800 dark:text-teal-200'
                                        : 'border-slate-200 dark:border-slate-700 opacity-60'
                                        }`}
                                >
                                    <CheckCircle size={32} />
                                    <span className="font-bold">S&apos;identifier</span>
                                </button>
                            </div>

                            {!formData.isAnonymous && (
                                <div className="space-y-4 animate-in fade-in slide-in-from-top-2">
                                    <input
                                        type="text"
                                        placeholder="Votre Nom"
                                        value={formData.contactInfo.name}
                                        onChange={(e) => setFormData({ ...formData, contactInfo: { ...formData.contactInfo, name: e.target.value } })}
                                        className="w-full p-3 rounded-xl border border-slate-300 dark:border-slate-700 focus:ring-2 focus:ring-teal-500 dark:bg-slate-800 dark:text-white"
                                    />
                                    <input
                                        type="tel"
                                        placeholder="Votre Numéro de téléphone"
                                        value={formData.contactInfo.phone}
                                        onChange={(e) => setFormData({ ...formData, contactInfo: { ...formData.contactInfo, phone: e.target.value } })}
                                        className="w-full p-3 rounded-xl border border-slate-300 dark:border-slate-700 focus:ring-2 focus:ring-teal-500 dark:bg-slate-800 dark:text-white"
                                    />
                                </div>
                            )}
                        </div>
                    )}

                    {/* Step 4: Success */}
                    {step === 4 && successData && (
                        <div className="text-center animate-in zoom-in duration-500">
                            <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                                <CheckCircle size={48} />
                            </div>
                            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">Signalement Reçu</h2>
                            <p className="text-slate-600 dark:text-slate-300 mb-8">
                                Merci de votre courage. Votre signalement a été enregistré de manière sécurisée.
                            </p>
                            <div className="bg-slate-100 dark:bg-slate-800 p-6 rounded-xl mb-8">
                                <p className="text-sm text-slate-500 uppercase font-bold tracking-wider mb-2">Votre Code de Suivi</p>
                                <p className="text-4xl font-mono font-bold text-teal-600 tracking-widest selection:bg-teal-200">
                                    {successData.trackingCode}
                                </p>
                                <p className="text-xs text-slate-400 mt-2">Conservez ce code précieusement pour suivre l&apos;avancement.</p>
                            </div>
                            <button
                                onClick={() => window.location.href = '/'}
                                className="px-8 py-3 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 transition-colors"
                            >
                                Retour à l&apos;accueil
                            </button>
                        </div>
                    )}

                    {/* Navigation Buttons (Steps 1-3) */}
                    {step < 4 && (
                        <div className="flex justify-between mt-12 pt-6 border-t border-slate-100 dark:border-slate-800">
                            {step > 1 ? (
                                <button
                                    onClick={handleBack}
                                    className="flex items-center gap-2 text-slate-500 hover:text-slate-800 dark:hover:text-white font-medium px-4 py-2"
                                >
                                    <ArrowLeft size={18} /> Précédent
                                </button>
                            ) : <div></div>}

                            {step < 3 ? (
                                <button
                                    onClick={handleNext}
                                    disabled={(step === 1 && !formData.type) || (step === 2 && !formData.description)}
                                    className="flex items-center gap-2 bg-teal-600 hover:bg-teal-700 text-white px-8 py-3 rounded-xl font-bold transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-teal-500/25"
                                >
                                    Suivant <ArrowRight size={18} />
                                </button>
                            ) : (
                                <button
                                    onClick={handleSubmit}
                                    disabled={loading}
                                    className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-xl font-bold transition-all disabled:opacity-50 shadow-lg hover:shadow-red-500/25"
                                >
                                    {loading ? 'Envoi en cours...' : 'Envoyer le Signalement'}
                                </button>
                            )}
                        </div>
                    )}

                    {error && (
                        <div className="mt-6 p-4 bg-red-50 text-red-600 rounded-lg text-center">
                            {error}
                        </div>
                    )}

                </div>
            </div>

            <Footer />
        </main>
    );
}
