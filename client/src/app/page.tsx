'use client';
import { useEffect, useState } from 'react';
import axios from 'axios';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Hero from '@/components/home/Hero';
import Features from '@/components/home/Features';
import ImpactDashboard from '@/components/home/ImpactDashboard';


// Types must match API response
interface HomeData {
  hero: {
    title: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
  };
  actions: Array<{
    id: number;
    title: string;
    link: string;
    color: string;
  }>;
  emergency: {
    number: string;
    text: string;
  };
  features: Array<{
    id: number;
    title: string;
    description: string;
    icon: string;
  }>;
}


export default function Home() {
  const [data, setData] = useState<HomeData | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    // Connect to Backend API
    axios.get('http://localhost:5000/api/home')
      .then(res => {
        setData(res.data);
      })
      .catch(err => {
        console.error('API Error:', err);
        setError('Impossible de charger les données du serveur.');
      });
  }, []);

  if (!data && !error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-teal-500"></div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 dark:bg-slate-950 font-sans selection:bg-teal-500/30">
      <Navbar />

      {error ? (
        <div className="pt-32 text-center text-red-500">
          <p>Erreur de connexion : {error}</p>
          <p className="text-sm text-slate-400 mt-2">Vérifiez que le backend tourne sur le port 5000.</p>
        </div>
      ) : (
        <>
          <Hero />
          <ImpactDashboard />
          <Features />
        </>
      )}


      <Footer />
    </main>
  );
}
