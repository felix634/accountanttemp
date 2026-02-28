"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const stats = [
    { label: "Kezelt Vagyon", value: "350+", unit: "Milliárd Ft", desc: "Ügyfeleink bizalma a mi tőkénk." },
    { label: "Szakmai Tapasztalat", value: "15+", unit: "Év", desc: "Stabilitás a változó piaci környezetben." },
    { label: "Adóoptimalizálás", value: "1200+", unit: "Mózes-pont", desc: "Kidolgozott stratégiai pontok." },
    { label: "Sikeres Tranzakciók", value: "500+", unit: "Ügylet", desc: "Partner a növekedés minden fázisában." },
];

export default function Numbers() {
    const sectionRef = useRef(null);
    const triggerRef = useRef(null);

    useEffect(() => {
        const pin = gsap.fromTo(
            sectionRef.current,
            { x: 0 },
            {
                x: "-300vw",
                ease: "none",
                duration: 1,
                scrollTrigger: {
                    trigger: triggerRef.current,
                    start: "top top",
                    end: "2000 top",
                    scrub: 1.5,
                    pin: true,
                    anticipatePin: 1,
                },
            }
        );

        return () => {
            pin.kill();
        };
    }, []);

    return (
        <div className="overflow-hidden bg-navy">
            <div ref={triggerRef}>
                <div ref={sectionRef} className="flex h-screen w-[400vw] relative items-center">
                    {/* Main Title Slide */}
                    <div className="h-screen w-screen flex flex-col justify-center px-24">
                        <span className="text-gold font-sans text-xs font-bold uppercase tracking-[0.4em] mb-8 block">
                            Eredményeink
                        </span>
                        <h2 className="text-alabaster text-8xl">
                            A számok nem <br />
                            <span className="italic font-light">csak adatok,</span> <br />
                            hanem felelősség.
                        </h2>
                    </div>

                    {/* Stats Slides */}
                    {stats.map((stat, idx) => (
                        <div key={idx} className="h-screen w-screen flex flex-col justify-center px-24 border-l border-gold/10">
                            <span className="text-gold/60 font-serif text-3xl mb-4 italic">0{idx + 1}</span>
                            <div className="flex items-baseline gap-4 mb-6">
                                <span className="text-alabaster text-9xl font-serif">{stat.value}</span>
                                <span className="text-gold text-2xl font-sans font-medium uppercase tracking-widest">{stat.unit}</span>
                            </div>
                            <h3 className="text-alabaster text-4xl mb-6">{stat.label}</h3>
                            <p className="text-slate/40 text-xl max-w-md">{stat.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
