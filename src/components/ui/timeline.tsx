"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { FadeIn } from "./motion-wrapper";
import { cn } from "@/lib/utils";

const timelineEvents = [
    {
        year: "1994",
        title: "The Beginning",
        description: "Established in Yogyakarta as a boutique furniture workshop. Driven by a passion for wood and craftsmanship, we started small but dreamt big.",
        image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=1000&auto=format&fit=crop",
    },
    {
        year: "2005",
        title: "Expansion",
        description: "Transitioned into large-scale commercial contracting. We opened our second factory to meet the growing demand from the hospitality sector.",
        image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=2000&auto=format&fit=crop",
    },
    {
        year: "2015",
        title: "Technological Leap",
        description: "Integrated German CNC precision machinery into our production line, setting a new standard for accuracy and speed in the Indonesian market.",
        image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=2000&auto=format&fit=crop",
    },
    {
        year: "2024",
        title: "National Icon",
        description: "Now a trusted partner for major chains like Hermina and Siloam. We continue to define industrial elegance across the archipelago.",
        image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1000&auto=format&fit=crop",
    },
];

export function Timeline() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    return (
        <section id="about" className="bg-[#111111] text-white py-0 relative overflow-hidden">
            {/* Premium Background Animation */}
            <div className="absolute inset-0 z-0 pointer-events-none">
                {/* Gold Glow */}
                <motion.div
                    animate={{
                        opacity: [0.1, 0.3, 0.1],
                        scale: [1, 1.2, 1],
                        x: ["-20%", "20%", "-20%"],
                        y: ["-20%", "20%", "-20%"],
                    }}
                    transition={{
                        duration: 18,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                    className="absolute top-0 left-0 w-[70vw] h-[70vw] bg-secondary/10 rounded-full blur-[120px] mix-blend-screen"
                />

                {/* White Mist */}
                <motion.div
                    animate={{
                        opacity: [0.05, 0.15, 0.05],
                        scale: [1.2, 1, 1.2],
                        x: ["20%", "-20%", "20%"],
                    }}
                    transition={{
                        duration: 25,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                    className="absolute bottom-0 right-0 w-[60vw] h-[60vw] bg-white/5 rounded-full blur-[100px] mix-blend-overlay"
                />

                {/* Noise Texture Overlay for Industrial Feel */}
                <div className="absolute inset-0 opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
            </div>

            <div ref={containerRef} className="container mx-auto px-6 relative z-10">
                {/* Sticky Header / Progress Indicator */}
                <div className="hidden lg:block sticky top-0 h-screen w-1/3 float-left z-10 flex flex-col justify-center py-20">
                    <FadeIn>
                        <h2 className="text-secondary text-sm tracking-[0.4em] uppercase mb-6 font-medium">Our Legacy</h2>
                        <h3 className="text-5xl xl:text-7xl font-serif font-bold leading-tight mb-8">
                            30 Years of <br />
                            <span className="text-gray-700">Excellence.</span>
                        </h3>
                        <p className="text-gray-400 max-w-sm leading-relaxed text-sm">
                            From humble beginnings to an industry leader. Explore the milestones that shaped DPSA into a symbol of precision.
                        </p>

                        {/* Progress Line */}
                        <div className="mt-12 w-[1px] h-24 bg-gray-800 relative overflow-hidden">
                            <motion.div
                                style={{ scaleY: scrollYProgress, originY: 0 }}
                                className="absolute top-0 left-0 w-full h-full bg-secondary"
                            />
                        </div>
                    </FadeIn>
                </div>

                {/* Scrolling Content - Right Side */}
                <div className="lg:w-2/3 lg:ml-auto pb-32 pt-24 lg:pt-32">
                    {/* Mobile Header (Visible only on mobile) */}
                    <div className="lg:hidden mb-20 text-center">
                        <FadeIn>
                            <h2 className="text-secondary text-xs tracking-[0.3em] uppercase mb-4">Our Legacy</h2>
                            <h3 className="text-4xl font-serif font-bold mb-4">30 Years of Excellence</h3>
                        </FadeIn>
                    </div>

                    <div className="space-y-32 lg:space-y-48">
                        {timelineEvents.map((event, index) => (
                            <TimelineItem key={event.year} event={event} index={index} />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

function TimelineItem({ event, index }: { event: any, index: number }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true, margin: "-10% 0px -10% 0px" }}
            className="group relative pl-0 lg:pl-16"
        >
            {/* Year Watermark */}
            <span className="absolute -top-12 -left-4 lg:-left-12 text-8xl md:text-9xl font-serif font-bold text-white/[0.03] select-none pointer-events-none transition-colors duration-700 group-hover:text-white/[0.08]">
                {event.year}
            </span>

            <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                {/* Image */}
                <div className={cn(
                    "relative aspect-[4/5] overflow-hidden rounded-sm",
                    index % 2 === 1 ? "md:order-2" : "md:order-1"
                )}>
                    <div className="absolute inset-0 bg-secondary/10 z-10 mix-blend-overlay opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <img
                        src={event.image}
                        alt={event.title}
                        className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 grayscale group-hover:grayscale-0"
                    />
                </div>

                {/* Text Content */}
                <div className={cn(
                    index % 2 === 1 ? "md:order-1" : "md:order-2"
                )}>
                    <div className="flex items-center gap-4 mb-6">
                        <div className="w-12 h-[1px] bg-secondary" />
                        <span className="text-secondary font-mono text-xl">{event.year}</span>
                    </div>
                    <h4 className="text-3xl font-serif font-bold text-white mb-4">{event.title}</h4>
                    <p className="text-gray-400 leading-relaxed text-sm md:text-base">
                        {event.description}
                    </p>
                </div>
            </div>
        </motion.div>
    )
}
