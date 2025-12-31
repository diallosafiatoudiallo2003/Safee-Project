import Link from 'next/link';
import { useLanguage } from '@/i18n/LanguageContext';

export default function Footer() {
    const { t } = useLanguage();

    return (
        <footer className="bg-slate-50 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
                    <div className="col-span-1 md:col-span-2">
                        <span className="text-2xl font-bold bg-gradient-to-r from-teal-600 to-emerald-700 bg-clip-text text-transparent">
                            SAFEE
                        </span>
                        <p className="mt-4 text-slate-600 dark:text-slate-400 max-w-sm">
                            {t('footer.description')}
                        </p>
                    </div>

                    <div>
                        <h3 className="font-bold text-slate-900 dark:text-white mb-4 uppercase tracking-wider text-sm">{t('footer.quick_links')}</h3>
                        <ul className="space-y-2">
                            <li><Link href="/" className="text-slate-600 hover:text-teal-700 dark:text-slate-400 font-medium transition-colors">{t('navbar.home')}</Link></li>
                            <li><Link href="/about" className="text-slate-600 hover:text-teal-700 dark:text-slate-400 font-medium transition-colors">{t('navbar.about')}</Link></li>
                            <li><Link href="/report" className="text-slate-600 hover:text-teal-700 dark:text-slate-400 font-medium transition-colors">{t('navbar.report')}</Link></li>
                            <li><Link href="/admin/login" className="text-slate-600 hover:text-teal-700 dark:text-slate-400 font-medium transition-colors">{t('footer.admin_space')}</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-bold text-slate-900 dark:text-white mb-4 uppercase tracking-wider text-sm">{t('footer.help')}</h3>
                        <ul className="space-y-2">
                            <li><Link href="/urgence" className="text-red-600 font-black hover:text-red-700">{t('footer.emergency')} : 116</Link></li>
                            <li><Link href="/security-guide" className="text-slate-600 hover:text-teal-700 dark:text-slate-400 font-medium transition-colors">{t('security_guide.title')}</Link></li>
                            <li><Link href="/support-path" className="text-slate-600 hover:text-teal-700 dark:text-slate-400 font-medium transition-colors">{t('support_path.title')}</Link></li>
                            <li><Link href="/contact" className="text-slate-600 hover:text-teal-700 dark:text-slate-400 font-medium transition-colors">{t('navbar.contact') || 'Contact'}</Link></li>
                            <li><Link href="/legal" className="text-slate-600 hover:text-teal-700 dark:text-slate-400 font-medium transition-colors">{t('footer.confidentiality')}</Link></li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-slate-200 dark:border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center">
                    <p className="text-slate-500 text-sm font-medium">© {new Date().getFullYear()} SAFEE. {t('footer.rights')}</p>
                    <p className="text-slate-500 text-sm mt-2 md:mt-0 font-medium">{t('footer.made_by')}</p>
                </div>
            </div>
        </footer>
    );
}
