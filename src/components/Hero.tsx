"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function Hero() {
    return (
        <section className="relative h-screen w-full flex items-center overflow-hidden">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="/hero-bg.png"
                    alt="High-end Office Interior"
                    fill
                    className="object-cover scale-105"
                    priority
                />
                <div className="absolute inset-0 bg-gradient-to-r from-alabaster via-alabaster/90 to-transparent" />
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="max-w-4xl">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                    >
                        <span className="font-sans text-xs font-bold uppercase tracking-[0.4em] text-gold mb-6 block">
                            Könyvelő és Adótanácsadó Iroda
                        </span>
                        <h1 className="text-navy mb-8">
                            Precizitás a számok mögött, <br />
                            <span className="italic text-gold/80">nyugalom a döntéseiben.</span>
                        </h1>
                    </motion.div>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1.5, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                        className="text-slate/80 text-lg md:text-xl max-w-xl mb-12"
                    >
                        Az Aura az Ön stratégiai partnere a komplex pénzügyi világban. Elit ügyfeleknek nyújtunk személyre szabott megoldásokat, ahol a diszkréció és a szakértelem találkozik.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1, delay: 0.6, ease: "easeOut" }}
                        className="flex flex-col sm:flex-row gap-6"
                    >
                        <button className="btn-premium">
                            Kérjen konzultációt
                        </button>
                        <button className="flex items-center gap-2 font-sans font-bold text-xs uppercase tracking-widest text-navy group border-b border-navy/20 pb-1 hover:border-gold transition-colors duration-300">
                            Szolgáltatásaink <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                        </button>
                    </motion.div>
                </div>
            </div>

            {/* Decorative Watermark */}
            <div className="absolute bottom-12 right-12 opacity-5 pointer-events-none hidden lg:block">
                <span className="font-serif text-[15rem] leading-none select-none">A</span>
            </div>
        </section>
    );
}
