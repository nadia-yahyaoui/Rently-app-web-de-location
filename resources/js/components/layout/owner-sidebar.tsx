// resources/js/components/layout/owner-sidebar.tsx
import { Link, usePage } from '@inertiajs/react';
import { LayoutDashboard, Home, PlusCircle, MessageSquare, Search, LogOut } from 'lucide-react';

export default function OwnerSidebar() {
    const { url } = usePage();

    const links = [
        { href: '/owner/dashboard', label: 'Mes Annonces', icon: LayoutDashboard },
        { href: '/owner/properties/create', label: 'Nouvelle annonce', icon: PlusCircle },
        { href: '/owner/messages', label: 'Messagerie', icon: MessageSquare },
        { href: '/properties', label: 'Voir le site', icon: Search },
    ];

    return (
        <aside className="w-64 bg-white border-r border-gray-100 min-h-screen p-4 flex flex-col sticky top-0">
            <div className="text-2xl font-bold text-center py-4 mb-6 text-gray-900">
                Rently <span className="text-blue-600">Pro</span>
            </div>
            <nav className="flex-1 space-y-2">
                {links.map((link) => (
                    <Link
                        key={link.href}
                        href={link.href}
                        className={`flex items-center gap-3 px-4 py-3 rounded-lg transition ${
                            url.startsWith(link.href) ? 'bg-blue-50 text-blue-600 font-semibold' : 'text-gray-600 hover:bg-gray-50'
                        }`}
                    >
                        <link.icon size={20} />
                        {link.label}
                    </Link>
                ))}
            </nav>
            <Link href="/logout" method="post" as="button" className="flex items-center gap-3 px-4 py-3 text-red-500 hover:bg-red-50 rounded-lg mt-auto transition">
                <LogOut size={20} /> Déconnexion
            </Link>
        </aside>
    );
}