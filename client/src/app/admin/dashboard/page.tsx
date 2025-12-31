'use client';
import { useState, useEffect } from 'react';
import axios from 'axios';
import { useRouter } from 'next/navigation';
import {
    LayoutDashboard,
    MessageSquare,
    LogOut,
    ShieldCheck,
    Search,
    Filter,
    Eye,
    Trash2,
    CheckCircle2,
    Clock,
    AlertCircle,
    Loader2,
    Calendar,
    MapPin
} from 'lucide-react';

interface Report {
    _id: string;
    type: string;
    description: string;
    isAnonymous: boolean;
    location: string;
    status: string;
    createdAt: string;
    contactInfo?: {
        name?: string;
        phone?: string;
    };
}

export default function Dashboard() {
    const router = useRouter();
    const [reports, setReports] = useState<Report[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [user, setUser] = useState<{ name: string, email: string } | null>(null);

    useEffect(() => {
        const token = localStorage.getItem('safee_admin_token');
        const userData = localStorage.getItem('safee_admin_user');

        if (!token) {
            router.push('/admin/login');
            return;
        }

        if (userData) {
            setUser(JSON.parse(userData));
        }

        fetchReports(token);
    }, []);

    const fetchReports = async (token: string) => {
        try {
            const response = await axios.get('http://localhost:5000/api/reports', {
                headers: { Authorization: `Bearer ${token}` }
            });
            setReports(response.data);
        } catch (err: any) {
            if (err.response?.status === 401) {
                handleLogout();
            } else {
                setError('Impossible de charger les signalements.');
            }
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('safee_admin_token');
        localStorage.removeItem('safee_admin_user');
        router.push('/admin/login');
    };

    const getStatsByType = () => {
        const types = [
            'Violences Physiques',
            'Violences Sexuelles',
            'Violences Psychologiques',
            'Mariage Forcé',
            'Harcèlement',
            'Autre'
        ];

        return types.map(type => ({
            type,
            count: reports.filter(r => r.type === type).length,
            percentage: reports.length > 0 ? (reports.filter(r => r.type === type).length / reports.length) * 100 : 0
        }));
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center">
                <div className="flex flex-col items-center gap-4">
                    <Loader2 className="animate-spin text-teal-600" size={48} />
                    <p className="text-slate-600 dark:text-slate-400 font-medium animate-pulse">Chargement sécurisé...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex">
            {/* Sidebar */}
            <aside className="w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 hidden md:flex flex-col">
                <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center gap-3">
                    <div className="w-10 h-10 bg-teal-600 rounded-xl flex items-center justify-center shadow-lg shadow-teal-500/20">
                        <ShieldCheck className="text-white" size={24} />
                    </div>
                    <span className="font-bold text-xl text-slate-800 dark:text-white tracking-tight">SAFEE Hub</span>
                </div>

                <nav className="flex-1 p-4 space-y-2">
                    <a className="flex items-center gap-3 px-4 py-3 bg-teal-50 dark:bg-teal-900/20 text-teal-600 dark:text-teal-400 rounded-xl font-bold transition-all">
                        <LayoutDashboard size={20} />
                        Tableau de bord
                    </a>
                    <a className="flex items-center gap-3 px-4 py-3 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl font-medium transition-all group">
                        <MessageSquare size={20} className="group-hover:text-teal-600 transition-colors" />
                        Signalements
                    </a>
                </nav>

                <div className="p-4 border-t border-slate-100 dark:border-slate-800">
                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-3 px-4 py-3 w-full text-red-500 hover:bg-red-50 dark:hover:bg-red-900/10 rounded-xl font-medium transition-all group"
                    >
                        <LogOut size={20} className="group-hover:translate-x-1 transition-transform" />
                        Se déconnecter
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 flex flex-col overflow-hidden">
                {/* Header */}
                <header className="bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800 h-20 flex items-center justify-between px-8">
                    <div>
                        <h1 className="text-xl font-bold text-slate-800 dark:text-white">Bienvenue, {user?.name || 'Gérant'}</h1>
                        <p className="text-xs text-slate-400 dark:text-slate-500">Gérez les signalements reçus à Labé.</p>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="relative hidden sm:block">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                            <input
                                type="text"
                                placeholder="Rechercher..."
                                className="bg-slate-50 dark:bg-slate-800 border-none rounded-xl pl-10 pr-4 py-2 text-sm w-64 focus:ring-2 focus:ring-teal-500 outline-none transition-all"
                            />
                        </div>
                    </div>
                </header>

                {/* Dashboard Body */}
                <section className="flex-1 overflow-y-auto p-8">
                    {/* Stats */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
                        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm">
                            <div className="flex items-center justify-between mb-4">
                                <div className="p-3 bg-blue-50 dark:bg-blue-900/20 text-blue-600 rounded-2xl">
                                    <MessageSquare size={24} />
                                </div>
                                <span className="text-xs font-bold text-slate-400 uppercase">Total</span>
                            </div>
                            <h3 className="text-3xl font-black text-slate-900 dark:text-white">{reports.length}</h3>
                            <p className="text-xs text-slate-500 mt-1">Signalements reçus</p>
                        </div>

                        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm">
                            <div className="flex items-center justify-between mb-4">
                                <div className="p-3 bg-yellow-50 dark:bg-yellow-900/20 text-yellow-600 rounded-2xl">
                                    <Clock size={24} />
                                </div>
                                <span className="text-xs font-bold text-slate-400 uppercase">Nouveaux</span>
                            </div>
                            <h3 className="text-3xl font-black text-slate-900 dark:text-white">
                                {reports.filter(r => r.status === 'Nouveau').length}
                            </h3>
                            <p className="text-xs text-slate-500 mt-1">Actions requises</p>
                        </div>

                        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm">
                            <div className="flex items-center justify-between mb-4">
                                <div className="p-3 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 rounded-2xl">
                                    <CheckCircle2 size={24} />
                                </div>
                                <span className="text-xs font-bold text-slate-400 uppercase">Traités</span>
                            </div>
                            <h3 className="text-3xl font-black text-slate-900 dark:text-white">
                                {reports.filter(r => r.status === 'Traité').length}
                            </h3>
                            <p className="text-xs text-slate-500 mt-1">Cas résolus</p>
                        </div>
                    </div>

                    {/* Simple Graphics / VBG Types Distribution */}
                    <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] p-8 border border-slate-100 dark:border-slate-800 shadow-sm mb-8">
                        <div className="flex items-center gap-3 mb-8">
                            <div className="w-2 h-8 bg-teal-500 rounded-full"></div>
                            <h2 className="text-xl font-bold text-slate-800 dark:text-white">Répartition par Type de Violence (VBG)</h2>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                            <div className="space-y-6">
                                {getStatsByType().slice(0, 3).map((stat, index) => (
                                    <div key={index} className="space-y-2">
                                        <div className="flex justify-between text-sm">
                                            <span className="font-semibold text-slate-700 dark:text-slate-300">{stat.type}</span>
                                            <span className="text-teal-600 font-bold">{stat.count} cas ({Math.round(stat.percentage)}%)</span>
                                        </div>
                                        <div className="h-3 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                                            <div
                                                className="h-full bg-gradient-to-r from-teal-500 to-emerald-500 rounded-full transition-all duration-1000 ease-out"
                                                style={{ width: `${stat.percentage}%` }}
                                            ></div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <div className="space-y-6">
                                {getStatsByType().slice(3).map((stat, index) => (
                                    <div key={index} className="space-y-2">
                                        <div className="flex justify-between text-sm">
                                            <span className="font-semibold text-slate-700 dark:text-slate-300">{stat.type}</span>
                                            <span className="text-teal-600 font-bold">{stat.count} cas ({Math.round(stat.percentage)}%)</span>
                                        </div>
                                        <div className="h-3 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                                            <div
                                                className="h-full bg-gradient-to-r from-teal-500 to-emerald-500 rounded-full transition-all duration-1000 ease-out"
                                                style={{ width: `${stat.percentage}%` }}
                                            ></div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Reports Table/List */}
                    <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm overflow-hidden">
                        <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
                            <h2 className="font-bold text-slate-800 dark:text-white">Derniers Signalements</h2>
                            <button className="text-xs font-bold text-teal-600 hover:text-teal-700 flex items-center gap-1">
                                <Filter size={14} /> Filtrer
                            </button>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="bg-slate-50/50 dark:bg-slate-800/50 border-b border-slate-100 dark:border-slate-800">
                                        <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase">Code / Date</th>
                                        <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase">Type de Violence</th>
                                        <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase">Lieu</th>
                                        <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase">Statut</th>
                                        <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                                    {reports.map((report) => (
                                        <tr key={report._id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors group">
                                            <td className="px-6 py-4">
                                                <div className="font-bold text-slate-800 dark:text-white mb-1">
                                                    #{report._id.slice(-6).toUpperCase()}
                                                </div>
                                                <div className="text-[10px] text-slate-400 flex items-center gap-1">
                                                    <Calendar size={10} />
                                                    {new Date(report.createdAt).toLocaleDateString('fr-FR')}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="text-sm font-medium text-slate-700 dark:text-slate-300">
                                                    {report.type}
                                                </div>
                                                <div className="text-xs text-slate-400 truncate max-w-[200px]">
                                                    {report.description}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-400">
                                                <span className="flex items-center gap-1">
                                                    <MapPin size={14} />
                                                    {report.location || 'Labé (Centre)'}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold ${report.status === 'Traité'
                                                    ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20'
                                                    : 'bg-yellow-50 text-yellow-600 dark:bg-yellow-900/20'
                                                    }`}>
                                                    {report.status === 'Traité' ? <CheckCircle2 size={10} /> : <AlertCircle size={10} />}
                                                    {report.status?.toUpperCase() || 'NOUVEAU'}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-right">
                                                <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                    <button className="p-2 text-slate-400 hover:text-teal-600 hover:bg-teal-50 dark:hover:bg-teal-900/20 rounded-lg transition-all" title="Voir détails">
                                                        <Eye size={18} />
                                                    </button>
                                                    <button className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-all" title="Supprimer">
                                                        <Trash2 size={18} />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                    {reports.length === 0 && (
                                        <tr>
                                            <td colSpan={5} className="px-6 py-16 text-center">
                                                <div className="flex flex-col items-center gap-3 text-slate-400 max-w-sm mx-auto">
                                                    <div className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-full mb-2">
                                                        <MessageSquare size={40} className="opacity-20" />
                                                    </div>
                                                    <p className="font-semibold text-slate-600 dark:text-slate-300">
                                                        Aucun signalement n’a encore été enregistré.
                                                    </p>
                                                    <p className="text-sm opacity-70">
                                                        Les nouveaux cas apparaîtront ici dès leur réception.
                                                    </p>
                                                </div>
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </section>
            </main>
        </div>
    );
}
