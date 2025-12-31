'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import axios from 'axios';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { Shield, Lock, Mail, User, ArrowRight, Loader2, AlertCircle } from 'lucide-react';

export default function UserAuthPage() {
    const router = useRouter();
    const [isLogin, setIsLogin] = useState(true);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: ''
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        const endpoint = isLogin ? '/api/auth/login' : '/api/auth/register';

        try {
            const response = await axios.post(`http://localhost:5000${endpoint}`, formData);

            if (response.data.token) {
                localStorage.setItem('safee_user_token', response.data.token);
                localStorage.setItem('safee_user_data', JSON.stringify(response.data.data.user));

                // Rediriger vers l'accueil ou la page précédente (par défaut l'accueil)
                router.push('/');
                // Déclencher un refresh pour la Navbar
                window.dispatchEvent(new Event('storage'));
            }
        } catch (err: any) {
            setError(err.response?.data?.message || 'Une erreur est survenue lors de l\'authentification.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col">
            <Navbar />

            <main className="flex-1 pt-32 pb-20 flex items-center justify-center px-4">
                <div className="max-w-md w-full">
                    {/* Header Card */}
                    <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] p-8 md:p-10 shadow-2xl shadow-slate-200/50 dark:shadow-none border border-slate-100 dark:border-slate-800 relative overflow-hidden">
                        {/* Decorative background */}
                        <div className="absolute top-0 right-0 w-32 h-32 bg-teal-500/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl"></div>

                        <div className="text-center mb-8 relative z-10">
                            <div className="inline-flex items-center justify-center p-3 bg-teal-50 dark:bg-teal-900/20 rounded-2xl text-teal-600 mb-4">
                                <Shield size={32} />
                            </div>
                            <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">
                                {isLogin ? 'Bon retour parmi nous' : 'Rejoindre SAFEE'}
                            </h1>
                            <p className="mt-2 text-slate-500 dark:text-slate-400 text-sm">
                                {isLogin
                                    ? 'Connectez-vous pour accéder à vos services sécurisés.'
                                    : 'Créez un compte pour un accès complet et sécurisé.'}
                            </p>
                        </div>

                        {error && (
                            <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/10 border border-red-100 dark:border-red-900/20 rounded-2xl flex items-center gap-3 text-red-600 dark:text-red-400 text-sm animate-shake">
                                <AlertCircle size={18} />
                                {error}
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-4">
                            {!isLogin && (
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-slate-400 uppercase tracking-wider ml-1">Nom Complet</label>
                                    <div className="relative">
                                        <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                                        <input
                                            type="text"
                                            required
                                            value={formData.name}
                                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                            className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-2xl pl-12 pr-4 py-4 text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-teal-500 transition-all font-medium"
                                            placeholder="Ex: Safiatou Diallo"
                                        />
                                    </div>
                                </div>
                            )}

                            <div className="space-y-2">
                                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider ml-1">Email</label>
                                <div className="relative">
                                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                                    <input
                                        type="email"
                                        required
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-2xl pl-12 pr-4 py-4 text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-teal-500 transition-all font-medium"
                                        placeholder="votre@email.com"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider ml-1">Mot de passe</label>
                                <div className="relative">
                                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                                    <input
                                        type="password"
                                        required
                                        value={formData.password}
                                        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                        className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-2xl pl-12 pr-4 py-4 text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-teal-500 transition-all font-medium"
                                        placeholder="••••••••"
                                    />
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full py-4 bg-teal-600 text-white font-bold rounded-2xl shadow-xl shadow-teal-500/20 hover:bg-teal-700 transition-all transform active:scale-95 flex items-center justify-center gap-2 mt-4 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {loading ? <Loader2 className="animate-spin" size={20} /> : (
                                    <>
                                        {isLogin ? 'Se connecter' : 'Créer mon compte'}
                                        <ArrowRight size={20} />
                                    </>
                                )}
                            </button>
                        </form>

                        <div className="mt-8 text-center pt-6 border-t border-slate-50 dark:border-slate-800">
                            <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">
                                {isLogin ? "Vous n'avez pas de compte ?" : "Vous avez déjà un compte ?"}
                                <button
                                    onClick={() => setIsLogin(!isLogin)}
                                    className="ml-2 text-teal-600 font-bold hover:underline"
                                >
                                    {isLogin ? "S'inscrire" : "Se connecter"}
                                </button>
                            </p>
                        </div>
                    </div>

                    <p className="text-center mt-8 text-xs text-slate-400 dark:text-slate-500 px-6 leading-relaxed">
                        En vous connectant, vous acceptez nos <span className="underline decoration-teal-500/30 underline-offset-2">Mentions Légales</span> et notre <span className="underline decoration-teal-500/30 underline-offset-2">Politique de Confidentialité</span>.
                    </p>
                </div>
            </main>

            <Footer />
        </div>
    );
}
