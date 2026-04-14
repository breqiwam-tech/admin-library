import React, { useState } from 'react';
import { Head } from '@inertiajs/react';
import Layout from '../layouts/Layout';
import BookCard from '../components/BookCard';
import { Search, Loader2, BookOpen, Library, Sparkles } from 'lucide-react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';

export default function Dashboard({ books }) {
    const [activeTab, setActiveTab] = useState('library');
    const [searchQuery, setSearchQuery] = useState('');
    const [searchResults, setSearchResults] = useState([]);
    const [isSearching, setIsSearching] = useState(false);
    const [hasSearched, setHasSearched] = useState(false);

    const handleSearch = async (e) => {
        e.preventDefault();
        if (!searchQuery.trim()) return;

        setIsSearching(true);
        setHasSearched(true);
        setActiveTab('search');

        try {
            const response = await axios.get('/books/search', {
                params: { q: searchQuery }
            });
            setSearchResults(response.data);
        } catch (error) {
            console.error('Error fetching books:', error);
        } finally {
            setIsSearching(false);
        }
    };

    return (
        <Layout>
            <Head title="Smart Shelf | Digital Library" />
            
            {/* Header Section */}
            <motion.div 
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 lg:gap-8 mb-16"
            >
                <div className="flex flex-col gap-4 max-w-2xl">
                    <div className="flex items-center gap-2">
                        <div className="h-1 w-12 bg-brand-purple rounded-full"></div>
                        <span className="text-[10px] font-black uppercase tracking-[0.34em] text-brand-purple leading-none">Premium Experience</span>
                    </div>
                    <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-[0.9] sm:leading-none">
                        <span className="bg-gradient-to-r from-white via-white to-brand-purple/40 bg-clip-text text-transparent italic">Your</span><br/>
                        <span className="bg-gradient-to-r from-white via-white to-brand-purple bg-clip-text text-transparent">Smart Shelf</span>
                    </h1>
                    <p className="text-sm sm:text-base text-gray-400 font-medium leading-relaxed max-w-lg">
                        Curate your personal collection of literary treasures with our intelligent high-end library system.
                    </p>
                </div>

                {/* Pill Search Bar */}
                <div className="w-full lg:max-w-md shrink-0">
                    <form onSubmit={handleSearch} className="group relative">
                        <div className="absolute inset-y-0 left-6 flex items-center pointer-events-none">
                            <Search className={`h-5 w-5 transition-colors duration-300 ${isSearching ? 'text-brand-purple animate-pulse' : 'text-gray-500 group-focus-within:text-brand-purple'}`} />
                        </div>
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Discover masterpiece..."
                            className="block w-full pl-14 pr-32 py-5 glass-effect rounded-full text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-brand-purple/50 focus:border-brand-purple/50 transition-all duration-500 purple-glow-focus text-sm font-semibold"
                        />
                        <button
                            type="submit"
                            disabled={isSearching || !searchQuery.trim()}
                            className="absolute right-2.5 inset-y-2.5 flex items-center justify-center px-6 sm:px-8 rounded-full text-xs font-black text-white bg-gradient-to-r from-brand-purple to-brand-blue hover:shadow-lg hover:shadow-brand-purple/30 active:scale-95 disabled:opacity-50 transition-all uppercase tracking-widest"
                        >
                            {isSearching ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Explore'}
                        </button>
                    </form>
                </div>
            </motion.div>

            {/* Tabs Navigation */}
            <div className="relative mb-12">
                <div className="flex gap-8 sm:gap-12 overflow-x-auto pb-4 no-scrollbar scroll-smooth">
                    {['library', 'search'].map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`pb-4 text-xs sm:text-sm font-black uppercase tracking-[0.2em] transition-all duration-300 relative whitespace-nowrap shrink-0 ${
                                activeTab === tab ? 'text-white' : 'text-gray-500 hover:text-gray-300'
                            }`}
                        >
                            <div className="flex items-center">
                                {tab === 'library' ? <Library className="h-4 w-4 mr-2.5" /> : <BookOpen className="h-4 w-4 mr-2.5" />}
                                {tab === 'library' ? 'My Library' : 'Search Results'}
                            </div>
                            {activeTab === tab && (
                                <motion.div 
                                    layoutId="activeTab"
                                    className="absolute bottom-[-1px] left-0 right-0 h-[3px] bg-gradient-to-r from-brand-purple to-brand-blue rounded-full shadow-[0_0_10px_rgba(168,85,247,0.5)]"
                                />
                            )}
                        </button>
                    ))}
                </div>
                <div className="absolute bottom-4 left-0 right-0 h-[1px] bg-white/5 -z-10 translate-y-[1px]"></div>
            </div>

            {/* Content Area */}
            <div className="min-h-[50vh]">
                <AnimatePresence mode="wait">
                    {activeTab === 'library' && (
                        <motion.div 
                            key="library"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 20 }}
                            transition={{ duration: 0.4, ease: "easeOut" }}
                        >
                            {books.length === 0 ? (
                                <motion.div 
                                    initial={{ scale: 0.95 }}
                                    animate={{ scale: 1 }}
                                    className="text-center py-20 sm:py-32 px-6 glass-effect rounded-[2.5rem] sm:rounded-[3.5rem] border-dashed border-white/10"
                                >
                                    <div className="bg-white/5 w-16 sm:w-20 h-16 sm:h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                                        <Library className="h-8 sm:h-10 w-8 sm:w-10 text-gray-600" />
                                    </div>
                                    <h3 className="text-lg sm:text-xl font-black text-white mb-3 uppercase tracking-[0.2em]">Your Shelf is Empty</h3>
                                    <p className="text-sm sm:text-base text-gray-500 max-w-sm mx-auto font-medium leading-relaxed">
                                        The most beautiful libraries start with a single book. Start exploring to fill your shelf.
                                    </p>
                                </motion.div>
                            ) : (
                                <div className="grid grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-6 sm:gap-8">
                                    {books.map((book) => (
                                        <BookCard key={book.id} book={book} isSaved={true} />
                                    ))}
                                </div>
                            )}
                        </motion.div>
                    )}

                    {activeTab === 'search' && (
                        <motion.div 
                            key="search"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.4, ease: "easeOut" }}
                        >
                            {isSearching ? (
                                <div className="flex flex-col items-center justify-center py-32 gap-6">
                                    <div className="relative">
                                        <div className="absolute inset-0 bg-brand-purple/20 blur-2xl rounded-full"></div>
                                        <Loader2 className="h-16 w-16 text-brand-purple animate-spin relative" />
                                    </div>
                                    <p className="text-brand-purple font-black text-[10px] uppercase tracking-[0.4em] animate-pulse">Scanning universe</p>
                                </div>
                            ) : hasSearched && searchResults.length === 0 ? (
                                <div className="text-center py-20 sm:py-32 px-6 glass-effect rounded-[2.5rem] sm:rounded-[3.5rem]">
                                    <BookOpen className="mx-auto h-16 w-16 text-gray-700 mb-6 opacity-20" />
                                    <h3 className="text-lg sm:text-xl font-black text-white mb-2 uppercase tracking-[0.2em]">No Matches Found</h3>
                                    <p className="text-sm sm:text-base text-gray-500 font-medium italic">
                                        "Not all who wander are lost, but this book might be."
                                    </p>
                                </div>
                            ) : searchResults.length > 0 ? (
                                <div className="grid grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-6 sm:gap-8">
                                    {searchResults.map((book) => {
                                        const isSaved = books.some(b => b.google_book_id === book.google_book_id);
                                        return (
                                            <BookCard key={book.google_book_id} book={book} isSaved={isSaved} />
                                        );
                                    })}
                                </div>
                            ) : (
                                <div className="text-center py-32 group">
                                    <Sparkles className="mx-auto h-12 w-12 text-brand-purple mb-4 transition-transform duration-500 group-hover:scale-125" />
                                    <p className="text-gray-500 font-black text-[10px] uppercase tracking-[0.34em]">Enter keywords to start discovery</p>
                                </div>
                            )}
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </Layout>
    );
}
