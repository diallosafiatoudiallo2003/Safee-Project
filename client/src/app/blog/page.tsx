'use client';
import { useState, useEffect } from 'react';
import axios from 'axios';
import Image from 'next/image';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { BookOpen, Heart, MessageCircle, Mic, Play, Headphones, GraduationCap, Clock, ArrowRight } from 'lucide-react';
import Link from 'next/link';

interface Post {
    _id: string;
    title: string;
    excerpt: string;
    content: string;
    category: string;
    format: 'article' | 'video' | 'audio' | 'course';
    author: string;
    duration?: string;
    mediaUrl?: string;
    createdAt: string;
}

export default function BlogPage() {
    const [posts, setPosts] = useState<Post[]>([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('Tous');

    useEffect(() => {
        axios.get('http://localhost:5000/api/posts')
            .then(res => {
                setPosts(res.data);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
            });
    }, []);

    const getFormatIcon = (format: string) => {
        switch (format) {
            case 'video': return <div className="p-2 bg-teal-500 rounded-full text-white shadow-lg shadow-teal-500/30"><Play size={18} fill="currentColor" /></div>;
            case 'audio': return <div className="p-2 bg-emerald-500 rounded-full text-white shadow-lg shadow-emerald-500/30"><Headphones size={18} /></div>;
            case 'course': return <div className="p-2 bg-blue-500 rounded-full text-white shadow-lg shadow-blue-500/30"><GraduationCap size={18} /></div>;
            default: return <div className="p-2 bg-slate-500 rounded-full text-white shadow-lg shadow-slate-500/30"><BookOpen size={18} /></div>;
        }
    };

    const getCategoryStyles = (category: string) => {
        switch (category) {
            case 'Droit': return 'bg-blue-500/20 text-blue-300 border-blue-500/30';
            case 'Santé': return 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30';
            case 'Témoignage': return 'bg-purple-500/20 text-purple-300 border-purple-500/30';
            case 'Éducation': return 'bg-orange-500/20 text-orange-300 border-orange-500/30';
            default: return 'bg-slate-500/20 text-slate-300 border-slate-500/30';
        }
    };

    const categories = ['Tous', 'Droit', 'Santé', 'Éducation', 'Témoignage'];
    const filteredPosts = filter === 'Tous' ? posts : posts.filter(p => p.category === filter);

    return (
        <main className="min-h-screen relative font-sans overflow-hidden">
            <Navbar />

            {/* Background Image with Overlay */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="/images/bg/blog_bg.png"
                    alt="Background La Voix des Femmes"
                    fill
                    className="object-cover object-center"
                    priority
                    quality={100}
                />
                <div className="absolute inset-0 bg-slate-950/70 backdrop-blur-[0.5px]"></div>
            </div>

            <div className="relative z-10 pt-28 pb-16 px-4 max-w-7xl mx-auto">
                <div className="text-center mb-16 animate-in fade-in slide-in-from-bottom-6 duration-700">
                    <span className="inline-block px-4 py-1 rounded-full bg-teal-500/20 text-teal-300 text-xs font-black uppercase tracking-widest mb-6 border border-teal-500/30 backdrop-blur-md">
                        Multimédia & Témoignages
                    </span>
                    <h1 className="text-4xl md:text-6xl font-black text-white mb-6 tracking-tighter">La Voix des Femmes</h1>
                    <p className="text-xl text-slate-300 max-w-2xl mx-auto font-medium leading-relaxed">
                        Un espace dédié à l&apos;information, la formation et la libération de la parole.
                    </p>

                    {/* Filtres Glassmorphism */}
                    <div className="flex flex-wrap justify-center gap-3 mt-10">
                        {categories.map(cat => (
                            <button
                                key={cat}
                                onClick={() => setFilter(cat)}
                                className={`px-6 py-2 rounded-xl font-bold transition-all border backdrop-blur-md ${filter === cat
                                    ? 'bg-teal-600 border-teal-500 text-white shadow-xl shadow-teal-500/40 scale-105'
                                    : 'bg-white/5 border-white/10 text-slate-400 hover:text-white hover:bg-white/10 hover:border-white/20'
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>

                {loading ? (
                    <div className="flex justify-center py-20">
                        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-teal-500"></div>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 animate-in fade-in zoom-in duration-1000">
                        {filteredPosts.map(post => (
                            <Link href={`/blog/${post._id}`} key={post._id} className="block h-full group">
                                <article className="bg-white/5 dark:bg-slate-900/40 backdrop-blur-3xl rounded-[2rem] overflow-hidden shadow-2xl border border-white/10 dark:border-slate-800/50 hover:border-teal-500/50 transition-all duration-500 hover:-translate-y-3 flex flex-col h-full group">

                                    {/* Card Header with Icon */}
                                    <div className="p-8 pb-0">
                                        <div className="flex justify-between items-center mb-6">
                                            <span className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest border shadow-inner ${getCategoryStyles(post.category)}`}>
                                                {post.category}
                                            </span>
                                            {getFormatIcon(post.format)}
                                        </div>
                                        <h2 className="text-2xl font-black text-white mb-4 leading-tight group-hover:text-teal-400 transition-colors tracking-tight">
                                            {post.title}
                                        </h2>
                                    </div>

                                    {/* Content Body */}
                                    <div className="p-8 pt-0 flex-1">
                                        <p className="text-slate-400 group-hover:text-slate-300 mb-6 text-sm leading-relaxed transition-colors line-clamp-3 font-medium">
                                            {post.excerpt}
                                        </p>

                                        {post.duration && (
                                            <div className="flex items-center gap-2 text-[10px] text-teal-400/80 font-black uppercase tracking-widest bg-teal-500/10 inline-flex px-3 py-1 rounded-lg border border-teal-500/20">
                                                <Clock size={12} strokeWidth={3} /> {post.duration}
                                            </div>
                                        )}
                                    </div>

                                    {/* Footer Info */}
                                    <div className="px-8 py-6 bg-white/5 border-t border-white/5 flex justify-between items-center">
                                        <div className="flex items-center gap-2">
                                            <div className="w-6 h-6 rounded-full bg-gradient-to-br from-teal-400 to-emerald-600 flex items-center justify-center text-[10px] text-white font-bold">
                                                {post.author[0]}
                                            </div>
                                            <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">
                                                {post.author}
                                            </span>
                                        </div>
                                        <span className="flex items-center gap-1 text-teal-400 font-black text-[10px] uppercase tracking-widest group-hover:gap-2 transition-all">
                                            En savoir plus <ArrowRight size={12} strokeWidth={3} />
                                        </span>
                                    </div>
                                </article>
                            </Link>
                        ))}
                    </div>
                )}
            </div>

            <Footer />
        </main>
    );
}
