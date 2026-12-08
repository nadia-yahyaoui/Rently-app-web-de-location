// resources/js/pages/owner/properties/edit.tsx
import { Head, useForm, Link } from '@inertiajs/react';
import { ArrowLeft, MapPin, Home, DollarSign, ListChecks, Map, Image as ImageIcon, X } from 'lucide-react';
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { useState, useRef } from 'react';

// ... (gardez la correction de l'icône Leaflet et le composant LocationMarker identiques)

export default function EditProperty({ property }: { property: any }) { // 👈 On reçoit les données
    const [position, setPosition] = useState({ lat: property.latitude, lng: property.longitude }); // 👈 Pré-rempli

    // 👇 On pré-remplit le formulaire avec les données existantes
    const { data, setData, post, processing, errors } = useForm({
        title: property.title,
        description: property.description,
        type: property.type,
        price: property.price,
        surface: property.surface,
        max_tenants: property.max_tenants,
        is_furnished: property.is_furnished,
        charges_water_included: property.charges_water_included,
        charges_electricity_included: property.charges_electricity_included,
        charges_wifi_included: property.charges_wifi_included,
        street_address: property.street_address,
        neighborhood: property.neighborhood,
        city: property.city,
        postal_code: property.postal_code,
        governorate: property.governorate,
        latitude: position.lat,
        longitude: position.lng,
        images: [] as File[], // 👈 Vide par défaut (nouvelles images)
        _method: 'put', // 👈 IMPORTANT : Laravel a besoin de ça pour la méthode PUT
    });

    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            const filesArray = Array.from(e.target.files);
            setData('images', [...data.images, ...filesArray].slice(0, 5));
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
        // 👇 On utilise post() avec _method: 'put' pour envoyer les fichiers ET la méthode PUT
        post(`/owner/properties/${property.id}`); 
    };

    return (
        <>
            <Head title="Modifier l'annonce" />
            <div className="min-h-screen bg-slate-50 py-8">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    
                    {/* En-tête */}
                    <div className="mb-8">
                        <Link href="/owner/dashboard" className="inline-flex items-center text-gray-500 hover:text-blue-600 mb-4 font-medium transition">
                            <ArrowLeft size={18} className="mr-2" /> Retour au dashboard
                        </Link>
                        <h1 className="text-3xl font-bold text-gray-900">Modifier l'annonce</h1>
                        <p className="text-gray-500 mt-1">Mettez à jour les informations de votre bien.</p>
                    </div>

                    {/* ⚠️ Message d'avertissement */}
                    <div className="mb-6 bg-yellow-50 border border-yellow-200 text-yellow-800 p-4 rounded-xl flex items-center gap-3">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"></path><path d="M12 9v4"></path><path d="M12 17h.01"></path></svg>
                        <p className="text-sm font-medium">Toute modification repassera votre annonce en "En attente" de validation par un administrateur.</p>
                    </div>

                    <form onSubmit={submit} encType="multipart/form-data">
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                            
                            {/* ... (Le reste du formulaire est identique à create.tsx) ... */}
                            
                            {/* 👇 Section Images : on affiche les anciennes + les nouvelles */}
                            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 md:p-8">
                                <h2 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2 border-b pb-4">
                                    <ImageIcon size={20} className="text-blue-600" /> Photos du logement
                                </h2>
                                
                                {/* Affichage des images existantes */}
                                {property.images.length > 0 && (
                                    <div className="mb-6">
                                        <p className="text-sm font-medium text-gray-700 mb-2">Photos actuelles :</p>
                                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                                            {property.images.map((img: any, index: number) => (
                                                <div key={index} className="relative aspect-square rounded-xl overflow-hidden border border-gray-200">
                                                    <img src={img.image_path} alt="" className="w-full h-full object-cover" />
                                                    {index === 0 && (
                                                        <span className="absolute top-2 left-2 bg-blue-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">Couverture</span>
                                                    )}
                                                </div>
                                            ))}
                                        </div>
                                        <p className="text-xs text-gray-500 mt-2">Si vous ajoutez de nouvelles photos, elles remplaceront les anciennes.</p>
                                    </div>
                                )}

                                <div className="mb-4">
                                    <p className="text-sm text-gray-500 mb-4">Ajoutez de nouvelles photos (max 5).</p>
                                    <input type="file" multiple accept="image/*" ref={fileInputRef} onChange={handleImageChange} className="hidden" />
                                    <button 
                                        type="button"
                                        onClick={() => fileInputRef.current?.click()}
                                        className="w-full border-2 border-dashed border-gray-300 hover:border-blue-500 hover:bg-blue-50 rounded-xl p-8 flex flex-col items-center justify-center gap-2 transition-colors cursor-pointer"
                                    >
                                        <ImageIcon size={32} className="text-gray-400" />
                                        <span className="text-sm font-medium text-gray-600">Cliquez pour ajouter des photos</span>
                                    </button>
                                    {errors.images && <p className="text-red-500 text-sm mt-2">{errors.images}</p>}
                                </div>

                                {/* Prévisualisation des nouvelles images */}
                                {data.images.length > 0 && (
                                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6">
                                        {data.images.map((file, index) => (
                                            <div key={index} className="relative group aspect-square rounded-xl overflow-hidden border border-gray-200">
                                                <img src={URL.createObjectURL(file)} alt="" className="w-full h-full object-cover" />
                                                <button type="button" onClick={() => removeImage(index)} className="absolute top-2 right-2 bg-red-500 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                                                    <X size={14} />
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>

                            {/* Bouton de soumission */}
                            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6">
                                <button type="submit" disabled={processing} className="w-full bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-bold text-lg transition shadow-md flex items-center justify-center gap-2">
                                    {processing ? 'Enregistrement...' : 'Enregistrer les modifications'}
                                </button>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </>
    );
}