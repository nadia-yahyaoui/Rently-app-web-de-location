// resources/js/pages/properties/show.tsx
import { Head, Link, usePage, router } from '@inertiajs/react';
import PublicLayout from '@/layouts/public-layout';
import { MapPin, Bed, Maximize, Droplets, Zap, Wifi, ArrowLeft, User, Phone, CheckCircle2, Calendar, Mail, Heart } from 'lucide-react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { useState } from 'react';

import ContactModal from '@/components/properties/contact-modal';

// 👇 Imports pour la Lightbox
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import Thumbnails from "yet-another-react-lightbox/plugins/thumbnails";
import "yet-another-react-lightbox/plugins/thumbnails.css";

// Correction du bug d'icône Leaflet avec React
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
    iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// 👇 On ajoute isFavorite dans les props
export default function PropertyShow({ property, isFavorite: initialIsFavorite }: { property: any, isFavorite: boolean }) {
    const [mainImage, setMainImage] = useState(
        property.images[0]?.image_path || 'https://via.placeholder.com/800x400'
    );
    const [open, setOpen] = useState(false);
    const [index, setIndex] = useState(0);
    const [isContactModalOpen, setIsContactModalOpen] = useState(false);
    const [isFavorite, setIsFavorite] = useState(initialIsFavorite); // 👈 État local

    const { auth } = usePage<{ auth: { user: any } }>().props;
    const isAuthenticated = !!auth?.user;
    const isTenant = auth?.user?.role === 'tenant';

    const toggleFavorite = () => {
        router.post(`/properties/${property.id}/favorite`, {}, {
            preserveScroll: true,
            onSuccess: () => setIsFavorite(!isFavorite)
        });
    };

    return (
        <PublicLayout>
            <Head title={property.title} />
            
            {/* Fond de page coloré */}
            <div className="bg-slate-50 min-h-screen pb-24 lg:pb-12">
                
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
                    <Link href="/properties" className="inline-flex items-center text-gray-500 hover:text-blue-600 mb-6 font-medium transition">
                        <ArrowLeft size={18} className="mr-2" /> Retour aux annonces
                    </Link>

                    {/* --- GRILLE PRINCIPALE --- */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                        
                        {/* COLONNE GAUCHE (8/12) */}
                        <div className="lg:col-span-8 space-y-6">
                            
                            {/* Image Principale (Card flottante) */}
                            <div className="bg-white p-3 rounded-3xl shadow-sm border border-gray-100">
                                <div 
                                    className="h-[350px] sm:h-[500px] w-full rounded-2xl overflow-hidden relative cursor-zoom-in group"
                                    onClick={() => { setIndex(0); setOpen(true); }}
                                >
                                    <img 
                                        src={mainImage} 
                                        alt={property.title} 
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                                    />
                                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-4 py-1.5 rounded-full text-sm font-bold text-blue-600 capitalize shadow-sm">
                                        {property.type}
                                    </div>
                                </div>
                                
                                {/* Miniatures */}
                                {property.images.length > 1 && (
                                    <div className="flex gap-3 mt-3 overflow-x-auto p-1">
                                        {property.images.map((img: any, i: number) => (
                                            <button 
                                                key={i}
                                                onClick={() => setMainImage(img.image_path)}
                                                className={`flex-shrink-0 w-20 h-20 rounded-xl overflow-hidden transition-all ${
                                                    mainImage === img.image_path ? 'ring-2 ring-blue-600 ring-offset-2' : 'opacity-60 hover:opacity-100'
                                                }`}
                                            >
                                                <img src={img.image_path} alt={`Vue ${i + 1}`} className="w-full h-full object-cover" />
                                            </button>
                                        ))}
                                    </div>
                                )}
                            </div>

                            {/* Titre & Adresse */}
                            <div className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-gray-100">
                                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                                    <div>
                                        <div className="flex items-center gap-3">
                                            <h1 className="text-2xl md:text-3xl font-bold text-gray-900">{property.title}</h1>
                                            
                                            {/* 👇 BOUTON FAVORI (uniquement pour les locataires) */}
                                            {isAuthenticated && isTenant && (
                                                <button 
                                                    onClick={toggleFavorite}
                                                    className={`p-2 rounded-full transition-colors ${isFavorite ? 'bg-red-50 text-red-500' : 'bg-gray-50 text-gray-400 hover:text-red-500 hover:bg-red-50'}`}
                                                    title={isFavorite ? "Retirer des favoris" : "Ajouter aux favoris"}
                                                >
                                                    <Heart size={24} fill={isFavorite ? "currentColor" : "none"} />
                                                </button>
                                            )}
                                        </div>
                                        <p className="text-gray-500 mt-2 flex items-center gap-2">
                                            <MapPin size={18} className="text-blue-500" /> 
                                            {property.street_address}, {property.neighborhood && `${property.neighborhood}, `}{property.city}
                                        </p>
                                    </div>
                                    
                                    <div className="flex items-center gap-2 bg-gray-50 px-4 py-2 rounded-xl text-gray-600 font-medium text-sm border border-gray-100">
                                        <Calendar size={16} className="text-gray-400" /> 
                                        Publié le {new Date(property.created_at).toLocaleDateString('fr-FR', {
                                            day: 'numeric',
                                            month: 'long',
                                            year: 'numeric'
                                        })}
                                    </div>
                                </div>
                            </div>

                            {/* Grille de caractéristiques */}
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                                <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center text-center">
                                    <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mb-3">
                                        <Bed size={24} />
                                    </div>
                                    <p className="text-sm text-gray-500">Capacité</p>
                                    <p className="font-bold text-gray-900">{property.max_tenants} pers.</p>
                                </div>
                                <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center text-center">
                                    <div className="w-12 h-12 bg-green-50 text-green-600 rounded-full flex items-center justify-center mb-3">
                                        <Maximize size={24} />
                                    </div>
                                    <p className="text-sm text-gray-500">Surface</p>
                                    <p className="font-bold text-gray-900">{property.surface} m²</p>
                                </div>
                                <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center text-center">
                                    <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-3 ${property.is_furnished ? 'bg-indigo-50 text-indigo-600' : 'bg-gray-100 text-gray-400'}`}>
                                        <CheckCircle2 size={24} />
                                    </div>
                                    <p className="text-sm text-gray-500">Meublé</p>
                                    <p className="font-bold text-gray-900">{property.is_furnished ? 'Oui' : 'Non'}</p>
                                </div>
                            </div>

                            {/* Description */}
                            <div className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-gray-100">
                                <h2 className="text-xl font-bold text-gray-900 mb-4">Description</h2>
                                <p className="text-gray-600 leading-relaxed whitespace-pre-line">{property.description}</p>
                            </div>

                            {/* Carte */}
                            <div className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-gray-100">
                                <h2 className="text-xl font-bold text-gray-900 mb-4">Localisation</h2>
                                <div className="h-80 w-full rounded-2xl overflow-hidden border border-gray-100">
                                    <MapContainer center={[property.latitude, property.longitude]} zoom={15} style={{ height: '100%', width: '100%' }}>
                                        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                                        <Marker position={[property.latitude, property.longitude]}>
                                            <Popup>{property.title}</Popup>
                                        </Marker>
                                    </MapContainer>
                                </div>
                            </div>
                        </div>

                        {/* COLONNE DROITE (4/12) - Cartes Séparées */}
                        <div className="lg:col-span-4 space-y-6">
                            
                            {/* 1. CARTE PRIX ET CHARGES */}
                            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 md:p-8">
                                <h3 className="text-lg font-bold text-gray-900 mb-4">Détails du loyer</h3>
                                
                                <div className="flex justify-between items-center mb-6">
                                    <span className="text-gray-500">Loyer mensuel</span>
                                    <span className="text-3xl font-bold text-blue-600">
                                        {property.price} <span className="text-base text-gray-500 font-normal">TND</span>
                                    </span>
                                </div>

                                <h4 className="text-sm font-semibold text-gray-900 uppercase tracking-wide mb-4 border-t border-gray-100 pt-4">
                                    Charges
                                </h4>
                                <div className="space-y-3">
                                    <div className="flex items-center justify-between">
                                        <span className="flex items-center gap-2 text-gray-600"><Droplets size={18}/> Eau</span>
                                        <span className={`text-sm font-semibold ${property.charges_water_included ? 'text-green-600' : 'text-gray-400'}`}>
                                            {property.charges_water_included ? 'Incluse' : 'Non incluse'}
                                        </span>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <span className="flex items-center gap-2 text-gray-600"><Zap size={18}/> Électricité</span>
                                        <span className={`text-sm font-semibold ${property.charges_electricity_included ? 'text-green-600' : 'text-gray-400'}`}>
                                            {property.charges_electricity_included ? 'Incluse' : 'Non incluse'}
                                        </span>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <span className="flex items-center gap-2 text-gray-600"><Wifi size={18}/> Wifi</span>
                                        <span className={`text-sm font-semibold ${property.charges_wifi_included ? 'text-green-600' : 'text-gray-400'}`}>
                                            {property.charges_wifi_included ? 'Inclus' : 'Non inclus'}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {/* 2. CARTE CONTACT PROPRIÉTAIRE */}
                            <div className="bg-white rounded-3xl shadow-lg border border-gray-100 p-6 md:p-8 sticky top-24">
                                <h3 className="text-lg font-bold text-gray-900 mb-6">Contacter le propriétaire</h3>
                                
                                <div className="flex items-center gap-4 mb-6">
                                    <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center">
                                        <User className="text-blue-600" size={32} />
                                    </div>
                                    <div>
                                        <p className="font-bold text-lg text-gray-900">{property.owner.name}</p>
                                        <p className="text-sm text-gray-500">Propriétaire vérifié</p>
                                    </div>
                                </div>

                                {/* 👇 NOUVELLES INFOS : Téléphone & Email */}
                                <div className="space-y-3 mb-6 bg-gray-50 p-4 rounded-xl">
                                    {property.owner.phone && (
                                        <div className="flex items-center gap-3 text-gray-700">
                                            <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-sm">
                                                <Phone size={16} className="text-blue-600" />
                                            </div>
                                            <a href={`tel:${property.owner.phone}`} className="font-medium hover:text-blue-600 transition">
                                                {property.owner.phone}
                                            </a>
                                        </div>
                                    )}
                                    
                                    {property.owner.email && (
                                        <div className="flex items-center gap-3 text-gray-700">
                                            <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-sm">
                                                <Mail size={16} className="text-blue-600" />
                                            </div>
                                            <a href={`mailto:${property.owner.email}`} className="font-medium hover:text-blue-600 transition break-all">
                                                {property.owner.email}
                                            </a>
                                        </div>
                                    )}
                                </div>

                                {isAuthenticated ? (
                                    <button 
                                        onClick={() => setIsContactModalOpen(true)}
                                        className="w-full bg-blue-600 hover:bg-blue-700 text-white px-6 py-4 rounded-xl font-bold transition shadow-md flex items-center justify-center gap-2"
                                    >
                                        <Phone size={20} /> Écrire un message
                                    </button>
                                ) : (
                                    <Link 
                                        href="/login"
                                        className="w-full bg-blue-600 hover:bg-blue-700 text-white px-6 py-4 rounded-xl font-bold transition shadow-md flex items-center justify-center gap-2"
                                    >
                                        <User size={20} /> Connectez-vous pour contacter
                                    </Link>
                                )}
                                
                                <p className="text-center text-xs text-gray-400 mt-4 leading-relaxed">
                                    En cliquant, vous pourrez discuter directement avec le propriétaire.
                                </p>
                            </div>

                        </div>
                    </div>
                </div>
            </div>

            {/* Lightbox */}
            <Lightbox
                open={open}
                close={() => setOpen(false)}
                index={index}
                slides={property.images.map((img: any) => ({ src: img.image_path }))}
                plugins={[Zoom, Thumbnails]}
                zoom={{ maxZoomPixelRatio: 3, scrollToZoom: true }}
                thumbnails={{ position: "bottom", width: 120, height: 80, border: 2, borderRadius: 4, padding: 4, gap: 12 }}
                animation={{ fade: 250, swipe: 300 }}
            />
            {/* la modale message */}
            <ContactModal 
                isOpen={isContactModalOpen}
                onClose={() => setIsContactModalOpen(false)}
                ownerName={property.owner.name}
                propertyTitle={property.title}
                propertyId={property.id}
            />
        </PublicLayout>
    );
}