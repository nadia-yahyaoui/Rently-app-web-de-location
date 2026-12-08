// resources/js/components/properties/contact-modal.tsx
import { useForm } from '@inertiajs/react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Send } from 'lucide-react';
import { useState } from 'react';

interface ContactModalProps {
    isOpen: boolean;
    onClose: () => void;
    ownerName: string;
    propertyTitle: string;
    propertyId: number;
}

export default function ContactModal({ isOpen, onClose, ownerName, propertyTitle, propertyId }: ContactModalProps) {
    // On utilise useForm d'Inertia pour gérer l'envoi
    const { data, setData, post, processing, errors, reset } = useForm({
        content: '',
    });

    const [isSuccess, setIsSuccess] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        
        // Envoi vers la route Laravel
        post(`/properties/${propertyId}/message`, {
            preserveScroll: true,
            onSuccess: () => {
                setIsSuccess(true);
                reset(); // Vide le champ
                setTimeout(() => {
                    setIsSuccess(false);
                    onClose();
                }, 2000); // Ferme la modale après 2 secondes
            },
        });
    };

    const initials = ownerName
        .split(' ')
        .map((n) => n[0])
        .join('')
        .toUpperCase()
        .substring(0, 2);

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="sm:max-w-[480px] p-6 gap-6 rounded-2xl border-gray-100 shadow-2xl bg-white">
                
                <DialogHeader className="flex flex-row items-center gap-4 space-y-0">
                    <div className="w-12 h-12 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-lg border border-blue-100">
                        {initials}
                    </div>
                    <div>
                        <DialogTitle className="text-lg text-gray-900 font-semibold">
                            Écrire à {ownerName}
                        </DialogTitle>
                        <DialogDescription className="text-gray-500 text-sm mt-0.5">
                            Concernant : <span className="font-medium text-blue-600">"{propertyTitle}"</span>
                        </DialogDescription>
                    </div>
                </DialogHeader>

                {isSuccess ? (
                    <div className="text-center py-10">
                        <div className="w-16 h-16 bg-green-50 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Send size={32} />
                        </div>
                        <h3 className="text-xl font-bold text-gray-900">Message envoyé !</h3>
                        <p className="text-gray-500 mt-2">Le propriétaire vous répondra bientôt.</p>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <Textarea 
                                id="content"
                                placeholder="Exemple : Bonjour, quand seriez-vous disponible pour une visite du logement ?"
                                className="min-h-[140px] resize-none bg-slate-50 border border-gray-200 focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-gray-900 placeholder:text-gray-400 rounded-xl p-4"
                                value={data.content}
                                onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setData('content', e.target.value)}
                                required
                            />
                            {/* Affichage de l'erreur si le message est trop court */}
                            {errors.content && (
                                <p className="text-red-500 text-sm mt-2">{errors.content}</p>
                            )}
                        </div>

                        <DialogFooter className="flex items-center justify-between sm:justify-between mt-2">
                            <p className="text-xs text-gray-400 hidden sm:block">
                                Réponse sous 24h en général.
                            </p>
                            
                            <div className="flex gap-2 w-full sm:w-auto">
                                <Button 
                                    type="button" 
                                    variant="ghost" 
                                    onClick={onClose} 
                                    disabled={processing}
                                    className="text-gray-500 hover:text-blue-600 hover:bg-blue-50 flex-1 sm:flex-none"
                                >
                                    Annuler
                                </Button>
                                <Button 
                                    type="submit" 
                                    className="bg-blue-600 hover:bg-blue-700 text-white flex-1 sm:flex-none shadow-sm" 
                                    disabled={processing || data.content.trim().length === 0}
                                >
                                    {processing ? 'Envoi...' : (
                                        <>
                                            <Send size={16} className="mr-2" /> Envoyer
                                        </>
                                    )}
                                </Button>
                            </div>
                        </DialogFooter>
                    </form>
                )}
            </DialogContent>
        </Dialog>
    );
}