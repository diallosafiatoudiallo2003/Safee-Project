'use client';
import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { Loader2 } from 'lucide-react';

export default function AuthGuard({ children }: { children: React.ReactNode }) {
    const router = useRouter();
    const pathname = usePathname();
    const [authorized, setAuthorized] = useState(false);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Liste des routes publiques (accessibles sans connexion)
        const publicPaths = ['/', '/login', '/urgence', '/admin/login'];
        // L'admin dashboard a sa propre gestion interne de protection, mais on pourrait l'inclure ici aussi

        const checkAuth = () => {
            const userToken = localStorage.getItem('safee_user_token');
            const adminToken = localStorage.getItem('safee_admin_token');
            const token = userToken || adminToken;

            const isAdminPath = pathname.startsWith('/admin');

            // Si c'est une route publique, on autorise directement
            if (publicPaths.includes(pathname) || (isAdminPath && pathname === '/admin/login')) {
                setAuthorized(true);
                setLoading(false);
                return;
            }

            // Protection stricte pour les pages admin
            if (isAdminPath) {
                const adminUserStr = localStorage.getItem('safee_admin_user');
                const adminToken = localStorage.getItem('safee_admin_token');

                if (!adminToken || !adminUserStr) {
                    setAuthorized(false);
                    router.push('/admin/login');
                    setLoading(false);
                    return;
                }

                try {
                    const adminUser = JSON.parse(adminUserStr);
                    if (adminUser.role !== 'admin' && adminUser.role !== 'manager') {
                        setAuthorized(false);
                        router.push('/admin/login?error=unauthorized');
                        setLoading(false);
                        return;
                    }
                } catch (e) {
                    setAuthorized(false);
                    router.push('/admin/login');
                    setLoading(false);
                    return;
                }

                setAuthorized(true);
                setLoading(false);
                return;
            }

            // Pour toutes les autres pages (sensibles usagers)
            if (!token) {
                setAuthorized(false);
                router.push('/login');
            } else {
                setAuthorized(true);
            }
            setLoading(false);
        };

        checkAuth();
    }, [pathname, router]);

    if (loading) {
        return (
            <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center">
                <Loader2 className="animate-spin text-teal-600" size={48} />
            </div>
        );
    }

    return authorized ? <>{children}</> : null;
}
