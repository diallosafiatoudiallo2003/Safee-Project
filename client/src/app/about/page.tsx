'use client';
import { useEffect, useState } from 'react';
import axios from 'axios';
import Image from 'next/image';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { User, Award, ExternalLink } from 'lucide-react';
import Link from 'next/link';

interface AboutData {
    context: {
        title: string;
        description: string;
        mission: string;
    };
    leader: {
        name: string;
        role: string;
        education: string;
        bio: string;
        github: string;
    };
}

export default function About() {
    const [data, setData] = useState<AboutData | null>(null);
    const [error, setError] = useState('');

    useEffect(() => {
        axios.get('http://localhost:5000/api/about')
            .then(res => setData(res.data))
            .catch(err => setError('Impossible de charger les données : ' + err.message));
    }, []);

    if (!data && !error) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-slate-950">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-teal-500"></div>
            </div>
        );
    }

    return (
        <main className="min-h-screen relative font-sans overflow-hidden">
            <Navbar />

            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="/images/bg/about.png"
                    alt="Background Institutional"
                    fill
                    className="object-cover object-center"
                    priority
                    quality={100}
                />
                <div className="absolute inset-0 bg-slate-950/50 backdrop-blur-[0.5px]"></div>
            </div>

            <div className="relative z-10 pt-24 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
                {error ? (
                    <div className="text-center text-red-400 mt-20 bg-slate-900/50 backdrop-blur-md p-6 rounded-2xl border border-red-500/20">{error}</div>
                ) : data ? (
                    <>
                        {/* Section Contexte */}
                        <div className="mb-20 text-center max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-6 duration-700">
                            <span className="inline-block px-4 py-1 rounded-full bg-teal-500/20 text-teal-300 text-xs font-black uppercase tracking-widest mb-6 border border-teal-500/30 backdrop-blur-md">
                                Notre Mission
                            </span>
                            <h1 className="text-4xl md:text-6xl font-black text-white mb-8 leading-tight tracking-tighter">
                                {data.context.title}
                            </h1>
                            <p className="text-xl text-slate-300 leading-relaxed mb-10 font-medium">
                                {data.context.description}
                            </p>
                            <div className="p-10 bg-white/5 dark:bg-slate-900/40 backdrop-blur-2xl rounded-[2.5rem] border border-white/10 dark:border-slate-800/50 italic text-xl text-teal-50 shadow-2xl">
                                "{data.context.mission}"
                            </div>
                        </div>

                        {/* Section Porteuse de projet */}
                        <div className="relative bg-white/10 dark:bg-slate-900/60 backdrop-blur-3xl rounded-[3rem] p-8 md:p-16 shadow-2xl border border-white/10 dark:border-slate-800/50 overflow-hidden animate-in fade-in zoom-in duration-1000">
                            <div className="absolute top-0 right-0 w-96 h-96 bg-teal-500/20 rounded-full blur-[120px] -mr-48 -mt-48"></div>
                            <div className="absolute bottom-0 left-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-[80px] -ml-32 -mb-32"></div>

                            <div className="flex flex-col md:flex-row items-center gap-16 relative z-10">
                                <div className="w-64 h-64 bg-gradient-to-br from-teal-400 to-emerald-600 rounded-[3rem] flex items-center justify-center text-white shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500">
                                    <User size={120} strokeWidth={1} />
                                </div>

                                <div className="flex-1 text-center md:text-left">
                                    <h2 className="text-4xl font-black text-white mb-3 tracking-tight">{data.leader.name}</h2>
                                    <p className="text-teal-400 font-black text-xl mb-6 flex items-center justify-center md:justify-start gap-3 uppercase tracking-wider">
                                        <Award size={24} /> {data.leader.role}
                                    </p>
                                    <p className="text-teal-100/60 font-medium mb-8 bg-white/5 inline-block px-4 py-1 rounded-lg backdrop-blur-sm">{data.leader.education}</p>
                                    <p className="text-slate-300 text-lg mb-10 max-w-2xl leading-relaxed">
                                        {data.leader.bio}
                                    </p>

                                    <Link
                                        href={data.leader.github}
                                        target="_blank"
                                        className="inline-flex items-center gap-3 px-10 py-4 bg-teal-600 hover:bg-teal-500 text-white rounded-2xl font-black transition-all shadow-lg hover:shadow-teal-500/40 hover:-translate-y-1 uppercase tracking-widest text-sm"
                                    >
                                        <ExternalLink size={20} />
                                        Voir le Portfolio GitHub
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </>
                ) : null}
            </div>

            <Footer />
        </main>
    );
}
