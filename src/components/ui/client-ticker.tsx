"use client";

import { motion } from "framer-motion";
import { FadeIn } from "./motion-wrapper";
import { Building2 } from "lucide-react";

const clients = [
    // ... (list is same)
    "Hermina Hospitals",
    "Luminor Hotel",
    "Mayapada Hospital",
    "Mandiri",
    "BCA",
    "Telkom Indonesia",
    "Plaza Indonesia",
    "Siloam Hospitals",
    // Repeat for continuous scroll illusion if needed
    "Hermina Hospitals",
    "Luminor Hotel",
    "Mayapada Hospital",
    "Mandiri",
];

export function ClientTicker() {
    return (
        <section className="bg-white py-10 border-t border-gray-100 overflow-hidden">
            <FadeIn delay={0.2} fullWidth>
                <div className="flex">
                    <motion.div
                        className="flex gap-16 md:gap-32 items-center whitespace-nowrap px-8"
                        animate={{ x: [0, -1000] }}
                        transition={{
                            repeat: Infinity,
                            duration: 30, // Slow scroll
                            ease: "linear",
                        }}
                    >
                        {clients.map((client, i) => (
                            <div key={i} className="flex items-center gap-4 group cursor-default">
                                <Building2 className="w-8 h-8 md:w-10 md:h-10 text-secondary opacity-70 group-hover:opacity-100 transition-opacity" />
                                <span
                                    className="text-2xl md:text-3xl font-serif text-secondary font-bold uppercase tracking-widest"
                                >
                                    {client}
                                </span>
                            </div>
                        ))}
                    </motion.div>
                </div>
            </FadeIn>
        </section>
    );
}
