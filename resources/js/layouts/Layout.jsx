import React from 'react';
import { Link, usePage } from '@inertiajs/react';
import { BookMarked, LogOut, Home, Library } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Layout({ children }) {
    const { auth } = usePage().props;

    return (
        <div className="min-h-screen bg-brand-bg text-foreground font-sans selection:bg-brand-purple/30 selection:text-brand-purple">
            {/* Background Decorative Glows */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-brand-purple/10 blur-[120px] rounded-full"></div>
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-brand-blue/10 blur-[120px] rounded-full"></div>
            </div>

            <nav className="sticky top-0 z-50 glass-effect border-b border-white/5">
                <div className="container-tight flex h-16 items-center justify-between">
                    <div className="flex items-center space-x-3 shrink-0">
                        <motion.div 
                            whileHover={{ rotate: 10 }}
                            className="bg-gradient-to-br from-brand-purple to-brand-blue p-2 rounded-xl shadow-lg shadow-brand-purple/20"
                        >
                            <BookMarked className="h-6 w-6 text-white" />
                        </motion.div>
                        <span className="text-2xl font-black tracking-tighter hidden xs:block">
                            <span className="bg-gradient-to-r from-white via-white to-brand-purple bg-clip-text text-transparent">
                                Smart Shelf
                            </span>
                        </span>
                    </div>

                    <div className="flex items-center gap-2 sm:gap-8">
                        <div className="flex items-center gap-1 sm:gap-4">
                            <Link 
                                href="/dashboard" 
                                className="group relative px-3 sm:px-4 py-2 flex items-center text-sm font-semibold text-gray-300 hover:text-white transition-all whitespace-nowrap"
                            >
                                <Home className="h-4 w-4 mr-2 group-hover:text-brand-purple transition-colors shrink-0" />
                                <span className="hidden sm:inline">Dashboard</span>
                                {usePage().url === '/dashboard' && (
                                    <motion.div 
                                        layoutId="nav-active"
                                        className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-brand-purple to-brand-blue rounded-full"
                                    />
                                )}
                            </Link>
                        </div>
                        
                        {auth.user ? (
                            <div className="flex items-center gap-3 sm:gap-4 pl-3 sm:pl-4 border-l border-white/10 shrink-0">
                                <div className="hidden lg:block text-right">
                                    <p className="text-[10px] text-gray-500 font-black uppercase tracking-widest leading-none mb-1">Welcome back,</p>
                                    <p className="text-sm font-bold text-white leading-none">{auth.user.name}</p>
                                </div>
                                <Link 
                                    href="/logout" 
                                    method="post" 
                                    as="button"
                                    className="flex items-center px-4 sm:px-5 py-2 sm:py-2.5 text-xs sm:text-sm font-bold text-white bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 hover:border-white/20 active:scale-95 transition-all whitespace-nowrap"
                                >
                                    <LogOut className="h-4 w-4 sm:mr-2 text-brand-purple shrink-0" />
                                    <span className="hidden sm:inline">Logout</span>
                                </Link>
                            </div>
                        ) : (
                            <Link 
                                href="/login" 
                                className="px-5 sm:px-6 py-2.5 rounded-xl bg-gradient-to-r from-brand-purple to-brand-blue text-xs sm:text-sm font-bold text-white hover:shadow-lg hover:shadow-brand-purple/25 active:scale-95 transition-all text-center min-w-[80px] sm:min-w-[100px] whitespace-nowrap"
                            >
                                Login
                            </Link>
                        )}
                    </div>
                </div>
            </nav>

            <main className="relative py-8 sm:py-10 md:py-12">
                <div className="container-tight">
                    {children}
                </div>
            </main>
        </div>
    );
}
