"use client";

import Image from "next/image";
import Link from "next/link";
import { Mail, Phone, MapPin, ArrowUpRight } from "lucide-react";

export default function Footer() {
    return (
        <footer id="contact" className="bg-alabaster pt-32 pb-12 border-t border-gold/10">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-16 mb-24">
                    {/* Brand Info */}
                    <div className="lg:col-span-2">
                        <Link href="/" className="flex items-center gap-3 mb-8">
                            <div className="relative w-8 h-8 grayscale opacity-50">
                                <Image src="/logo.png" alt="Aura Logo" fill className="object-contain" />
                            </div>
                            <span className="font-serif text-2xl tracking-[0.2em] text-navy">AURA</span>
                        </Link>
                        <p className="text-slate/60 text-lg max-w-md mb-8 leading-relaxed">
                            Az Aura Könyvelő Iroda elkötelezett a magyarországi elit vállalkozások pénzügyi integritása és növekedése mellett. Diszkréció és szakértelem felsőfokon.
                        </p>
                        <button className="btn-premium">
                            Ügyfél Portál Belépés
                        </button>
                    </div>

                    {/* Contact Details */}
                    <div>
                        <h4 className="font-sans text-xs font-bold uppercase tracking-[0.3em] text-gold mb-8">Contact</h4>
                        <div className="space-y-6">
                            <div className="flex items-start gap-4 group">
                                <MapPin size={20} className="text-gold mt-1" />
                                <span className="text-navy/80 group-hover:text-gold transition-colors">
                                    1051 Budapest,<br />
                                    Deák Ferenc utca 12.
                                </span>
                            </div>
                            <div className="flex items-center gap-4 group">
                                <Phone size={20} className="text-gold" />
                                <span className="text-navy/80 group-hover:text-gold transition-colors">
                                    +36 1 456 7890
                                </span>
                            </div>
                            <div className="flex items-center gap-4 group">
                                <Mail size={20} className="text-gold" />
                                <span className="text-navy/80 group-hover:text-gold transition-colors">
                                    iroda@aurakonyvelo.hu
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="font-sans text-xs font-bold uppercase tracking-[0.3em] text-gold mb-8">Navigation</h4>
                        <div className="flex flex-col gap-4">
                            {["Filozófia", "Szolgáltatások", "Díjszabás", "Adatvédelem"].map((item) => (
                                <Link key={item} href="#" className="text-navy/60 hover:text-gold flex items-center gap-2 group transition-all text-sm uppercase tracking-widest font-bold">
                                    {item} <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 transition-all" />
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="pt-12 border-t border-gold/10 flex flex-col md:flex-row justify-between items-center gap-8">
                    <p className="text-slate/40 text-[10px] uppercase tracking-[0.2em]">
                        © 2024 Aura Könyvelő és Adótanácsadó Iroda. Minden jog fenntartva.
                    </p>
                    <div className="flex gap-8 text-slate/40 text-[10px] uppercase tracking-[0.2em]">
                        <a href="#" className="hover:text-gold transition-colors">GDPR</a>
                        <a href="#" className="hover:text-gold transition-colors">Impresszum</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
