"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const navLinks = [
    { name: "Filozófia", href: "#philosophy" },
    { name: "Szolgáltatások", href: "#services" },
    { name: "Díjszabás", href: "#pricing" },
    { name: "Kapcsolat", href: "#contact" },
];

export default function Navigation() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav
            className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${scrolled ? "py-4 glass border-b border-gold/10" : "py-8"
                }`}
        >
            <div className="container mx-auto px-6 flex justify-between items-center">
                <Link href="/" className="flex items-center gap-3">
                    <div className="relative w-10 h-10 grayscale brightness-125">
                        <Image src="/logo.png" alt="Aura Logo" fill className="object-contain" />
                    </div>
                    <span className={`font-serif text-xl tracking-widest transition-colors duration-500 ${scrolled ? "text-navy" : "text-navy"}`}>
                        AURA
                    </span>
                </Link>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-12">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className="font-sans text-xs font-bold uppercase tracking-widest text-navy/60 hover:text-gold transition-colors duration-300"
                        >
                            {link.name}
                        </Link>
                    ))}
                    <button className="btn-premium py-2 px-6">
                        Ügyfélkapu
                    </button>
                </div>

                {/* Mobile Toggle - Thumb-Driven (placed better for thumb reach) */}
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="md:hidden w-12 h-12 flex items-center justify-center glass border border-gold/20 rounded-full"
                    aria-label="Menu"
                >
                    {isOpen ? <X className="text-navy" size={20} /> : <Menu className="text-navy" size={20} />}
                </button>
            </div>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="fixed inset-0 z-40 md:hidden dark-glass flex flex-col items-center justify-center gap-8"
                    >
                        {navLinks.map((link, idx) => (
                            <motion.div
                                key={link.name}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: idx * 0.1 }}
                            >
                                <Link
                                    href={link.href}
                                    onClick={() => setIsOpen(false)}
                                    className="font-serif text-4xl text-alabaster hover:text-gold transition-colors"
                                >
                                    {link.name}
                                </Link>
                            </motion.div>
                        ))}
                        <motion.button
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.4 }}
                            className="mt-8 px-12 py-4 bg-gold text-navy font-bold uppercase tracking-widest rounded-full flex items-center gap-2"
                        >
                            Konzultáció <ArrowUpRight size={18} />
                        </motion.button>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
