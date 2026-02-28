"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Info } from "lucide-react";

const plans = [
    {
        name: "Standard",
        price: { monthly: "150.000", quarterly: "420.000" },
        desc: "Kisebb vállalkozások részére, alapvető könyvviteli igényekre.",
        features: ["Havi könyvelés", "Adóbevallások", "Online konzultáció (1h)", "Bérszámfejtés (5 főig)"],
    },
    {
        name: "Business",
        price: { monthly: "350.000", quarterly: "980.000" },
        desc: "Növekvő cégeknek, komplexebb pénzügyi struktúrával.",
        features: ["Valós idejű riportolás", "Adóoptimalizálás", "Személyes tanácsadó", "Bérszámfejtés (20 főig)", "Felhő alapú ERP integráció"],
        featured: true,
    },
    {
        name: "Private",
        price: { monthly: "Egyedi", quarterly: "Egyedi" },
        desc: "High-net-worth egyének és cégcsoportok részére.",
        features: ["Teljes körű vagyonkezelés", "Nemzetközi adózás", "24/7 dedikált szakértő", "Korlátlan konzultáció", "M&A támogatás"],
    },
];

export default function Pricing() {
    const [billing, setBilling] = useState<"monthly" | "quarterly">("monthly");

    return (
        <section id="pricing" className="py-32 bg-white relative">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
                    <div className="max-w-2xl">
                        <span className="font-sans text-xs font-bold uppercase tracking-[0.4em] text-gold mb-6 block">
                            Díjszabás
                        </span>
                        <h2 className="text-navy">Átlátható struktúra, <span className="italic">rejtett költségek nélkül.</span></h2>
                    </div>

                    <div className="flex items-center gap-4 bg-navy/5 p-1 rounded-full border border-gold/10">
                        <button
                            onClick={() => setBilling("monthly")}
                            className={`px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all ${billing === "monthly" ? "bg-gold text-navy shadow-lg" : "text-navy/60"
                                }`}
                        >
                            Havi
                        </button>
                        <button
                            onClick={() => setBilling("quarterly")}
                            className={`px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all ${billing === "quarterly" ? "bg-gold text-navy shadow-lg" : "text-navy/60"
                                }`}
                        >
                            Negyedéves
                        </button>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {plans.map((plan, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: idx * 0.1 }}
                            className={`relative p-12 glass transition-all duration-500 hover:translate-y-[-10px] ${plan.featured ? "border-gold/40 shadow-xl" : ""
                                }`}
                        >
                            {plan.featured && (
                                <div className="absolute top-0 right-12 -translate-y-1/2 bg-gold text-navy text-[10px] font-bold uppercase tracking-[0.2em] px-4 py-1 rounded-full">
                                    Legnépszerűbb
                                </div>
                            )}
                            <h3 className="text-navy text-3xl mb-4">{plan.name}</h3>
                            <p className="text-slate/60 text-sm mb-8 h-12">{plan.desc}</p>

                            <div className="mb-8">
                                <span className="text-navy font-serif text-5xl">
                                    {billing === "monthly" ? plan.price.monthly : plan.price.quarterly}
                                </span>
                                {plan.price.monthly !== "Egyedi" && (
                                    <span className="text-slate/40 text-sm ml-2 font-sans font-medium uppercase tracking-widest">Ft / hótól</span>
                                )}
                            </div>

                            <div className="space-y-4 mb-12">
                                {plan.features.map((feature, fIdx) => (
                                    <div key={fIdx} className="flex items-center gap-3">
                                        <Check size={16} className="text-gold" />
                                        <span className="text-slate/80 text-sm">{feature}</span>
                                    </div>
                                ))}
                            </div>

                            <button className={`w-full py-4 font-sans font-bold text-xs uppercase tracking-[0.2em] transition-all duration-500 border ${plan.featured ? "bg-navy text-alabaster border-navy hover:bg-gold hover:text-navy hover:border-gold" : "border-navy/20 text-navy hover:border-gold hover:text-gold"
                                }`}>
                                Kiválasztom
                            </button>

                            <div className="mt-6 flex items-center justify-center gap-2 text-[10px] text-slate/40 uppercase tracking-widest">
                                <Info size={12} /> Egyedi igényekre szabható
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
