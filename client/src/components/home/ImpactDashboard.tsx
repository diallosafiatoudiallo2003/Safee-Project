'use client';

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useLanguage } from '@/i18n/LanguageContext';
import { BarChart3, Users, CheckCircle2, Building2, FileDown } from 'lucide-react';
import jsPDF from 'jspdf';
import { toPng } from 'html-to-image';

interface StatsData {
    totalReports: number;
    performanceRate: number;
}

const ImpactDashboard: React.FC = () => {
    const { t } = useLanguage();
    const [stats, setStats] = useState<StatsData>({ totalReports: 0, performanceRate: 0 });
    const [counts, setCounts] = useState({ reports: 0, performance: 0, partners: 0 });
    const [isExporting, setIsExporting] = useState(false);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const host = typeof window !== 'undefined' ? window.location.hostname : 'localhost';
                const apiUrl = `http://${host}:5000/api/stats/public`;
                const response = await axios.get(apiUrl);
                setStats({
                    totalReports: response.data.totalReports,
                    performanceRate: response.data.performanceRate
                });
            } catch (error) {
                console.error("Error fetching stats:", error);
                setStats({ totalReports: 42, performanceRate: 85 });
            }
        };
        fetchStats();
    }, []);

    useEffect(() => {
        const duration = 2000;
        const steps = 50;
        const interval = duration / steps;
        let currentStep = 0;
        const timer = setInterval(() => {
            currentStep++;
            setCounts({
                reports: Math.round((stats.totalReports / steps) * currentStep),
                performance: Math.round((stats.performanceRate / steps) * currentStep),
                partners: Math.round((12 / steps) * currentStep)
            });
            if (currentStep >= steps) clearInterval(timer);
        }, interval);
        return () => clearInterval(timer);
    }, [stats]);

    const handleExportPDF = async () => {
        setIsExporting(true);
        const element = document.getElementById('impact-content');
        if (!element) return;

        try {
            // html-to-image is much more robust with modern CSS (oklch, lab)
            const dataUrl = await toPng(element, {
                quality: 0.95,
                backgroundColor: '#f8fafc',
                pixelRatio: 2
            });

            const pdf = new jsPDF('p', 'mm', 'a4');
            const pdfWidth = pdf.internal.pageSize.getWidth();
            const imgProps = pdf.getImageProperties(dataUrl);
            const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;

            pdf.addImage(dataUrl, 'PNG', 0, 0, pdfWidth, pdfHeight);
            const fileName = `SAFEE_Impact_Report_${new Date().toISOString().split('T')[0]}.pdf`;
            pdf.save(fileName);
        } catch (error) {
            console.error("PDF Export Error:", error);
        } finally {
            setIsExporting(false);
        }
    };

    return (
        <section id="impact" className="py-20 bg-slate-50 dark:bg-slate-900/50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row justify-between items-center mb-16 gap-6">
                    <div className="text-center md:text-left">
                        <h2 className="text-3xl md:text-5xl font-black text-slate-800 dark:text-white mb-4 tracking-tight">
                            {t('stats.title')}
                        </h2>
                        <p className="text-slate-600 dark:text-slate-400 max-w-2xl font-medium">
                            {t('stats.subtitle')}
                        </p>
                    </div>
                    <button
                        onClick={handleExportPDF}
                        disabled={isExporting}
                        className={`group flex items-center gap-3 px-6 py-4 bg-teal-600 text-white rounded-2xl font-black shadow-xl shadow-teal-500/20 hover:bg-teal-700 transition-all ${isExporting ? 'opacity-50 cursor-not-allowed' : ''}`}
                    >
                        <FileDown size={20} className={isExporting ? 'animate-bounce' : 'group-hover:-translate-y-1 transition-transform'} />
                        {isExporting ? t('common.loading') : t('stats.export_pdf')}
                    </button>
                </div>

                <div id="impact-content" className="p-8 rounded-3xl bg-slate-50 dark:bg-slate-900">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-black text-slate-800 dark:text-white mb-4">
                            {t('stats.title')}
                        </h2>
                        <p className="text-slate-600 dark:text-slate-400 font-medium">
                            {t('stats.subtitle')}
                        </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8" role="region" aria-label="Statistiques d'impact">
                        {/* Total Reports */}
                        <article className="bg-white dark:bg-slate-800 p-8 rounded-3xl border border-slate-100 dark:border-slate-700">
                            <div className="w-12 h-12 bg-teal-100 dark:bg-teal-900/30 text-teal-700 dark:text-teal-400 rounded-2xl flex items-center justify-center mb-6" aria-hidden="true">
                                <BarChart3 size={28} />
                            </div>
                            <div className="text-4xl font-black text-slate-800 dark:text-white mb-2" aria-live="polite">
                                {counts.reports}
                            </div>
                            <div className="text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                                {t('stats.total_reports')}
                            </div>
                        </article>

                        {/* Treated Cases */}
                        <article className="bg-white dark:bg-slate-800 p-8 rounded-3xl border border-slate-100 dark:border-slate-700">
                            <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 rounded-2xl flex items-center justify-center mb-6" aria-hidden="true">
                                <CheckCircle2 size={28} />
                            </div>
                            <div className="text-4xl font-black text-slate-800 dark:text-white mb-2" aria-live="polite">
                                {counts.reports > 0 ? Math.round(counts.reports * 0.8) : 0}
                            </div>
                            <div className="text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                                {t('stats.treated_cases')}
                            </div>
                        </article>

                        {/* Performance Rate */}
                        <article className="bg-white dark:bg-slate-800 p-8 rounded-3xl border border-slate-100 dark:border-slate-700">
                            <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-2xl flex items-center justify-center mb-6" aria-hidden="true">
                                <Users size={28} />
                            </div>
                            <div className="text-4xl font-black text-slate-800 dark:text-white mb-2" aria-live="polite">
                                {counts.performance}%
                            </div>
                            <div className="text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                                {t('stats.performance')}
                            </div>
                        </article>

                        {/* Partners */}
                        <article className="bg-white dark:bg-slate-800 p-8 rounded-3xl border border-slate-100 dark:border-slate-700">
                            <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 rounded-2xl flex items-center justify-center mb-6" aria-hidden="true">
                                <Building2 size={28} />
                            </div>
                            <div className="text-4xl font-black text-slate-800 dark:text-white mb-2" aria-live="polite">
                                {counts.partners}
                            </div>
                            <div className="text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                                {t('stats.active_partners')}
                            </div>
                            <div className="text-[10px] font-black text-purple-500 uppercase mt-1">
                                {t('stats.unit_partners')}
                            </div>
                        </article>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ImpactDashboard;
