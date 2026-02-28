"use client";

import { motion } from "framer-motion";
import { ShieldCheck, TrendingUp, Cpu } from "lucide-react";

const pillars = [
    {
        title: "Stratégiai adótervezés",
        description: "Nem csak bevallunk, tervezünk. Optimalizáljuk adóterheit a jogszabályok legpontosabb ismeretében, hogy vagyona biztonságban növekedhessen.",
        icon: ShieldCheck,
        color: "bg-gold/5",
    },
    {
        title: "Digitális ökoszisztéma",
        description: "Naprakész adatok, bárhol. Felhőalapú rendszereinkkel valós idejű rálátást biztosítunk cége pénzügyeire, papírmunka és fejfájás nélkül.",
        icon: Cpu,
        color: "bg-navy/5",
    },
    {
        title: "Vagyonkezelési tanácsadás",
        description: "Generációkon átívelő biztonság. Szakértőink segítenek a családi és üzleti vagyon strukturálásában, a jövő biztos alapokra helyezésében.",
        icon: TrendingUp,
        color: "bg-gold/5",
    },
];

export default function Philosophy() {
    return (
        <section id="philosophy" className="py-32 bg-white overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="flex flex-col lg:flex-row gap-20 items-center mb-24">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2 }}
                        className="lg:w-1/2"
                    >
                        <span className="font-sans text-xs font-bold uppercase tracking-[0.4em] text-gold mb-6 block">
                            Módszertanunk
                        </span>
                        <h2 className="text-navy leading-tight">
                            A bizalom alapja a <br />
                            <span className="italic font-light">megkérdőjelezhetetlen</span> szakértelem.
                        </h2>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, delay: 0.2 }}
                        className="lg:w-1/2"
                    >
                        <p className="text-xl text-slate/80 leading-relaxed italic">
                            "Hiszünk abban, hogy a prémium könyvelés nem csupán adathalmazok kezelése, hanem egy bizalmi szövetség, amely stabillá teszi ügyfeleink üzleti jövőjét."
                        </p>
                    </motion.div>
                </div>

                {/* Asymmetrical Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    {pillars.map((pillar, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, delay: idx * 0.2 }}
                            className={`p-12 ${pillar.color} border border-gold/10 hover:border-gold/30 transition-colors duration-500 flex flex-col items-start group`}
                        >
                            <div className="w-16 h-16 mb-8 flex items-center justify-center border border-gold/20 rounded-full group-hover:bg-gold group-hover:text-navy transition-all duration-500">
                                <pillar.icon size={28} className="text-gold group-hover:text-navy" />
                            </div>
                            <h3 className="text-navy text-2xl mb-6">{pillar.title}</h3>
                            <p className="text-slate/70 text-base leading-relaxed">
                                {pillar.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
