// resources/js/pages/properties/index.tsx
import { Head } from '@inertiajs/react';

// Définition des types (TypeScript)
interface Property {
    id: number;
    title: string;
    price: number;
    city: string;
    images: { image_path: string }[];
}

export default function PropertiesIndex({ properties }: { properties: Property[] }) {
    return (
        <>
            <Head title="Rechercher un logement" />
            
            <div className="min-h-screen bg-gray-50 py-12">
                <div className="max-w-7xl mx-auto px-4">
                    <h1 className="text-3xl font-bold mb-8">Les logements disponibles</h1>
                    
                    {/* Grille d'annonces */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {properties.map((property) => (
                            <div key={property.id} className="bg-white rounded-lg shadow-md overflow-hidden">
                                {/* Image (on prend la première pour l'instant) */}
                                <img 
                                    src={property.images[0]?.image_path || 'https://via.placeholder.com/400'} 
                                    alt={property.title}
                                    className="w-full h-48 object-cover"
                                />
                                <div className="p-4">
                                    <h2 className="text-xl font-semibold">{property.title}</h2>
                                    <p className="text-gray-600">{property.city}</p>
                                    <p className="text-blue-600 font-bold text-lg mt-2">{property.price} TND / mois</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </>
    );
}