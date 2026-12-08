// resources/js/pages/welcome.tsx
import { Head, Link } from '@inertiajs/react';
import PublicLayout from '@/layouts/public-layout';
import { Search, MapPin, Bed, Maximize, ArrowRight, ShieldCheck, Zap } from 'lucide-react';

interface Property {
    id: number;
    title: string;
    price: number;
    city: string;
    type: string;
    surface: number;
    max_tenants: number;
    images: { image_path: string }[];
}

export default function Welcome({ featuredProperties }: { featuredProperties: Property[] }) {
    return (
        <PublicLayout>
            <Head title="Rently - Trouvez votre logement idéal" />
            
            {/* --- HERO SECTION --- */}
            <section className="relative bg-slate-900 overflow-hidden">
                {/* Image de fond (vous pouvez mettre une vraie photo d'appartement) */}
                <div className="absolute inset-0">
                    <img 
                        src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" 
                        alt="Appartement moderne" 
                        className="w-full h-full object-cover opacity-40"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 to-slate-900/40"></div>
                </div>

                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
                    <div className="max-w-2xl">
                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
                            Trouvez le logement <span className="text-blue-400">qui vous correspond</span>.
                        </h1>
                        <p className="text-lg text-slate-300 mb-8">
                            Des centaines d'annonces vérifiées pour les étudiants et les jeunes actifs. Simple, rapide et sécurisé.
                        </p>
                        
                        {/* Barre de recherche rapide */}
                        <Link href="/properties" className="inline-flex items-center gap-3 bg-white p-2 rounded-xl shadow-lg hover:shadow-xl transition max-w-md w-full">
                            <div className="p-3 bg-blue-50 text-blue-600 rounded-lg">
                                <Search size={24} />
                            </div>
                            <div className="flex-1 text-left">
                                <p className="text-sm font-semibold text-gray-900">Où voulez-vous habiter ?</p>
                                <p className="text-xs text-gray-500">Ville, quartier...</p>
                            </div>
                            <button className="bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700 transition">
                                <ArrowRight size={20} />
                            </button>
                        </Link>
                    </div>
                </div>
            </section>

            {/* --- SECTION AVANTAGES --- */}
            <section className="py-16 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                        <div className="p-6">
                            <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                                <ShieldCheck size={32} />
                            </div>
                            <h3 className="text-lg font-bold text-gray-900 mb-2">Annonces vérifiées</h3>
                            <p className="text-gray-500 text-sm">Chaque annonce est validée par notre équipe avant publication.</p>
                        </div>
                        <div className="p-6">
                            <div className="w-16 h-16 bg-green-50 text-green-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                                <MapPin size={32} />
                            </div>
                            <h3 className="text-lg font-bold text-gray-900 mb-2">Localisation précise</h3>
                            <p className="text-gray-500 text-sm">Visualisez chaque logement sur une carte interactive.</p>
                        </div>
                        <div className="p-6">
                            <div className="w-16 h-16 bg-purple-50 text-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                                <Zap size={32} />
                            </div>
                            <h3 className="text-lg font-bold text-gray-900 mb-2">Contact direct</h3>
                            <p className="text-gray-500 text-sm">Échangez directement avec le propriétaire via notre messagerie.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* --- SECTION ANNONCES VEDETTES --- */}
            <section className="py-16 bg-slate-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-end mb-8">
                        <div>
                            <h2 className="text-3xl font-bold text-gray-900">Dernières annonces</h2>
                            <p className="text-gray-500 mt-1">Découvrez les logements récemment ajoutés.</p>
                        </div>
                        <Link href="/properties" className="hidden md:flex items-center gap-1 text-blue-600 font-medium hover:underline">
                            Voir tout <ArrowRight size={16} />
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {featuredProperties.map((property) => (
                            <div key={property.id} className="bg-white rounded-2xl shadow-sm hover:shadow-md transition overflow-hidden border border-gray-100 flex flex-col">
                                <div className="relative h-48 bg-gray-200">
                                    <img 
                                        src={property.images[0]?.image_path || 'https://via.placeholder.com/400'} 
                                        alt={property.title} 
                                        className="w-full h-full object-cover" 
                                    />
                                    <span className="absolute top-3 left-3 bg-white px-2 py-1 rounded-md text-xs font-semibold text-blue-600 capitalize shadow-sm">
                                        {property.type}
                                    </span>
                                </div>
                                <div className="p-4 flex-1 flex flex-col">
                                    <h3 className="text-lg font-semibold text-gray-900 truncate">{property.title}</h3>
                                    <div className="flex items-center text-gray-500 text-sm mt-2">
                                        <MapPin size={16} className="mr-1" /> {property.city}
                                    </div>
                                    <div className="flex items-center gap-4 mt-3 text-sm text-gray-600">
                                        <span className="flex items-center gap-1"><Bed size={16} /> {property.max_tenants} pers.</span>
                                        <span className="flex items-center gap-1"><Maximize size={16} /> {property.surface} m²</span>
                                    </div>
                                    <div className="mt-auto pt-4 flex items-center justify-between">
                                        <span className="text-xl font-bold text-blue-600">
                                            {property.price} <span className="text-sm font-normal text-gray-500">TND/mois</span>
                                        </span>
                                        <Link href={`/properties/${property.id}`} className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition">
                                            Voir
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-8 text-center md:hidden">
                        <Link href="/properties" className="inline-flex items-center gap-1 text-blue-600 font-medium hover:underline">
                            Voir toutes les annonces <ArrowRight size={16} />
                        </Link>
                    </div>
                </div>
            </section>

            {/* --- APPEL À L'ACTION (CTA) --- */}
            <section className="py-20 bg-blue-600">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h2 className="text-3xl font-bold text-white mb-4">Vous êtes propriétaire ?</h2>
                    <p className="text-blue-100 mb-8 text-lg">Publiez votre annonce gratuitement et trouvez vos locataires en quelques clics.</p>
                    <Link href="/register" className="inline-block bg-white text-blue-600 px-8 py-3 rounded-xl font-bold text-lg hover:bg-blue-50 transition shadow-lg">
                        Publier une annonce
                    </Link>
                </div>
            </section>
        </PublicLayout>
    );
}