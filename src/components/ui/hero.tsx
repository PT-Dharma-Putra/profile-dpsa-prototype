"use client";

import { motion, useScroll, useTransform, useMotionTemplate, useSpring } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useRef } from "react";

export function Hero() {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start start", "end start"],
    });

    const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
    const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
    const scale = useTransform(scrollYProgress, [0, 1], [1.1, 1]); // Subtle zoom out on scroll

    // Smooth mouse parallax effect placeholder (can be expanded)

    return (
        <section ref={ref} id="hero" className="relative h-screen flex items-center justify-center overflow-hidden bg-gray-950">
            {/* Background Image/Video */}
            <motion.div style={{ y, opacity, scale }} className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-[#0a0a0a] z-10" /> {/* Richer overlay */}
                <img
                    src="https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=1974&auto=format&fit=crop"
                    alt="Interior of a luxury industrial space"
                    className="w-full h-full object-cover origin-center"
                />
            </motion.div>

            <div className="container relative z-20 px-6 text-center">
                <div className="flex flex-col items-center">
                    {/* Badge */}
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                        className="mb-8"
                    >
                        <span className="text-secondary text-xs md:text-sm tracking-[0.3em] uppercase font-medium px-6 py-2 rounded-full border border-secondary/20 bg-black/40 backdrop-blur-md shadow-[0_0_20px_rgba(197,160,89,0.1)]">
                            Established 1994
                        </span>
                    </motion.div>

                    {/* Main Title - Staggered Word Reveal */}
                    <h1 className="text-4xl md:text-6xl lg:text-8xl font-serif font-bold text-white mb-8 leading-[1.1] tracking-tight">
                        <div className="overflow-hidden block">
                            <motion.span
                                initial={{ y: "100%" }}
                                animate={{ y: 0 }}
                                transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.4 }}
                                className="block"
                            >
                                Building Trust Through
                            </motion.span>
                        </div>
                        <div className="overflow-hidden block mt-2">
                            <motion.span
                                initial={{ y: "100%" }}
                                animate={{ y: 0 }}
                                transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.6 }}
                                className="block text-transparent bg-clip-text bg-gradient-to-r from-gray-100 via-gray-300 to-gray-500 italic pr-2"
                            >
                                Precision & Craftsmanship
                            </motion.span>
                        </div>
                    </h1>

                    {/* Subtitle */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, delay: 1, ease: "easeOut" }}
                        className="max-w-2xl mx-auto mb-12"
                    >
                        <p className="text-gray-300 text-lg md:text-xl font-light leading-relaxed tracking-wide">
                            Premier interior contractor specializing in healthcare, hospitality,
                            and commercial spaces across Indonesia.
                        </p>
                    </motion.div>

                    {/* CTA */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 1.2 }}
                        className="flex flex-col md:flex-row items-center justify-center gap-6"
                    >
                        <button className="group relative px-10 py-5 bg-white text-primary overflow-hidden transition-all hover:bg-gray-100 rounded-sm shadow-[0_0_40px_rgba(255,255,255,0.1)] cursor-pointer">
                            <span className="relative z-10 flex items-center gap-3 font-semibold tracking-widest text-sm uppercase">
                                Explore Portfolio
                                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                            </span>
                        </button>
                    </motion.div>
                </div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                transition={{ delay: 1.5, duration: 1 }}
                className="absolute bottom-0 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 text-white/30 z-20 pb-10"
            >
                <div className="w-[1px] h-24 bg-gradient-to-b from-transparent via-white/50 to-transparent overflow-hidden relative">
                    <motion.div
                        animate={{ y: ["-100%", "100%"] }}
                        transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                        className="absolute inset-0 w-full h-full bg-gradient-to-b from-transparent via-white to-transparent opacity-50"
                    />
                </div>
            </motion.div>
        </section>
    );
}
