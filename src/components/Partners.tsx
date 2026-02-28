"use client";

import { motion } from "framer-motion";
import { Linkedin, Mail } from "lucide-react";
import Image from "next/image";

const partners = [
    {
        name: "Dr. Aura Julianna",
        role: "Alapító Partner, Adótanácsadó",
        bio: "Húsz év tapasztalat a nemzetközi adótervezésben és cégstrukturálásban. A precizitás és a stratégiai látásmód elkötelezett híve.",
        image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800&auto=format&fit=crop",
    },
    {
        name: "Kovács István",
        role: "Vezető Könyvvizsgáló",
        bio: "Szakértője a komplex vállalatfelvásárlásoknak és a digitális pénzügyi rendszerek bevezetésének. Megoldásközpontú gondolkodás.",
        image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=800&auto=format&fit=crop",
    },
];

export default function Partners() {
    return (
        <section className="py-32 bg-navy relative overflow-hidden">
            {/* Decorative Gold Line */}
            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

            <div className="container mx-auto px-6">
                <div className="text-center mb-24">
                    <span className="font-sans text-xs font-bold uppercase tracking-[0.4em] text-gold mb-6 block">
                        A Csapat
                    </span>
                    <h2 className="text-alabaster">
                        Szakemberek a <span className="italic">sikere</span> mögött.
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-20 max-w-5xl mx-auto">
                    {partners.map((partner, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, delay: idx * 0.2 }}
                            className="flex flex-col md:flex-row gap-8 items-center md:items-start group"
                        >
                            <div className="relative w-64 h-80 flex-shrink-0 grayscale group-hover:grayscale-0 transition-all duration-700 overflow-hidden border border-gold/20">
                                <Image
                                    src={partner.image}
                                    alt={partner.name}
                                    fill
                                    className="object-cover group-hover:scale-105 transition-transform duration-1000"
                                />
                            </div>
                            <div className="flex-grow pt-4">
                                <h3 className="text-alabaster text-2xl mb-2">{partner.name}</h3>
                                <p className="text-gold text-xs font-bold uppercase tracking-widest mb-6">
                                    {partner.role}
                                </p>
                                <p className="text-slate/40 text-sm mb-8 leading-relaxed">
                                    {partner.bio}
                                </p>
                                <div className="flex gap-4">
                                    <a href="#" className="p-2 border border-gold/20 rounded-full text-gold hover:bg-gold hover:text-navy transition-all duration-300">
                                        <Linkedin size={16} />
                                    </a>
                                    <a href="#" className="p-2 border border-gold/20 rounded-full text-gold hover:bg-gold hover:text-navy transition-all duration-300">
                                        <Mail size={16} />
                                    </a>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
