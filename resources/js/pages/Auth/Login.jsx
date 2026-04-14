import React from 'react';
import { useForm, Head, Link } from '@inertiajs/react';
import { BookMarked, ArrowRight, Loader2, Mail, Lock } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Login() {
    const { data, setData, post, processing, errors } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const submit = (e) => {
        e.preventDefault();
        post('/login');
    };

    return (
        <div className="min-h-screen bg-brand-bg flex flex-col justify-center py-6 sm:py-12 px-4 sm:px-6 lg:px-8 font-sans relative overflow-hidden">
            <Head title="Login | Smart Shelf" />

            {/* Background Decorative Glows - Optimized to prevent overflow */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-[-20%] left-[-10%] w-[100%] sm:w-[60%] h-[60%] bg-brand-purple/10 blur-[100px] sm:blur-[150px] rounded-full"></div>
                <div className="absolute bottom-[-20%] right-[-10%] w-[100%] sm:w-[60%] h-[60%] bg-brand-blue/10 blur-[100px] sm:blur-[150px] rounded-full"></div>
            </div>

            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="w-full max-w-md mx-auto relative z-10"
            >
                <div className="flex flex-col items-center gap-6 mb-8">
                    <motion.div 
                        whileHover={{ scale: 1.05, rotate: 5 }}
                        className="bg-gradient-to-br from-brand-purple to-brand-blue p-4 rounded-[1.5rem] shadow-2xl shadow-brand-purple/20"
                    >
                        <BookMarked className="h-10 w-10 text-white" />
                    </motion.div>
                    <div className="text-center space-y-2">
                        <h2 className="text-4xl font-black tracking-tighter text-white">
                            <span className="bg-gradient-to-r from-white via-white to-brand-purple bg-clip-text text-transparent">
                                Welcome Back
                            </span>
                        </h2>
                        <p className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">
                            High-End Digital Library System
                        </p>
                    </div>
                </div>

                <div className="glass-effect p-1 rounded-[2.5rem] overflow-hidden shadow-2xl">
                    <div className="bg-brand-bg/40 py-10 px-6 sm:px-10 rounded-[2.4rem]">
                        <form className="flex flex-col gap-6" onSubmit={submit}>
                            <div className="flex flex-col gap-2">
                                <label className="block text-xs font-black text-brand-purple uppercase tracking-widest ml-1">
                                    Email Address
                                </label>
                                <div className="relative group">
                                    <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                                        <Mail className="h-4 w-4 text-gray-500 group-focus-within:text-brand-purple transition-colors" />
                                    </div>
                                    <input
                                        type="email"
                                        required
                                        placeholder="name@example.com"
                                        className="block w-full pl-12 pr-4 py-4 bg-white/5 border border-white/10 rounded-2xl text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-brand-purple/50 focus:border-brand-purple/50 transition-all purple-glow-focus font-semibold text-sm"
                                        value={data.email}
                                        onChange={(e) => setData('email', e.target.value)}
                                    />
                                </div>
                                {errors.email && (
                                    <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-xs font-bold text-red-400 ml-1 mt-1">
                                        {errors.email}
                                    </motion.p>
                                )}
                            </div>

                            <div className="flex flex-col gap-2">
                                <label className="block text-xs font-black text-brand-purple uppercase tracking-widest ml-1">
                                    Password
                                </label>
                                <div className="relative group">
                                    <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                                        <Lock className="h-4 w-4 text-gray-500 group-focus-within:text-brand-purple transition-colors" />
                                    </div>
                                    <input
                                        type="password"
                                        required
                                        placeholder="••••••••"
                                        className="block w-full pl-12 pr-4 py-4 bg-white/5 border border-white/10 rounded-2xl text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-brand-purple/50 focus:border-brand-purple/50 transition-all purple-glow-focus font-semibold text-sm"
                                        value={data.password}
                                        onChange={(e) => setData('password', e.target.value)}
                                    />
                                </div>
                                {errors.password && (
                                    <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-xs font-bold text-red-400 ml-1 mt-1">
                                        {errors.password}
                                    </motion.p>
                                )}
                            </div>

                            <div className="flex items-center gap-2 py-1 ml-1">
                                <input
                                    id="remember_me"
                                    type="checkbox"
                                    className="h-4 w-4 bg-white/5 border-white/10 rounded text-brand-purple focus:ring-brand-purple focus:ring-offset-brand-bg transition-all"
                                    checked={data.remember}
                                    onChange={(e) => setData('remember', e.target.checked)}
                                />
                                <label htmlFor="remember_me" className="text-xs font-bold text-gray-500 uppercase tracking-tight cursor-pointer select-none">
                                    Stay signed in for 30 days
                                </label>
                            </div>

                            <button
                                type="submit"
                                disabled={processing}
                                className="w-full relative group flex justify-center items-center py-4 px-4 rounded-2xl text-sm font-black text-white overflow-hidden transition-all active:scale-[0.98] disabled:opacity-50"
                            >
                                <div className="absolute inset-0 bg-gradient-to-r from-brand-purple to-brand-blue group-hover:opacity-90 transition-opacity"></div>
                                <span className="relative flex items-center uppercase tracking-[0.2em]">
                                    {processing ? (
                                        <Loader2 className="h-5 w-5 animate-spin" />
                                    ) : (
                                        <>
                                            Sign In
                                            <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
                                        </>
                                    )}
                                </span>
                            </button>

                            <p className="text-center text-xs font-bold text-gray-500 uppercase tracking-widest mt-2">
                                New here?{' '}
                                <Link href="/register" className="text-brand-purple hover:text-brand-purple/80 transition-colors underline underline-offset-4 decoration-2">
                                    Create Archive
                                </Link>
                            </p>
                        </form>
                    </div>
                </div>
            </motion.div>
        </div>
    );
}
