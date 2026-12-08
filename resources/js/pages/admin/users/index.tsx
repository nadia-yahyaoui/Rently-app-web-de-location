// resources/js/pages/admin/users/index.tsx
import { Head, Link, router } from '@inertiajs/react';
import { Users, ShieldAlert, ShieldCheck, Home, Search } from 'lucide-react';
import { useState } from 'react';

interface User {
    id: number;
    name: string;
    email: string;
    role: 'tenant' | 'owner';
    is_blocked: boolean;
    properties_count: number;
    created_at: string;
}

interface Props {
    users: User[];
}

export default function AdminUsers({ users }: Props) {
    const [searchTerm, setSearchTerm] = useState('');

    // Filtrage local par nom ou email
    const filteredUsers = users.filter(user => 
        user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleToggleBlock = (user: User) => {
        const action = user.is_blocked ? 'débloquer' : 'bloquer';
        if (confirm(`Voulez-vous vraiment ${action} l'utilisateur ${user.name} ?`)) {
            router.post(`/admin/users/${user.id}/toggle-block`, {}, { preserveScroll: true });
        }
    };

    return (
        <>
            <Head title="Gestion des Utilisateurs" />
            <div className="min-h-screen bg-slate-50 py-8">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                        <div>
                            <h1 className="text-3xl font-bold text-gray-900">Gestion des utilisateurs</h1>
                            <p className="text-gray-500 mt-1">Gérez les comptes des propriétaires et des locataires.</p>
                        </div>
                        <Link href="/admin/dashboard" className="text-blue-600 hover:underline text-sm font-medium">
                            &larr; Retour au dashboard
                        </Link>
                    </div>

                    {/* Barre de recherche */}
                    <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 mb-6 flex items-center gap-3">
                        <Search className="text-gray-400" size={20} />
                        <input 
                            type="text" 
                            placeholder="Rechercher par nom ou email..." 
                            className="w-full border-none focus:ring-0 text-gray-900 placeholder:text-gray-400 bg-transparent"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>

                    {/* Tableau des utilisateurs */}
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead className="bg-gray-50 text-gray-500 text-sm">
                                    <tr>
                                        <th className="px-6 py-3 font-medium">Utilisateur</th>
                                        <th className="px-6 py-3 font-medium">Rôle</th>
                                        <th className="px-6 py-3 font-medium">Inscrit le</th>
                                        <th className="px-6 py-3 font-medium">Statut</th>
                                        <th className="px-6 py-3 font-medium text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100">
                                    {filteredUsers.map((user) => (
                                        <tr key={user.id} className="hover:bg-gray-50 transition">
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-3">
                                                    <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm ${user.role === 'owner' ? 'bg-blue-100 text-blue-600' : 'bg-purple-100 text-purple-600'}`}>
                                                        {user.name.substring(0, 2).toUpperCase()}
                                                    </div>
                                                    <div>
                                                        <p className="font-semibold text-gray-900">{user.name}</p>
                                                        <p className="text-sm text-gray-500">{user.email}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                {user.role === 'owner' ? (
                                                    <span className="inline-flex items-center gap-1 bg-blue-50 text-blue-700 px-2 py-1 rounded-md text-xs font-semibold">
                                                        <Home size={12} /> Propriétaire ({user.properties_count})
                                                    </span>
                                                ) : (
                                                    <span className="inline-flex items-center gap-1 bg-purple-50 text-purple-700 px-2 py-1 rounded-md text-xs font-semibold">
                                                        <Users size={12} /> Locataire
                                                    </span>
                                                )}
                                            </td>
                                            <td className="px-6 py-4 text-sm text-gray-500">
                                                {new Date(user.created_at).toLocaleDateString('fr-FR')}
                                            </td>
                                            <td className="px-6 py-4">
                                                {user.is_blocked ? (
                                                    <span className="inline-flex items-center gap-1 bg-red-100 text-red-700 px-2 py-1 rounded-md text-xs font-semibold">
                                                        <ShieldAlert size={14} /> Bloqué
                                                    </span>
                                                ) : (
                                                    <span className="inline-flex items-center gap-1 bg-green-100 text-green-700 px-2 py-1 rounded-md text-xs font-semibold">
                                                        <ShieldCheck size={14} /> Actif
                                                    </span>
                                                )}
                                            </td>
                                            <td className="px-6 py-4 text-right">
                                                <button 
                                                    onClick={() => handleToggleBlock(user)}
                                                    className={`px-4 py-2 rounded-lg text-sm font-semibold transition ${
                                                        user.is_blocked 
                                                            ? 'bg-green-50 text-green-700 hover:bg-green-100' 
                                                            : 'bg-red-50 text-red-700 hover:bg-red-100'
                                                    }`}
                                                >
                                                    {user.is_blocked ? 'Débloquer' : 'Bloquer'}
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        
                        {filteredUsers.length === 0 && (
                            <div className="p-12 text-center text-gray-500">
                                Aucun utilisateur trouvé pour "{searchTerm}".
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </>
    );
}