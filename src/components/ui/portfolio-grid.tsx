"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { FadeIn } from "./motion-wrapper";
import { ArrowUpRight } from "lucide-react";

// Placeholder images - using more architectural/abstract high-end shots
const projects = [
    {
        id: 1,
        title: "Hermina Hospital Lobby",
        category: "Healthcare",
        image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=2053&auto=format&fit=crop",
        year: "2023"
    },
    {
        id: 2,
        title: "Luminor Executive Suite",
        category: "Hospitality",
        image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=2000&auto=format&fit=crop",
        year: "2023"
    },
    {
        id: 3,
        title: "Mandiri Corporate Office",
        category: "Commercial",
        image: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop",
        year: "2022"
    },
    {
        id: 4,
        title: "Private Residence Menteng",
        category: "Residential",
        image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1974&auto=format&fit=crop",
        year: "2022"
    },
    {
        id: 5,
        title: "Siloam Waiting Area",
        category: "Healthcare",
        image: "https://images.unsplash.com/photo-1538152911114-73f1aa6d6128?q=80&w=1903&auto=format&fit=crop",
        year: "2021"
    },
    {
        id: 6,
        title: "Grand Hyatt Lounge",
        category: "Hospitality",
        image: "https://images.unsplash.com/photo-1565538810643-b5bdb714032a?q=80&w=1974&auto=format&fit=crop",
        year: "2021"
    },
];

const categories = ["All", "Healthcare", "Hospitality", "Commercial", "Residential"];

export function PortfolioGrid() {
    const [filter, setFilter] = useState("All");
    const [hoveredProject, setHoveredProject] = useState<number | null>(null);

    const filteredProjects = projects.filter(
        (p) => filter === "All" || p.category === filter
    );

    return (
        <section id="portfolio" className="py-32 bg-white relative">
            <div className="container px-6 mx-auto">
                <FadeIn>
                    <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
                        <div>
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-12 h-[1px] bg-secondary" />
                                <span className="text-secondary text-sm font-medium tracking-widest uppercase">Selected Works</span>
                            </div>
                            <h3 className="text-4xl md:text-5xl font-serif font-bold text-primary">Masterpieces</h3>
                        </div>

                        {/* Filter Buttons */}
                        <div className="flex flex-wrap gap-2">
                            {categories.map(cat => (
                                <button
                                    key={cat}
                                    onClick={() => setFilter(cat)}
                                    className={cn(
                                        "text-sm font-medium transition-all duration-300 px-6 py-2 rounded-full border border-transparent",
                                        filter === cat
                                            ? "bg-primary text-white"
                                            : "bg-gray-100 text-gray-500 hover:bg-gray-200"
                                    )}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>
                    </div>
                </FadeIn>

                {/* Masonry Grid */}
                <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
                    <AnimatePresence mode="popLayout">
                        {filteredProjects.map((project, index) => (
                            <motion.div
                                key={project.id}
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.4, ease: "easeOut" }}
                                viewport={{ once: true }}
                                className="break-inside-avoid"
                                onMouseEnter={() => setHoveredProject(project.id)}
                                onMouseLeave={() => setHoveredProject(null)}
                            >
                                <div className="group relative overflow-hidden rounded-sm cursor-pointer mb-8">
                                    {/* Image Container with Zoom */}
                                    <div className="overflow-hidden aspect-[4/5] md:aspect-[3/4] relative">
                                        <motion.img
                                            src={project.image}
                                            alt={project.title}
                                            className="w-full h-full object-cover transition-transform duration-700 ease-out will-change-transform"
                                            whileHover={{ scale: 1.05 }}
                                        />

                                        {/* Dark Gradient Overlay */}
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />
                                    </div>

                                    {/* Content Overlay */}
                                    <div className="absolute bottom-0 left-0 right-0 p-8 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 ease-out">
                                        <div className="flex justify-between items-end">
                                            <div>
                                                <p className="text-secondary text-xs uppercase tracking-[0.2em] mb-3 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                                                    {project.category} — {project.year}
                                                </p>
                                                <h4 className="text-white font-serif text-2xl md:text-3xl font-medium leading-tight">
                                                    {project.title}
                                                </h4>
                                            </div>

                                            {/* Arrow Icon */}
                                            <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-all duration-500 hover:bg-white hover:text-primary">
                                                <ArrowUpRight className="w-5 h-5" />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
            </div>
        </section>
    );
}
