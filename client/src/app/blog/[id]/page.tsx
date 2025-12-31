'use client';
import { useState, useEffect } from 'react';
import axios from 'axios';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { useParams, useRouter } from 'next/navigation';
import { ArrowLeft, Play, Headphones, Clock, User, Calendar, GraduationCap } from 'lucide-react';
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

export default function BlogPost() {
    const { id } = useParams();
    const router = useRouter();
    const [post, setPost] = useState<Post | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (id) {
            axios.get(`http://localhost:5000/api/posts`) // Idealement /api/posts/:id mais on va filtrer client-side pour le MVP
                .then(res => {
                    const found = res.data.find((p: Post) => p._id === id);
                    setPost(found || null);
                    setLoading(false);
                })
                .catch(err => {
                    console.error(err);
                    setLoading(false);
                });
        }
    }, [id]);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-900">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-teal-500"></div>
            </div>
        );
    }

    if (!post) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 dark:bg-slate-900">
                <h1 className="text-2xl font-bold mb-4">Article non trouvé</h1>
                <Link href="/blog" className="text-teal-600 hover:underline">Retour au blog</Link>
            </div>
        );
    }

    return (
        <main className="min-h-screen bg-slate-50 dark:bg-slate-950 font-sans">
            <Navbar />

            <article className="pt-24 pb-16 px-4">
                <div className="max-w-3xl mx-auto bg-white dark:bg-slate-900 rounded-3xl shadow-xl overflow-hidden border border-slate-100 dark:border-slate-800">

                    {/* Header */}
                    <div className="p-8 md:p-12 border-b border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50">
                        <Link href="/blog" className="inline-flex items-center gap-2 text-slate-500 hover:text-teal-600 mb-8 transition-colors">
                            <ArrowLeft size={18} /> Retour
                        </Link>

                        <div className="flex flex-wrap gap-4 mb-6">
                            <span className="px-3 py-1 rounded-full text-sm font-bold uppercase tracking-wider bg-teal-100 text-teal-800 border border-teal-200">
                                {post.category}
                            </span>
                            {post.format !== 'article' && (
                                <span className="flex items-center gap-2 px-3 py-1 rounded-full text-sm font-bold uppercase tracking-wider bg-slate-200 text-slate-700">
                                    {post.format === 'video' ? <><Play size={14} /> Vidéo</> : post.format === 'audio' ? <><Headphones size={14} /> Audio</> : <><GraduationCap size={14} /> Cours</>}
                                </span>
                            )}
                        </div>

                        <h1 className="text-3xl md:text-5xl font-bold text-slate-900 dark:text-white mb-6 leading-tight">
                            {post.title}
                        </h1>

                        <div className="flex items-center gap-6 text-slate-500 dark:text-slate-400 text-sm font-medium">
                            <span className="flex items-center gap-2"><User size={16} /> {post.author}</span>
                            <span className="flex items-center gap-2"><Calendar size={16} /> {new Date(post.createdAt).toLocaleDateString()}</span>
                            {post.duration && <span className="flex items-center gap-2"><Clock size={16} /> {post.duration}</span>}
                        </div>
                    </div>

                    {/* Media Player Area */}
                    {post.format === 'video' && (
                        <div className="space-y-4 px-8 md:px-12 mb-8">
                            <div className="bg-black aspect-video flex items-center justify-center text-white overflow-hidden rounded-2xl shadow-2xl">
                                {post.mediaUrl && post.mediaUrl.includes('youtube') ? (
                                    <iframe
                                        className="w-full h-full"
                                        src={post.mediaUrl.replace('youtube.com', 'youtube-nocookie.com')}
                                        title="Video player"
                                        frameBorder="0"
                                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                        allowFullScreen
                                    ></iframe>
                                ) : (
                                    <div className="text-center">
                                        <Play size={64} className="mx-auto mb-4 opacity-50" />
                                        <p className="font-mono text-sm opacity-70">Lecteur Vidéo</p>
                                    </div>
                                )}
                            </div>

                            {/* Fallback link if video is blocked */}
                            {post.mediaUrl && post.mediaUrl.includes('youtube') && (
                                <div className="flex justify-center">
                                    <a
                                        href={post.mediaUrl.replace('embed/', 'watch?v=')}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-sm text-teal-600 hover:text-teal-700 font-medium flex items-center gap-2 bg-teal-50 px-4 py-2 rounded-lg transition-colors border border-teal-100"
                                    >
                                        <Play size={14} className="fill-current" />
                                        Si la vidéo ne s&apos;affiche pas, cliquez ici pour la voir sur YouTube
                                    </a>
                                </div>
                            )}
                        </div>
                    )}

                    {post.format === 'audio' && (
                        <div className="bg-slate-100 dark:bg-slate-800 p-8 flex items-center justify-center border-b border-slate-200 dark:border-slate-700">
                            <div className="w-full max-w-md bg-white dark:bg-slate-900 p-4 rounded-full shadow flex items-center gap-4">
                                <button className="w-10 h-10 bg-teal-500 rounded-full flex items-center justify-center text-white flex-shrink-0">
                                    <Play size={20} className="ml-1" />
                                </button>
                                <div className="flex-1 h-2 bg-slate-200 rounded-full overflow-hidden">
                                    <div className="w-1/3 h-full bg-teal-500"></div>
                                </div>
                                <span className="text-xs font-mono font-bold text-slate-500">04:20 / {post.duration || '15:00'}</span>
                            </div>
                        </div>
                    )}

                    {/* Content Body */}
                    <div className="p-8 md:p-12 text-lg text-slate-700 dark:text-slate-300 leading-relaxed space-y-6">
                        <p className="text-xl font-medium text-slate-900 dark:text-white border-l-4 border-teal-500 pl-4 italic mb-8">
                            {post.excerpt}
                        </p>

                        {post.format === 'course' ? (
                            <div className="space-y-4">
                                <h3 className="text-2xl font-bold mb-4">Modules du Cours</h3>
                                {[1, 2, 3].map(mod => (
                                    <div key={mod} className="p-4 border border-slate-200 dark:border-slate-700 rounded-xl hover:border-teal-500 cursor-pointer transition-colors flex justify-between items-center group">
                                        <span className="font-bold flex items-center gap-3">
                                            <span className="w-8 h-8 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center text-sm font-bold text-slate-500 group-hover:bg-teal-500 group-hover:text-white transition-colors">{mod}</span>
                                            Module {mod} : {mod === 1 ? "Introduction" : mod === 2 ? "Approfondissement" : "Conclusion"}
                                        </span>
                                        <Play size={16} className="text-slate-300 group-hover:text-teal-500" />
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div dangerouslySetInnerHTML={{ __html: post.content.replace(/\n/g, '<br/>') }} />
                        )}
                    </div>

                </div>
            </article>

            <Footer />
        </main>
    );
}
