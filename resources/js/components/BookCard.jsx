import React from 'react';
import { useForm } from '@inertiajs/react';
import { BookmarkPlus, Trash2, Loader2, BookOpen, Star } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function BookCard({ book, isSaved }) {
    const { post, delete: destroy, processing } = useForm({
        google_book_id: book.google_book_id,
        title: book.title,
        authors: book.authors,
        thumbnail: book.thumbnail,
        description: book.description,
    });

    const handleSave = () => {
        post('/books', {
            preserveScroll: true,
        });
    };

    const handleDelete = () => {
        destroy(`/books/${book.id}`, {
            preserveScroll: true,
        });
    };

    return (
        <motion.div 
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -8 }}
            className="flex flex-col glass-effect rounded-[2rem] overflow-hidden border border-white/5 hover:border-brand-purple/30 group transition-all duration-500 shadow-2xl hover:shadow-brand-purple/10"
        >
            <div className="relative h-64 w-full bg-gray-950 overflow-hidden">
                {book.thumbnail ? (
                    <motion.img 
                        src={book.thumbnail} 
                        alt={book.title} 
                        className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700"
                    />
                ) : (
                    <div className="flex flex-col items-center justify-center h-full text-gray-600">
                        <BookOpen className="h-12 w-12 mb-2 opacity-20" />
                        <span className="text-xs font-bold uppercase tracking-widest opacity-40">No Cover</span>
                    </div>
                )}
                
                {/* Visual Overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-brand-bg via-transparent to-transparent opacity-60"></div>
                
                {/* Badge */}
                <div className="absolute top-4 right-4">
                    <div className={`px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-tighter backdrop-blur-md border ${
                        isSaved ? 'bg-brand-purple/20 border-brand-purple/30 text-brand-purple' : 'bg-white/5 border-white/10 text-white/50'
                    }`}>
                        {isSaved ? 'In Library' : 'Available'}
                    </div>
                </div>
            </div>

            <div className="p-6 flex flex-col flex-grow relative -mt-8 bg-gradient-to-b from-transparent to-brand-bg pt-10">
                <div className="mb-2">
                    <h3 className="text-lg font-black text-white line-clamp-2 leading-tight group-hover:text-brand-purple transition-colors duration-300">
                        {book.title}
                    </h3>
                </div>
                
                <div className="flex items-center space-x-2 mb-4">
                    <span className="text-[11px] font-bold text-brand-blue uppercase tracking-widest">
                        {book.authors && book.authors.length > 0 ? book.authors[0] : 'Unknown'}
                    </span>
                    {book.authors && book.authors.length > 1 && (
                        <span className="text-[11px] font-medium text-gray-500">+{book.authors.length - 1} more</span>
                    )}
                </div>

                <p className="text-xs text-gray-400 line-clamp-3 mb-6 font-medium leading-relaxed">
                    {book.description || 'Dive into this literary masterpiece. A comprehensive journey awaits every reader who explores this title.'}
                </p>

                <div className="mt-auto">
                    {isSaved ? (
                        <button
                            onClick={handleDelete}
                            disabled={processing}
                            className="w-full group/btn flex items-center justify-center py-3.5 px-4 rounded-2xl text-[13px] font-black text-white/40 border border-white/5 hover:border-red-500/30 hover:text-red-400 hover:bg-red-500/5 transition-all duration-300 disabled:opacity-50"
                        >
                            {processing ? (
                                <Loader2 className="h-4 w-4 animate-spin mr-2" />
                            ) : (
                                <Trash2 className="h-4 w-4 mr-2 group-hover/btn:scale-110 transition-transform" />
                            )}
                            REMOVE
                        </button>
                    ) : (
                        <button
                            onClick={handleSave}
                            disabled={processing}
                            className="w-full group/btn relative flex items-center justify-center py-3.5 px-4 rounded-2xl text-[13px] font-black text-white overflow-hidden transition-all duration-300 disabled:opacity-50"
                        >
                            <div className="absolute inset-0 bg-gradient-to-r from-brand-purple to-brand-blue group-hover/btn:opacity-90 transition-opacity"></div>
                            <div className="relative flex items-center">
                                {processing ? (
                                    <Loader2 className="h-4 w-4 animate-spin mr-2" />
                                ) : (
                                    <BookmarkPlus className="h-4 w-4 mr-2 group-hover/btn:scale-110 transition-transform" />
                                )}
                                SAVE TO SHELF
                            </div>
                        </button>
                    )}
                </div>
            </div>
        </motion.div>
    );
}

