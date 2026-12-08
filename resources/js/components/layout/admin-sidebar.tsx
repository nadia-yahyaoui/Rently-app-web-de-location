// resources/js/components/layout/admin-sidebar.tsx
import { Link, usePage } from '@inertiajs/react';
import { LayoutDashboard, Users, Home, LogOut } from 'lucide-react';

export default function AdminSidebar() {
    const { url } = usePage();

    const links = [
        { href: '/admin/dashboard', label: 'Modération', icon: LayoutDashboard },
        { href: '/admin/users', label: 'Utilisateurs', icon: Users },
        { href: '/properties', label: 'Voir le site', icon: Home },
    ];

    return (
        <aside className="w-64 bg-slate-900 text-white min-h-screen p-4 flex flex-col">
            <div className="text-2xl font-bold text-center py-4 mb-6 border-b border-slate-700">
                Rently <span className="text-blue-400">Admin</span>
            </div>
            <nav className="flex-1 space-y-2">
                {links.map((link) => (
                    <Link
                        key={link.href}
                        href={link.href}
                        className={`flex items-center gap-3 px-4 py-3 rounded-lg transition ${
                            url.startsWith(link.href) ? 'bg-blue-600 text-white' : 'text-slate-300 hover:bg-slate-800'
                        }`}
                    >
                        <link.icon size={20} />
                        {link.label}
                    </Link>
                ))}
            </nav>
            <Link href="/logout" method="post" as="button" className="flex items-center gap-3 px-4 py-3 text-red-400 hover:bg-slate-800 rounded-lg mt-auto transition">
                <LogOut size={20} /> Déconnexion
            </Link>
        </aside>
    );
}