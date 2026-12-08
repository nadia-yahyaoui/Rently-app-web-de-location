// resources/js/pages/tenant/dashboard.tsx
import { Head, Link } from '@inertiajs/react';
import { Heart, MessageSquare, Bell, Search } from 'lucide-react';
import TenantSidebar from '@/components/layout/tenant-sidebar';

interface Stats {
    total_favorites: number;
    total_messages_sent: number;
    unread_replies: number;
}

export default function TenantDashboard({ stats }: { stats: Stats }) {
    return (
        <div className="flex min-h-screen bg-slate-50">
            {/* Sidebar (Menu de gauche) */}
            <TenantSidebar />
            
            {/* Contenu principal (à droite) */}
            <main className="flex-1 p-8">
                <Head title="Espace Locataire" />
                
                <div className="max-w-7xl mx-auto">
                    {/* En-tête */}
                    <div className="mb-8">
                        <h1 className="text-3xl font-bold text-gray-900">Bienvenue sur votre espace</h1>
                        <p className="text-gray-500 mt-1">Gérez vos favoris et vos conversations.</p>
                    </div>

                    {/* Cartes de statistiques */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
                        <Link href="/tenant/favorites" className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition flex items-center gap-4">
                            <div className="w-14 h-14 bg-red-50 text-red-500 rounded-full flex items-center justify-center">
                                <Heart size={28} />
                            </div>
                            <div>
                                <p className="text-sm text-gray-500">Mes Favoris</p>
                                <p className="text-2xl font-bold text-gray-900">{stats.total_favorites}</p>
                            </div>
                        </Link>

                        <Link href="/tenant/messages" className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition flex items-center gap-4">
                            <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center">
                                <MessageSquare size={28} />
                            </div>
                            <div>
                                <p className="text-sm text-gray-500">Messages envoyés</p>
                                <p className="text-2xl font-bold text-gray-900">{stats.total_messages_sent}</p>
                            </div>
                        </Link>

                        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
                            <div className="w-14 h-14 bg-yellow-50 text-yellow-600 rounded-full flex items-center justify-center">
                                <Bell size={28} />
                            </div>
                            <div>
                                <p className="text-sm text-gray-500">Nouvelles réponses</p>
                                <p className="text-2xl font-bold text-gray-900">{stats.unread_replies}</p>
                            </div>
                        </div>
                    </div>

                    {/* Section Recherche */}
                    <div className="bg-blue-600 rounded-2xl p-8 text-center shadow-lg">
                        <h2 className="text-2xl font-bold text-white mb-2">Vous cherchez un logement ?</h2>
                        <p className="text-blue-100 mb-6">Parcourez des centaines d'annonces vérifiées.</p>
                        <Link href="/properties" className="inline-flex items-center gap-2 bg-white text-blue-600 px-6 py-3 rounded-xl font-bold hover:bg-blue-50 transition">
                            <Search size={20} /> Rechercher un logement
                        </Link>
                    </div>
                </div>
            </main>
        </div>
    );
}