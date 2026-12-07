// resources/js/pages/properties/index.tsx
import { Head, useForm, Link } from '@inertiajs/react';
import PublicLayout from '@/layouts/public-layout';
import { MapPin, Bed, Maximize, Search } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Slider } from '@/components/ui/slider';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';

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

interface Filters {
    city?: string;
    types?: string[];
    min_price?: string | number;
    max_price?: string | number;
}

interface PriceLimits {
    min: number;
    max: number;
}

export default function PropertiesIndex({ 
    properties, 
    cities, 
    filters, 
    priceLimits 
}: { 
    properties: Property[],
    cities: string[], 
    filters: Filters, 
    priceLimits: PriceLimits 
}) {
    
    // --- GESTION DU PRIX (SLIDER DYNAMIQUE) ---
    // On utilise priceLimits pour les valeurs par défaut et les bornes
    const initialMin = filters.min_price ? parseInt(filters.min_price.toString()) : priceLimits.min;
    const initialMax = filters.max_price ? parseInt(filters.max_price.toString()) : priceLimits.max;
    const [priceRange, setPriceRange] = useState([initialMin, initialMax]);

    // --- GESTION DU FORMULAIRE ---
    // Important : on initialise 'types' avec les filtres reçus (ou un tableau vide)
    const { data, setData, get, processing } = useForm({
        city: filters.city || '',
        types: filters.types || [], 
        min_price: priceRange[0].toString(),
        max_price: priceRange[1].toString(),
    });

    useEffect(() => {
        setData((prevData) => ({
            ...prevData,
            min_price: priceRange[0].toString(),
            max_price: priceRange[1].toString(),
        }));
    }, [priceRange]);

    const [showCitySuggestions, setShowCitySuggestions] = useState(false);
    const filteredCities = cities.filter(city => city.toLowerCase().includes(data.city.toLowerCase()));

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        // On utilise 'preserveState' pour éviter de réinitialiser l'état local (comme les checkboxes)
        get('/properties', { preserveState: true });
    };

    const handleTypeChange = (type: string, checked: boolean) => {
        let newTypes = [...data.types];
        if (checked) {
            newTypes.push(type);
        } else {
            newTypes = newTypes.filter(t => t !== type);
        }
        setData('types', newTypes);
    };

    return (
        <PublicLayout>
            <Head title="Rechercher un logement" />
            
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="mb-6">
                    <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Les logements disponibles</h1>
                    <p className="text-gray-500 mt-1 text-sm sm:text-base">Trouvez le logement qui vous correspond.</p>
                </div>

                <div className="flex flex-col lg:flex-row gap-8">
                    
                    {/* COLONNE GAUCHE : FILTRES */}
                    <div className="w-full lg:w-1/4">
                        <form onSubmit={submit} className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 sticky top-24">
                            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                                <Search size={18} /> Filtres
                            </h2>

                            {/* 1. Filtre Ville (Autocomplétion + Padding) */}
                            <div className="mb-6 relative">
                                <label className="block text-sm font-medium text-gray-700 mb-1">Ville</label>
                                <input 
                                    type="text" 
                                    value={data.city} 
                                    onChange={e => { setData('city', e.target.value); setShowCitySuggestions(true); }} 
                                    onFocus={() => setShowCitySuggestions(true)}
                                    onBlur={() => setTimeout(() => setShowCitySuggestions(false), 200)}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:border-blue-500 focus:ring-blue-500 text-gray-900 bg-white" 
                                    placeholder="Ex: Tunis" 
                                />
                                {showCitySuggestions && data.city.length > 0 && filteredCities.length > 0 && (
                                    <ul className="absolute z-10 w-full bg-white border border-gray-200 rounded-md shadow-lg mt-1 max-h-48 overflow-y-auto">
                                        {filteredCities.map((city, index) => (
                                            <li key={index} onClick={() => { setData('city', city); setShowCitySuggestions(false); }} className="px-4 py-2 hover:bg-blue-50 cursor-pointer text-gray-700">
                                                {city}
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </div>

                            {/* 2. Filtre Type (Checkboxes) */}
                            <div className="mb-6">
                                <label className="block text-sm font-medium text-gray-700 mb-3">Type de logement</label>
                                <div className="space-y-3">
                                    {['studio', 'appartement', 'chambre', 'colocation'].map((type) => (
                                        <div key={type} className="flex items-center space-x-2">
                                            <Checkbox 
                                                id={`type-${type}`} 
                                                // On vérifie si le type est dans le tableau 'data.types'
                                                checked={data.types.includes(type)}
                                                onCheckedChange={(checked) => handleTypeChange(type, checked as boolean)}
                                                className="border-gray-300 text-blue-600 focus:ring-blue-500"
                                            />
                                            <Label htmlFor={`type-${type}`} className="text-sm text-gray-700 capitalize cursor-pointer">
                                                {type}
                                            </Label>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* 3. Filtre Prix (Double Slider) */}
                            <div className="mb-8">
                                <label className="block text-sm font-medium text-gray-700 mb-3">Prix (TND)</label>
                                
                                <div className="flex items-center justify-between mb-4">
                                    <span className="text-sm font-bold text-gray-900">
                                        {priceRange[0]} TND
                                    </span>
                                    <span className="text-sm text-gray-400">-</span>
                                    <span className="text-sm font-bold text-gray-900">
                                        {priceRange[1]} TND
                                    </span>
                                </div>

                                <Slider
                                    min={priceLimits.min}
                                    max={priceLimits.max}
                                    step={50}
                                    value={priceRange}
                                    onValueChange={setPriceRange}
                                    className="w-full"
                                />
                                <div className="flex justify-between text-xs text-gray-500 mt-2">
                                    <span>{priceLimits.min} TND</span>
                                    <span>{priceLimits.max} TND</span>
                                </div>
                            </div>
                            
                            <button 
                                type="submit" 
                                disabled={processing} 
                                className="w-full bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 font-medium transition disabled:opacity-50"
                            >
                                {processing ? 'Recherche...' : 'Appliquer les filtres'}
                            </button>
                        </form>
                    </div>

                    {/* COLONNE DROITE : CATALOGUE (Inchangé) */}
                    <div className="w-full lg:w-3/4">
                        {properties.length > 0 ? (
                            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                                {properties.map((property) => (
                                    <div key={property.id} className="bg-white rounded-xl shadow-sm hover:shadow-md transition overflow-hidden border border-gray-100 flex flex-col">
                                        <div className="relative h-48 bg-gray-200">
                                            <img src={property.images[0]?.image_path || 'https://via.placeholder.com/400'} alt={property.title} className="w-full h-full object-cover" />
                                            <span className="absolute top-3 left-3 bg-white px-2 py-1 rounded-md text-xs font-semibold text-blue-600 capitalize shadow-sm">{property.type}</span>
                                        </div>
                                        <div className="p-4 flex-1 flex flex-col">
                                            <h2 className="text-lg font-semibold text-gray-900 truncate">{property.title}</h2>
                                            <div className="flex items-center text-gray-500 text-sm mt-2">
                                                <MapPin size={16} className="mr-1" /> {property.city}
                                            </div>
                                            <div className="flex items-center gap-4 mt-3 text-sm text-gray-600">
                                                <span className="flex items-center gap-1"><Bed size={16} /> {property.max_tenants} pers.</span>
                                                <span className="flex items-center gap-1"><Maximize size={16} /> {property.surface} m²</span>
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
                            <div className="text-center py-20 bg-white rounded-xl border border-gray-100">
                                <h3 className="text-xl font-semibold text-gray-900">Aucun logement trouvé</h3>
                                <p className="text-gray-500 mt-2">Essayez de modifier vos critères de recherche.</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </PublicLayout>
    );
}