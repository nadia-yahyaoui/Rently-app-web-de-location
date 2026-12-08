// resources/js/pages/owner/properties/create.tsx
import { Head, useForm, Link } from '@inertiajs/react';
import { ArrowLeft, MapPin, Home, DollarSign, ListChecks, Map, Upload, X, Image as ImageIcon } from 'lucide-react';
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { useState, useRef } from 'react';
import OwnerSidebar from '@/components/layout/owner-sidebar';

// Correction de l'icône Leaflet
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
    iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

function LocationMarker({ position, setPosition }: { position: any, setPosition: any }) {
    useMapEvents({
        click(e) {
            setPosition(e.latlng);
        },
    });

    return position === null ? null : (
        <Marker 
            position={position} 
            draggable={true}
            eventHandlers={{
                dragend: (e) => {
                    setPosition(e.target.getLatLng());
                },
            }}
        />
    );
}

export default function CreateProperty() {
    const [position, setPosition] = useState({ lat: 36.8065, lng: 10.1815 });

    const { data, setData, post, processing, errors } = useForm({
        title: '',
        description: '',
        type: 'appartement',
        price: '',
        surface: '',
        max_tenants: 1,
        is_furnished: false,
        charges_water_included: false,
        charges_electricity_included: false,
        charges_wifi_included: false,
        street_address: '',
        neighborhood: '',
        city: '',
        postal_code: '',
        governorate: '',
        latitude: position.lat,
        longitude: position.lng,
        images: [] as File[],
    });

    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            const filesArray = Array.from(e.target.files);
            // On limite à 5 images maximum
            setData('images', [...data.images, ...filesArray].slice(0, 10));
        }
    };

    const removeImage = (index: number) => {
        const newImages = [...data.images];
        newImages.splice(index, 1);
        setData('images', newImages);
    };

    const handlePositionChange = (newPos: any) => {
        setPosition(newPos);
        setData((prevData) => ({
            ...prevData,
            latitude: newPos.lat,
            longitude: newPos.lng,
        }));
    };

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        post('/owner/properties');
    };

    return (
        <div className="flex min-h-screen bg-slate-50">
            <OwnerSidebar />
            <main className="flex-1 p-8">

            <Head title="Créer une annonce" />
            <div className="min-h-screen bg-slate-50 py-8">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    
                    {/* En-tête */}
                    <div className="mb-8">
                        <Link href="/owner/dashboard" className="inline-flex items-center text-gray-500 hover:text-blue-600 mb-4 font-medium transition">
                            <ArrowLeft size={18} className="mr-2" /> Retour au dashboard
                        </Link>
                        <h1 className="text-3xl font-bold text-gray-900">Publier une annonce</h1>
                        <p className="text-gray-500 mt-1">Remplissez les informations pour mettre votre bien en ligne.</p>
                    </div>

                    <form onSubmit={submit}>
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                            
                            {/* COLONNE GAUCHE : LA CARTE (Sticky) */}
                            <div className="lg:col-span-5 order-last lg:order-first">
                                <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-4 sticky top-24">
                                    <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                                        <Map size={20} className="text-blue-600" /> Localisation sur la carte
                                    </h2>
                                    <p className="text-sm text-gray-500 mb-4">
                                        Cliquez ou glissez le marqueur pour indiquer l'emplacement exact du logement.
                                    </p>
                                    
                                    <div className="h-[500px] w-full rounded-2xl overflow-hidden border border-gray-200 z-0">
                                        <MapContainer center={[position.lat, position.lng]} zoom={13} style={{ height: '100%', width: '100%' }}>
                                            <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                                            <LocationMarker position={position} setPosition={handlePositionChange} />
                                        </MapContainer>
                                    </div>

                                    <div className="mt-4 bg-blue-50 p-3 rounded-xl flex items-center gap-3">
                                        <MapPin className="text-blue-600" size={20} />
                                        <div className="text-sm">
                                            <p className="font-semibold text-blue-900">Coordonnées GPS</p>
                                            <p className="text-blue-700">{position.lat.toFixed(5)}, {position.lng.toFixed(5)}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* COLONNE DROITE : LE FORMULAIRE (Scrollable) */}
                            <div className="lg:col-span-7 space-y-6">
                                
                                {/* CARTE 1 : Informations de base */}
                                <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 md:p-8">
                                    <h2 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2 border-b pb-4">
                                        <Home size={20} className="text-blue-600" /> Informations générales
                                    </h2>
                                    
                                    <div className="space-y-4">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">Titre de l'annonce</label>
                                            <input type="text" value={data.title} onChange={e => setData('title', e.target.value)} className="w-full border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 py-3 px-4 transition-all" placeholder="Ex: Studio meublé proche centre-ville" required />
                                            {errors.title && <p className="text-red-500 text-sm mt-1">{errors.title}</p>}
                                        </div>
                                        
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                                            <textarea value={data.description} onChange={e => setData('description', e.target.value)} className="w-full border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 min-h-[120px] p-4 transition-all" placeholder="Décrivez votre logement..." required />
                                            {errors.description && <p className="text-red-500 text-sm mt-1">{errors.description}</p>}
                                        </div>
                                    </div>
                                </div>

                                {/* CARTE 2 : Détails et Prix */}
                                <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 md:p-8">
                                    <h2 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2 border-b pb-4">
                                        <DollarSign size={20} className="text-blue-600" /> Détails et tarifs
                                    </h2>
                                    
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">Type de logement</label>
                                            <select value={data.type} onChange={e => setData('type', e.target.value)} className="w-full border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 py-3 px-4 transition-all">
                                                <option value="appartement">Appartement</option>
                                                <option value="studio">Studio</option>
                                                <option value="chambre">Chambre</option>
                                                <option value="colocation">Colocation</option>
                                            </select>
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">Prix (TND/mois)</label>
                                            <input type="number" value={data.price} onChange={e => setData('price', e.target.value)} className="w-full border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 py-3 px-4 transition-all" required />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">Surface (m²)</label>
                                            <input type="number" value={data.surface} onChange={e => setData('surface', e.target.value)} className="w-full border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 py-3 px-4 transition-all" required />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">Capacité maximale</label>
                                            <input type="number" value={data.max_tenants} onChange={e => setData('max_tenants', parseInt(e.target.value))} className="w-full border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 py-3 px-4 transition-all" min="1" required />
                                        </div>
                                    </div>
                                </div>

                                {/* CARTE 3 : Charges et Équipements */}
                                <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 md:p-8">
                                    <h2 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2 border-b pb-4">
                                        <ListChecks size={20} className="text-blue-600" /> Équipements et charges
                                    </h2>
                                    
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <label className={`flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all ${data.is_furnished ? 'border-blue-600 bg-blue-50' : 'border-gray-200 hover:border-gray-300 bg-white'}`}>
                                            <input type="checkbox" checked={data.is_furnished} onChange={e => setData('is_furnished', e.target.checked)} className="w-5 h-5 rounded text-blue-600 focus:ring-blue-500 border-gray-300" />
                                            <span className="font-semibold text-gray-900">Meublé</span>
                                        </label>
                                        <label className={`flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all ${data.charges_water_included ? 'border-blue-600 bg-blue-50' : 'border-gray-200 hover:border-gray-300 bg-white'}`}>
                                            <input type="checkbox" checked={data.charges_water_included} onChange={e => setData('charges_water_included', e.target.checked)} className="w-5 h-5 rounded text-blue-600 focus:ring-blue-500 border-gray-300" />
                                            <span className="font-semibold text-gray-900">Eau incluse</span>
                                        </label>
                                        <label className={`flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all ${data.charges_electricity_included ? 'border-blue-600 bg-blue-50' : 'border-gray-200 hover:border-gray-300 bg-white'}`}>
                                            <input type="checkbox" checked={data.charges_electricity_included} onChange={e => setData('charges_electricity_included', e.target.checked)} className="w-5 h-5 rounded text-blue-600 focus:ring-blue-500 border-gray-300" />
                                            <span className="font-semibold text-gray-900">Électricité incluse</span>
                                        </label>
                                        <label className={`flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all ${data.charges_wifi_included ? 'border-blue-600 bg-blue-50' : 'border-gray-200 hover:border-gray-300 bg-white'}`}>
                                            <input type="checkbox" checked={data.charges_wifi_included} onChange={e => setData('charges_wifi_included', e.target.checked)} className="w-5 h-5 rounded text-blue-600 focus:ring-blue-500 border-gray-300" />
                                            <span className="font-semibold text-gray-900">Wifi inclus</span>
                                        </label>
                                    </div>
                                </div>

                                {/* CARTE 4 : Adresse */}
                                <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 md:p-8">
                                    <h2 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2 border-b pb-4">
                                        <MapPin size={20} className="text-blue-600" /> Adresse du bien
                                    </h2>
                                    
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div className="md:col-span-2">
                                            <label className="block text-sm font-medium text-gray-700 mb-1">Adresse complète</label>
                                            <input type="text" value={data.street_address} onChange={e => setData('street_address', e.target.value)} className="w-full border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 py-3 px-4 transition-all" placeholder="Ex: 12 Rue de la Liberté" required />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">Quartier</label>
                                            <input type="text" value={data.neighborhood} onChange={e => setData('neighborhood', e.target.value)} className="w-full border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 py-3 px-4 transition-all" required />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">Ville</label>
                                            <input type="text" value={data.city} onChange={e => setData('city', e.target.value)} className="w-full border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 py-3 px-4 transition-all" required />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">Code postal</label>
                                            <input type="text" value={data.postal_code} onChange={e => setData('postal_code', e.target.value)} className="w-full border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 py-3 px-4 transition-all" />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">Gouvernorat</label>
                                            <input type="text" value={data.governorate} onChange={e => setData('governorate', e.target.value)} className="w-full border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 py-3 px-4 transition-all" required />
                                        </div>
                                    </div>
                                </div>

                                {/* NOUVELLE CARTE : Photos */}
                                <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 md:p-8">
                                    <h2 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2 border-b pb-4">
                                        <ImageIcon size={20} className="text-blue-600" /> Photos du logement
                                    </h2>
                                    
                                    <div className="mb-4">
                                        <p className="text-sm text-gray-500 mb-4">Ajoutez entre 1 et 10 photos (la première sera la couverture).</p>
                                        
                                        {/* Bouton d'upload */}
                                        <input 
                                            type="file" 
                                            multiple 
                                            accept="image/*"
                                            ref={fileInputRef}
                                            onChange={handleImageChange}
                                            className="hidden" 
                                        />
                                        <button 
                                            type="button"
                                            onClick={() => fileInputRef.current?.click()}
                                            className="w-full border-2 border-dashed border-gray-300 hover:border-blue-500 hover:bg-blue-50 rounded-xl p-8 flex flex-col items-center justify-center gap-2 transition-colors cursor-pointer"
                                        >
                                            <Upload size={32} className="text-gray-400" />
                                            <span className="text-sm font-medium text-gray-600">Cliquez pour ajouter des photos</span>
                                            <span className="text-xs text-gray-400">JPG, PNG ou WebP (Max 5MB)</span>
                                        </button>
                                        {errors.images && <p className="text-red-500 text-sm mt-2">{errors.images}</p>}
                                    </div>

                                    {/* Prévisualisation des images */}
                                    {data.images.length > 0 && (
                                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6">
                                            {data.images.map((file, index) => (
                                                <div key={index} className="relative group aspect-square rounded-xl overflow-hidden border border-gray-200">
                                                    <img 
                                                        src={URL.createObjectURL(file)} 
                                                        alt={`Preview ${index}`} 
                                                        className="w-full h-full object-cover"
                                                    />
                                                    {index === 0 && (
                                                        <span className="absolute top-2 left-2 bg-blue-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                                                            Couverture
                                                        </span>
                                                    )}
                                                    <button 
                                                        type="button"
                                                        onClick={() => removeImage(index)}
                                                        className="absolute top-2 right-2 bg-red-500 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                                                    >
                                                        <X size={14} />
                                                    </button>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>

                                {/* BOUTON DE SOUMISSION */}
                                <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6">
                                    <button 
                                        type="submit" 
                                        disabled={processing} 
                                        className="w-full bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-bold text-lg transition shadow-md flex items-center justify-center gap-2"
                                    >
                                        {processing ? 'Publication en cours...' : 'Publier l\'annonce'}
                                    </button>
                                    <p className="text-center text-xs text-gray-500 mt-3">
                                        Votre annonce sera examinée par un administrateur avant d'être publiée.
                                    </p>
                                </div>

                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </main>
        </div>
    );
}