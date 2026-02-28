"use client";

import { motion } from "framer-motion";
import { Building2, Code, Briefcase, Landmark, PieChart, Landmark as Bank } from "lucide-react";

const services = [
    {
        title: "Ingatlan & Építőipar",
        desc: "Komplex projektelszámolások és áfa-optimalizálás nagyszabású fejlesztésekhez.",
        icon: Building2,
        size: "col-span-1 md:col-span-2",
    },
    {
        title: "Tech Startups",
        desc: "R&D kedvezmények és nemzetközi skálázódás támogatása.",
        icon: Code,
        size: "col-span-1",
    },
    {
        title: "Private Wealth",
        desc: "Családi vagyonkezelés és öröklési tervezés diszkrét szakértelemmel.",
        icon: Bank,
        size: "col-span-1",
    },
    {
        title: "Corporate Finance",
        desc: "M&A tranzakciók és cégcsoport-átvilágítás.",
        icon: PieChart,
        size: "col-span-1 md:col-span-2",
    },
];

export default function BentoServices() {
    return (
        <section id="services" className="py-32 bg-alabaster">
            <div className="container mx-auto px-6">
                <div className="text-center mb-24">
                    <span className="font-sans text-xs font-bold uppercase tracking-[0.4em] text-gold mb-6 block">
                        Specializáció
                    </span>
                    <h2 className="text-navy">
                        Szakértelem specifikus <span className="italic">szektorokra</span> szabva.
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {services.map((service, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: idx * 0.1 }}
                            className={`${service.size} glass p-10 group hover:shadow-2xl transition-all duration-700 relative overflow-hidden`}
                        >
                            <div className="absolute -right-8 -bottom-8 opacity-[0.03] group-hover:scale-110 transition-transform duration-700">
                                <service.icon size={200} />
                            </div>
                            <div className="relative z-10">
                                <div className="w-12 h-12 mb-8 flex items-center justify-center border border-gold/20 rounded-lg group-hover:bg-gold transition-colors duration-500">
                                    <service.icon size={24} className="text-gold group-hover:text-navy" />
                                </div>
                                <h3 className="text-navy text-2xl mb-4">{service.title}</h3>
                                <p className="text-slate/70 max-w-xs">{service.desc}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
