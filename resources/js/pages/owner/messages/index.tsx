// resources/js/pages/owner/messages/index.tsx
import { Head, Link } from '@inertiajs/react';
import { MessageSquare, User, ArrowRight } from 'lucide-react';
import OwnerSidebar from '@/components/layout/owner-sidebar';

interface Conversation {
    user: { id: number; name: string; email: string };
    last_message: string;
    last_message_date: string;
    unread_count: number;
}

export default function MessagesIndex({ conversations }: { conversations: Conversation[] }) {
    return (
        <div className="flex min-h-screen bg-slate-50">
            <OwnerSidebar />
            <main className="flex-1 p-8">

            <Head title="Mes Messages" />
            <div className="min-h-screen bg-slate-50 py-8">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h1 className="text-3xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                        <MessageSquare size={28} className="text-blue-600" /> Mes Messages
                    </h1>

                    {conversations.length > 0 ? (
                        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 divide-y divide-gray-100 overflow-hidden">
                            {conversations.map((conv, index) => (
                                <Link 
                                    key={index} 
                                    href={`/owner/messages/${conv.user.id}`}
                                    className="flex items-center justify-between p-6 hover:bg-gray-50 transition"
                                >
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center font-bold text-lg">
                                            {conv.user.name.substring(0, 2).toUpperCase()}
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-gray-900">{conv.user.name}</h3>
                                            <p className="text-sm text-gray-500 truncate max-w-md">{conv.last_message}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <div className="text-right">
                                            <p className="text-xs text-gray-400">{conv.last_message_date}</p>
                                            {conv.unread_count > 0 && (
                                                <span className="inline-block mt-1 bg-blue-600 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                                                    {conv.unread_count} nouveau
                                                </span>
                                            )}
                                        </div>
                                        <ArrowRight className="text-gray-400" size={20} />
                                    </div>
                                </Link>
                            ))}
                        </div>
                    ) : (
                        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-12 text-center">
                            <MessageSquare size={48} className="mx-auto text-gray-300 mb-4" />
                            <h3 className="text-lg font-semibold text-gray-900">Aucun message</h3>
                            <p className="text-gray-500 mt-1">Vous n'avez pas encore reçu de message.</p>
                        </div>
                    )}
                </div>
            </div>
        </main>
        </div>
    );
}