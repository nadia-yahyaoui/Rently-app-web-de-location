// resources/js/pages/owner/dashboard.tsx
import { Head, Link } from '@inertiajs/react';
import { Home, MessageSquare, Clock, CheckCircle, PlusCircle, Eye, AlertCircle } from 'lucide-react';
import OwnerSidebar from '@/components/layout/owner-sidebar';

interface Stats {
    total_properties: number;
    pending_properties: number;
    approved_properties: number;
    total_messages: number;
    unread_messages: number;
}

interface Property {
    id: number;
    title: string;
    city: string;
    price: number;
    status: 'pending' | 'approved' | 'rejected' | 'rented';
    rejection_reason?: string | null; // 👈 Ajouté
    messages_count: number;
    images: { image_path: string }[];
}

interface Props {
    stats: Stats;
    properties: Property[];
}

export default function OwnerDashboard({ stats, properties }: Props) {
    // 👇 Fonction mise à jour pour gérer le motif de refus
    const getStatusBadge = (property: Property) => {
        switch (property.status) {
            case 'approved':
                return <span className="bg-green-100 text-green-700 px-2 py-1 rounded-md text-xs font-semibold">Approuvée</span>;
            case 'pending':
                return <span className="bg-yellow-100 text-yellow-700 px-2 py-1 rounded-md text-xs font-semibold">En attente</span>;
            case 'rejected':
                return (
                    <div className="flex flex-col gap-1">
                        <span className="bg-red-100 text-red-700 px-2 py-1 rounded-md text-xs font-semibold w-fit">Refusée</span>
                        {property.rejection_reason && (
                            <div className="flex items-start gap-1 text-[11px] text-red-600 max-w-[200px] leading-tight">
                                <AlertCircle size={12} className="mt-0.5 flex-shrink-0" />
                                <span title={property.rejection_reason}>
                                    {property.rejection_reason}
                                </span>
                            </div>
                        )}
                    </div>
                );
            case 'rented':
                return <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded-md text-xs font-semibold">Louée</span>;
            default:
                return null;
        }
    };

    return (
        <div className="flex min-h-screen bg-slate-50">
            <OwnerSidebar />
            <main className="flex-1 p-8">

            <Head title="Dashboard Propriétaire" />
            
            <div className="min-h-screen bg-slate-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    
                    {/* En-tête */}
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                        <div>
                            <h1 className="text-3xl font-bold text-gray-900">Tableau de bord</h1>
                            <p className="text-gray-500 mt-1">Bienvenue, voici un résumé de votre activité.</p>
                        </div>
                        <div className="flex gap-3 w-full md:w-auto">
                            <Link 
                                href="/owner/messages" 
                                className="flex-1 md:flex-none bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 px-5 py-2.5 rounded-lg font-medium transition flex items-center justify-center gap-2 shadow-sm"
                            >
                                <MessageSquare size={20} /> Mes messages
                                {stats.unread_messages > 0 && (
                                    <span className="bg-blue-600 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                                        {stats.unread_messages}
                                    </span>
                                )}
                            </Link>
                            <Link 
                                href="/owner/properties/create" 
                                className="flex-1 md:flex-none bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-medium transition flex items-center justify-center gap-2 shadow-sm"
                            >
                                <PlusCircle size={20} /> Nouvelle annonce
                            </Link>
                        </div>
                    </div>

                    {/* Cartes de Statistiques */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
                            <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center">
                                <Home size={24} />
                            </div>
                            <div>
                                <p className="text-sm text-gray-500">Total Annonces</p>
                                <p className="text-2xl font-bold text-gray-900">{stats.total_properties}</p>
                            </div>
                        </div>

                        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
                            <div className="w-12 h-12 bg-green-50 text-green-600 rounded-full flex items-center justify-center">
                                <CheckCircle size={24} />
                            </div>
                            <div>
                                <p className="text-sm text-gray-500">Annonces Approuvées</p>
                                <p className="text-2xl font-bold text-gray-900">{stats.approved_properties}</p>
                            </div>
                        </div>

                        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
                            <div className="w-12 h-12 bg-yellow-50 text-yellow-600 rounded-full flex items-center justify-center">
                                <Clock size={24} />
                            </div>
                            <div>
                                <p className="text-sm text-gray-500">En attente de validation</p>
                                <p className="text-2xl font-bold text-gray-900">{stats.pending_properties}</p>
                            </div>
                        </div>

                        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
                            <div className="w-12 h-12 bg-purple-50 text-purple-600 rounded-full flex items-center justify-center">
                                <MessageSquare size={24} />
                            </div>
                            <div>
                                <p className="text-sm text-gray-500">Messages non lus</p>
                                <p className="text-2xl font-bold text-gray-900">{stats.unread_messages}</p>
                            </div>
                        </div>
                    </div>

                    {/* Liste des annonces */}
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                        <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                            <h2 className="text-xl font-bold text-gray-900">Mes Annonces</h2>
                            <Link href="/properties" className="text-sm text-blue-600 hover:underline">
                                Voir le site public
                            </Link>
                        </div>
                        
                        {properties.length > 0 ? (
                            <div className="overflow-x-auto">
                                <table className="w-full text-left">
                                    <thead className="bg-gray-50 text-gray-500 text-sm">
                                        <tr>
                                            <th className="px-6 py-3 font-medium">Annonce</th>
                                            <th className="px-6 py-3 font-medium">Prix</th>
                                            <th className="px-6 py-3 font-medium">Statut</th>
                                            <th className="px-6 py-3 font-medium">Messages</th>
                                            <th className="px-6 py-3 font-medium text-right">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-100">
                                        {properties.map((property) => (
                                            <tr key={property.id} className="hover:bg-gray-50 transition">
                                                <td className="px-6 py-4">
                                                    <div className="flex items-center gap-3">
                                                        <img 
                                                            src={property.images[0]?.image_path || 'https://via.placeholder.com/100'} 
                                                            alt="" 
                                                            className="w-12 h-12 rounded-lg object-cover"
                                                        />
                                                        <div>
                                                            <p className="font-semibold text-gray-900">{property.title}</p>
                                                            <p className="text-sm text-gray-500">{property.city}</p>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 font-medium text-gray-900">{property.price} TND</td>
                                                {/* 👇 On passe l'objet complet property au lieu de juste le status */}
                                                <td className="px-6 py-4">{getStatusBadge(property)}</td>
                                                <td className="px-6 py-4">
                                                    <span className="bg-gray-100 text-gray-700 px-2 py-1 rounded-md text-xs font-semibold">
                                                        {property.messages_count} message(s)
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4 text-right">
                                                    <div className="flex items-center justify-end gap-2">
                                                        <Link 
                                                            href={`/properties/${property.id}`} 
                                                            className="text-gray-500 hover:text-blue-600 p-2 rounded-lg hover:bg-blue-50 transition"
                                                            title="Voir l'annonce"
                                                        >
                                                            <Eye size={18} />
                                                        </Link>
                                                        <Link 
                                                            href={`/owner/properties/${property.id}/edit`} 
                                                            className="text-gray-500 hover:text-blue-600 p-2 rounded-lg hover:bg-blue-50 transition"
                                                            title="Modifier"
                                                        >
                                                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"></path></svg>
                                                        </Link>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        ) : (
                            <div className="p-12 text-center">
                                <Home size={48} className="mx-auto text-gray-300 mb-4" />
                                <h3 className="text-lg font-semibold text-gray-900">Aucune annonce pour le moment</h3>
                                <p className="text-gray-500 mt-1 mb-4">Commencez par publier votre premier logement.</p>
                                <Link 
                                    href="/owner/properties/create" 
                                    className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition"
                                >
                                    Créer une annonce
                                </Link>
                            </div>
                        )}
                    </div>
                </div>
            </div>
            </main>
        </div>
    );
}