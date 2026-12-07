// resources/js/layouts/public-layout.tsx
import { Link } from '@inertiajs/react';
import { Search, Home, Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function PublicLayout({ children }: { children: React.ReactNode }) {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            <header className="bg-white shadow-sm sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16 items-center">
                        
                        {/* Logo */}
                        <Link href="/" className="flex items-center gap-2 z-50">
                            <Home className="text-blue-600" size={24} />
                            <span className="text-2xl font-bold text-gray-900">Rently</span>
                        </Link>
                        
                        {/* Navigation Desktop (Caché sur mobile) */}
                        <nav className="hidden md:flex items-center space-x-6">
                            <Link href="/properties" className="text-gray-600 hover:text-blue-600 font-medium flex items-center gap-2 transition">
                                <Search size={18} /> Rechercher
                            </Link>
                            <div className="flex items-center gap-3 border-l pl-6 border-gray-200">
                                <Link href="/login" className="text-gray-600 hover:text-blue-600 font-medium transition">
                                    Connexion
                                </Link>
                                <Link href="/register" className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition">
                                    Inscription
                                </Link>
                            </div>
                        </nav>

                        {/* Bouton Menu Mobile */}
                        <button 
                            className="md:hidden z-50 text-gray-600"
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                        >
                            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
                        </button>
                    </div>
                </div>

                {/* Menu Mobile Déroulant */}
                {isMenuOpen && (
                    <div className="md:hidden bg-white border-t px-4 pt-2 pb-4 space-y-2">
                        <Link href="/properties" className="block px-3 py-2 text-gray-700 font-medium hover:bg-gray-50 rounded-md">
                            Rechercher
                        </Link>
                        <Link href="/login" className="block px-3 py-2 text-gray-700 font-medium hover:bg-gray-50 rounded-md">
                            Connexion
                        </Link>
                        <Link href="/register" className="block px-3 py-2 bg-blue-600 text-white font-medium rounded-md text-center mt-2">
                            Inscription
                        </Link>
                    </div>
                )}
            </header>

            <main className="flex-1">
                {children}
            </main>

            <footer className="bg-white border-t py-6 mt-12">
                <div className="max-w-7xl mx-auto px-4 text-center text-gray-500 text-sm">
                    &copy; {new Date().getFullYear()} Rently. Tous droits réservés.
                </div>
            </footer>
        </div>
    );
}