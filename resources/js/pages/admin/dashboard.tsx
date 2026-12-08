// resources/js/pages/admin/dashboard.tsx
import { Head, router, Link } from '@inertiajs/react';
import { useState } from 'react';
import { Users, Home, Clock, CheckCircle, XCircle, Eye } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import AdminSidebar from '@/components/layout/admin-sidebar';

interface Stats {
    total_properties: number;
    pending_properties: number;
    approved_properties: number;
    total_users: number;
}

interface PendingProperty {
    id: number;
    title: string;
    city: string;
    price: number;
    owner: { name: string; email: string };
    images: { image_path: string }[];
    created_at: string;
}

interface Props {
    stats: Stats;
    pendingProperties: PendingProperty[];
}

export default function AdminDashboard({ stats, pendingProperties }: Props) {
    // État pour la modale de refus
    const [rejectingProperty, setRejectingProperty] = useState<PendingProperty | null>(null);
    const [rejectionReason, setRejectionReason] = useState('');
    const [isProcessing, setIsProcessing] = useState(false);

    const handleApprove = (id: number) => {
        if (confirm('Voulez-vous vraiment approuver cette annonce ?')) {
            router.post(`/admin/properties/${id}/approve`, {}, { preserveScroll: true });
        }
    };

    const handleRejectSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!rejectingProperty) return;

        setIsProcessing(true);
        router.post(`/admin/properties/${rejectingProperty.id}/reject`, {
            rejection_reason: rejectionReason,
        }, {
            preserveScroll: true,
            onSuccess: () => {
                setRejectingProperty(null);
                setRejectionReason('');
                setIsProcessing(false);
            },
            onError: () => setIsProcessing(false),
        });
    };

    return (
        <div className="flex min-h-screen bg-slate-50">
            <AdminSidebar />
            <main className="flex-1 p-8">

                <Head title="Dashboard Administrateur" />
                
                {/* En-tête */}
                <div className="min-h-screen bg-slate-50 py-8">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        
                        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                            <div>
                                <h1 className="text-3xl font-bold text-gray-900">Administration</h1>
                                <p className="text-gray-500 mt-1">Gérez la plateforme et modérez les annonces.</p>
                            </div>
                            <Link 
                                href="/admin/users" 
                                className="bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 px-5 py-2.5 rounded-lg font-medium transition flex items-center gap-2 shadow-sm"
                            >
                                <Users size={20} /> Gérer les utilisateurs
                            </Link>
                        </div>

                        {/* Cartes de Statistiques */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
                                <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center"><Home size={24} /></div>
                                <div><p className="text-sm text-gray-500">Total Annonces</p><p className="text-2xl font-bold text-gray-900">{stats.total_properties}</p></div>
                            </div>
                            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
                                <div className="w-12 h-12 bg-yellow-50 text-yellow-600 rounded-full flex items-center justify-center"><Clock size={24} /></div>
                                <div><p className="text-sm text-gray-500">En attente</p><p className="text-2xl font-bold text-gray-900">{stats.pending_properties}</p></div>
                            </div>
                            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
                                <div className="w-12 h-12 bg-green-50 text-green-600 rounded-full flex items-center justify-center"><CheckCircle size={24} /></div>
                                <div><p className="text-sm text-gray-500">Approuvées</p><p className="text-2xl font-bold text-gray-900">{stats.approved_properties}</p></div>
                            </div>
                            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
                                <div className="w-12 h-12 bg-purple-50 text-purple-600 rounded-full flex items-center justify-center"><Users size={24} /></div>
                                <div><p className="text-sm text-gray-500">Utilisateurs</p><p className="text-2xl font-bold text-gray-900">{stats.total_users}</p></div>
                            </div>
                        </div>

                        {/* Tableau des annonces en attente */}
                        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                            <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                                <h2 className="text-xl font-bold text-gray-900">Annonces en attente de validation</h2>
                                <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-sm font-bold">
                                    {pendingProperties.length} à traiter
                                </span>
                            </div>

                            {pendingProperties.length > 0 ? (
                                <div className="overflow-x-auto">
                                    <table className="w-full text-left">
                                        <thead className="bg-gray-50 text-gray-500 text-sm">
                                            <tr>
                                                <th className="px-6 py-3 font-medium">Annonce</th>
                                                <th className="px-6 py-3 font-medium">Propriétaire</th>
                                                <th className="px-6 py-3 font-medium">Prix</th>
                                                <th className="px-6 py-3 font-medium">Date</th>
                                                <th className="px-6 py-3 font-medium text-right">Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-gray-100">
                                            {pendingProperties.map((property) => (
                                                <tr key={property.id} className="hover:bg-gray-50 transition">
                                                    <td className="px-6 py-4">
                                                        <div className="flex items-center gap-3">
                                                            <img src={property.images[0]?.image_path || 'https://via.placeholder.com/100'} alt="" className="w-12 h-12 rounded-lg object-cover" />
                                                            <div>
                                                                <p className="font-semibold text-gray-900">{property.title}</p>
                                                                <p className="text-sm text-gray-500">{property.city}</p>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td className="px-6 py-4">
                                                        <p className="font-medium text-gray-900">{property.owner.name}</p>
                                                        <p className="text-sm text-gray-500">{property.owner.email}</p>
                                                    </td>
                                                    <td className="px-6 py-4 font-medium text-gray-900">{property.price} TND</td>
                                                    <td className="px-6 py-4 text-sm text-gray-500">
                                                        {new Date(property.created_at).toLocaleDateString('fr-FR')}
                                                    </td>
                                                    <td className="px-6 py-4 text-right">
                                                        <div className="flex items-center justify-end gap-2">
                                                            <Link href={`/properties/${property.id}`} target="_blank" className="text-gray-500 hover:text-blue-600 p-2 rounded-lg hover:bg-blue-50 transition" title="Voir l'annonce">
                                                                <Eye size={18} />
                                                            </Link>
                                                            <button onClick={() => handleApprove(property.id)} className="text-green-600 hover:text-green-700 p-2 rounded-lg hover:bg-green-50 transition" title="Approuver">
                                                                <CheckCircle size={18} />
                                                            </button>
                                                            <button onClick={() => setRejectingProperty(property)} className="text-red-600 hover:text-red-700 p-2 rounded-lg hover:bg-red-50 transition" title="Refuser">
                                                                <XCircle size={18} />
                                                            </button>
                                                        </div>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            ) : (
                                <div className="p-12 text-center">
                                    <CheckCircle size={48} className="mx-auto text-green-300 mb-4" />
                                    <h3 className="text-lg font-semibold text-gray-900">Tout est à jour !</h3>
                                    <p className="text-gray-500 mt-1">Aucune annonce en attente de validation.</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
                </main>
                
                {/* Modale de refus */}
                <Dialog open={!!rejectingProperty} onOpenChange={() => setRejectingProperty(null)}>
                    <DialogContent className="sm:max-w-[500px]">
                        <DialogHeader>
                            <DialogTitle className="text-red-600">Refuser l'annonce</DialogTitle>
                            <DialogDescription>
                                Vous êtes sur le point de refuser l'annonce <strong>"{rejectingProperty?.title}"</strong>. Veuillez indiquer le motif de refus au propriétaire.
                            </DialogDescription>
                        </DialogHeader>
                        <form onSubmit={handleRejectSubmit} className="space-y-4 py-4">
                            <Textarea 
                                placeholder="Ex: Les photos sont floues, le prix semble incorrect, l'adresse est incomplète..."
                                className="min-h-[120px]"
                                value={rejectionReason}
                                onChange={(e) => setRejectionReason(e.target.value)}
                                required
                            />
                            <DialogFooter>
                                <Button type="button" variant="outline" onClick={() => setRejectingProperty(null)}>Annuler</Button>
                                <Button type="submit" className="bg-red-600 hover:bg-red-700" disabled={isProcessing || rejectionReason.length < 5}>
                                    {isProcessing ? 'Envoi...' : 'Confirmer le refus'}
                                </Button>
                            </DialogFooter>
                        </form>
                    </DialogContent>
                </Dialog>
        </div>
    );
}