// resources/js/pages/owner/messages/show.tsx
import { Head, Link, useForm } from '@inertiajs/react';
import { ArrowLeft, Send, User } from 'lucide-react';
import { useRef, useEffect } from 'react';

export default function MessageShow({ contact, messages }: { contact: any, messages: any[] }) {
    const { data, setData, post, processing, reset } = useForm({ content: '' });
    const messagesEndRef = useRef<HTMLDivElement>(null);

    // Scroll automatique vers le bas
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        post(`/owner/messages/${contact.id}`, {
            onSuccess: () => reset(),
            preserveScroll: true,
        });
    };

    return (
        <>
            <Head title={`Conversation avec ${contact.name}`} />
            <div className="min-h-screen bg-slate-50 py-8">
                <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
                    
                    {/* En-tête */}
                    <div className="flex items-center gap-4 mb-6">
                        <Link href="/owner/messages" className="p-2 hover:bg-gray-200 rounded-full transition">
                            <ArrowLeft size={24} className="text-gray-600" />
                        </Link>
                        <div className="flex items-center gap-3">
                            <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold">
                                {contact.name.substring(0, 2).toUpperCase()}
                            </div>
                            <div>
                                <h1 className="text-xl font-bold text-gray-900">{contact.name}</h1>
                                <p className="text-sm text-gray-500">{contact.email}</p>
                            </div>
                        </div>
                    </div>

                    {/* Zone de messages */}
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 h-[60vh] flex flex-col overflow-hidden">
                        <div className="flex-1 overflow-y-auto p-6 space-y-4">
                            {messages.map((msg, index) => {
                                const isMe = msg.sender_id === contact.id ? false : true; // Si c'est le propriétaire qui a envoyé
                                return (
                                    <div key={index} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                                        <div className={`max-w-[75%] p-3 rounded-2xl ${isMe ? 'bg-blue-600 text-white rounded-br-sm' : 'bg-gray-100 text-gray-900 rounded-bl-sm'}`}>
                                            <p className="text-sm">{msg.content}</p>
                                            <p className={`text-[10px] mt-1 ${isMe ? 'text-blue-200 text-right' : 'text-gray-500 text-left'}`}>
                                                {new Date(msg.created_at).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                                            </p>
                                        </div>
                                    </div>
                                );
                            })}
                            <div ref={messagesEndRef} />
                        </div>

                        {/* Zone de saisie */}
                        <div className="p-4 border-t border-gray-100 bg-white">
                            <form onSubmit={submit} className="flex gap-2">
                                <input
                                    type="text"
                                    value={data.content}
                                    onChange={(e) => setData('content', e.target.value)}
                                    placeholder="Écrivez votre réponse..."
                                    className="flex-1 border-gray-300 rounded-xl focus:border-blue-500 focus:ring-blue-500 py-3 px-4"
                                    required
                                />
                                <button 
                                    type="submit" 
                                    disabled={processing || !data.content.trim()}
                                    className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl font-medium transition disabled:opacity-50 flex items-center gap-2"
                                >
                                    <Send size={18} /> Envoyer
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}