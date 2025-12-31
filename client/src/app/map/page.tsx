'use client';
import { useState, useEffect } from 'react';
import axios from 'axios';
import Image from 'next/image';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import dynamic from 'next/dynamic';
import { MapPin, Phone, User, Shield } from 'lucide-react';

const MapComponent = dynamic(() => import('@/components/map/Map'), {
    ssr: false,
    loading: () => <div className="h-[500px] bg-slate-100/20 backdrop-blur-md rounded-2xl animate-pulse flex items-center justify-center text-white">Chargement de la carte...</div>
});

interface Resource {
    _id: string;
    name: string;
    type: string;
    description: string;
    phone: string;
    address: string;
    coordinates: { lat: number; lng: number };
}

export default function MapPage() {
    const [resources, setResources] = useState<Resource[]>([]);
    const [selectedType, setSelectedType] = useState('Tous');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        axios.get('http://localhost:5000/api/resources')
            .then(res => {
                setResources(res.data);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
            });
    }, []);

    const types = ['Tous', 'ONG', 'Médecin', 'Avocat', 'Police'];

    const filteredResources = selectedType === 'Tous'
        ? resources
        : resources.filter(r => r.type === selectedType);

    return (
        <main className="min-h-screen relative font-sans overflow-hidden">
            <Navbar />

            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="/images/bg/support.png"
                    alt="Background Solidarity"
                    fill
                    className="object-cover object-center"
                    priority
                    quality={100}
                />
                <div className="absolute inset-0 bg-slate-950/40 backdrop-blur-[0.5px]"></div>
            </div>

            <div className="relative z-10 pt-24 pb-8 px-4 max-w-7xl mx-auto h-[calc(100vh-80px)] flex flex-col md:flex-row gap-6">

                {/* Sidebar Liste */}
                <div className="w-full md:w-1/3 flex flex-col h-full bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl rounded-[2.5rem] shadow-2xl border border-white/20 dark:border-slate-800/50 overflow-hidden">
                    <div className="p-6 border-b border-white/10 dark:border-slate-800">
                        <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">Annuaire des Aides</h1>

                        <div className="flex flex-wrap gap-2">
                            {types.map(type => (
                                <button
                                    key={type}
                                    onClick={() => setSelectedType(type)}
                                    className={`px-3 py-1 rounded-full text-sm font-medium transition-all ${selectedType === type
                                        ? 'bg-teal-500 text-white shadow-md'
                                        : 'bg-white/50 dark:bg-slate-800/50 text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-700 backdrop-blur-md'
                                        }`}
                                >
                                    {type}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-hide">
                        {loading ? (
                            <div className="text-center py-10 text-white/50">Chargement...</div>
                        ) : filteredResources.length === 0 ? (
                            <div className="text-center py-10 text-white/50">Aucune ressource trouvée.</div>
                        ) : (
                            filteredResources.map(resource => (
                                <div key={resource._id} className="p-4 rounded-2xl border border-white/10 dark:border-slate-800/50 hover:border-teal-400 bg-white/40 dark:bg-slate-800/30 backdrop-blur-md transition-all cursor-pointer group shadow-sm">
                                    <div className="flex justify-between items-start mb-2">
                                        <h3 className="font-bold text-slate-900 dark:text-white group-hover:text-teal-400 transition-colors uppercase text-sm tracking-tight">{resource.name}</h3>
                                        <span className="text-[10px] font-black uppercase tracking-widest text-white bg-teal-600/80 px-2 py-1 rounded-md">
                                            {resource.type}
                                        </span>
                                    </div>
                                    <p className="text-xs text-slate-600 dark:text-slate-400 mb-3 line-clamp-2 leading-relaxed">{resource.description}</p>
                                    <div className="flex flex-col gap-1 text-xs">
                                        <span className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                                            <MapPin size={12} className="text-teal-500" /> {resource.address}
                                        </span>
                                        <span className="flex items-center gap-2 text-slate-800 dark:text-white font-bold">
                                            <Phone size={12} className="text-teal-500" /> {resource.phone}
                                        </span>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>

                {/* Map Area */}
                <div className="w-full md:w-2/3 h-[500px] md:h-full bg-slate-900/20 backdrop-blur-sm rounded-[2.5rem] overflow-hidden shadow-2xl border border-white/10 relative z-0">
                    <MapComponent resources={filteredResources} />
                </div>

            </div>

            <div className="md:hidden">
                <Footer />
            </div>
        </main>
    );
}
