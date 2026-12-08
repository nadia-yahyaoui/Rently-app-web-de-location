// resources/js/pages/tenant/favorites.tsx
import { Head, Link } from '@inertiajs/react';
import { Heart, MapPin, Bed, Maximize } from 'lucide-react';

export default function TenantFavorites({ favorites }: { favorites: any[] }) {
    return (
        <>
            <Head title="Mes Favoris" />
            <div className="min-h-screen bg-slate-50 py-8">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h1 className="text-3xl font-bold text-gray-900 mb-8 flex items-center gap-3">
                        <Heart className="text-red-500" size={32} /> Mes Favoris
                    </h1>

                    {favorites.length > 0 ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {favorites.map((property) => (
                                <div key={property.id} className="bg-white rounded-2xl shadow-sm hover:shadow-md transition overflow-hidden border border-gray-100 flex flex-col">
                                    <div className="relative h-48 bg-gray-200">
                                        <img src={property.images[0]?.image_path || 'https://via.placeholder.com/400'} alt={property.title} className="w-full h-full object-cover" />
                                        <span className="absolute top-3 left-3 bg-white px-2 py-1 rounded-md text-xs font-semibold text-blue-600 capitalize shadow-sm">{property.type}</span>
                                    </div>
                                    <div className="p-4 flex-1 flex flex-col">
                                        <h2 className="text-lg font-semibold text-gray-900 truncate">{property.title}</h2>
                                        <div className="flex items-center text-gray-500 text-sm mt-2">
                                            <MapPin size={16} className="mr-1" /> {property.city}
                                        </div>
                                        <div className="mt-auto pt-4 flex items-center justify-between">
                                            <span className="text-xl font-bold text-blue-600">{property.price} <span className="text-sm font-normal text-gray-500">TND/mois</span></span>
                                            <Link href={`/properties/${property.id}`} className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition">Voir</Link>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-12 text-center">
                            <Heart size={48} className="mx-auto text-gray-300 mb-4" />
                            <h3 className="text-lg font-semibold text-gray-900">Aucun favori</h3>
                            <p className="text-gray-500 mt-1 mb-4">Vous n'avez pas encore sauvegardé d'annonces.</p>
                            <Link href="/properties" className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition">Découvrir des annonces</Link>
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}