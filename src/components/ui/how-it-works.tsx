"use client";

import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useRef } from "react";
import { MessageSquare, Ruler, PenTool, Hammer, CheckCircle } from "lucide-react";
import { cn } from "@/lib/utils";

const steps = [
    {
        id: "01",
        title: "Consultation",
        description: "We start by understanding your needs in detail. From concept to budget to project schedule, everything is thoroughly discussed so we can provide the right solution that aligns with your vision.",
        icon: MessageSquare,
    },
    {
        id: "02",
        title: "Survey",
        description: "Our team conducts on-site surveys to gather all the technical details. With precise measurements and real-world conditions, we ensure accurate design, costing, and planning—avoiding any surprises later on.",
        icon: Ruler,
    },
    {
        id: "03",
        title: "Design Development",
        description: "We create designs that are not only visually appealing but also functional and tailored to your preferences. Every element is customizable, and you're welcome to provide feedback until the design is exactly what you want.",
        icon: PenTool,
    },
    {
        id: "04",
        title: "Project Execution",
        description: "Our team of experts works through the project step by step under professional supervision. From preparation to installation and final finishing, we ensure the work meets high standards and is completed on time.",
        icon: Hammer,
    },
    {
        id: "05",
        title: "Handover & Warranty",
        description: "Once the project is complete, we'll conduct a final inspection together to ensure everything meets your expectations. The project will then be officially handed over, complete with a warranty and after-sales support—because your trust is our greatest value.",
        icon: CheckCircle,
    },
];

export function HowItWorks() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start 60%", "end 80%"]
    });

    const scaleY = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    });

    return (
        <section id="process" className="py-32 bg-white relative overflow-hidden">
            {/* Blueprint Grid Background */}
            <div className="absolute inset-0 pointer-events-none"
                style={{
                    backgroundImage: 'linear-gradient(#f0f0f0 1px, transparent 1px), linear-gradient(90deg, #f0f0f0 1px, transparent 1px)',
                    backgroundSize: '40px 40px',
                    opacity: 0.5
                }}
            />

            <div className="container px-6 mx-auto relative z-10" ref={containerRef}>
                <div className="text-center mb-24">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="inline-block mb-4 px-4 py-1.5 border border-secondary/30 rounded-full bg-secondary/5"
                    >
                        <span className="text-xs font-mono font-medium text-secondary tracking-widest uppercase">
                            Workflow // Phase 1-5
                        </span>
                    </motion.div>
                    <motion.h3
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-5xl font-serif font-bold text-primary mb-6"
                    >
                        How DPSA Works
                    </motion.h3>
                </div>

                <div className="relative max-w-4xl mx-auto">
                    {/* Central Progress Line (Desktop) */}
                    <div className="absolute left-[20px] md:left-1/2 top-0 bottom-0 w-px bg-gray-200 -translate-x-1/2 md:translate-x-0" />

                    {/* Animated Fill Line */}
                    <motion.div
                        className="absolute left-[20px] md:left-1/2 top-0 w-px bg-secondary -translate-x-1/2 md:translate-x-0 origin-top z-10 shadow-[0_0_10px_rgba(197,160,89,0.5)]"
                        style={{ height: "100%", scaleY }}
                    />

                    <div className="space-y-24 md:space-y-32">
                        {steps.map((step, index) => {
                            const Icon = step.icon;
                            const isEven = index % 2 === 0;

                            return (
                                <div key={step.id} className={cn(
                                    "relative flex flex-col md:flex-row gap-8 md:gap-0 items-start md:items-center",
                                    isEven ? "md:flex-row" : "md:flex-row-reverse"
                                )}>
                                    {/* Timeline Node */}
                                    <div className="absolute left-[20px] md:left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-white border border-gray-200 z-20 flex items-center justify-center shadow-sm group">
                                        <motion.div
                                            initial={{ scale: 0 }}
                                            whileInView={{ scale: 1 }}
                                            viewport={{ margin: "-100px" }}
                                            className="w-3 h-3 rounded-full bg-secondary"
                                        />
                                    </div>

                                    {/* Content Card */}
                                    <div className={cn(
                                        "pl-16 md:pl-0 md:w-1/2",
                                        isEven ? "md:pr-24 text-left md:text-right" : "md:pl-24 text-left"
                                    )}>
                                        <motion.div
                                            initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                                            whileInView={{ opacity: 1, x: 0 }}
                                            viewport={{ once: true, margin: "-100px" }}
                                            transition={{ duration: 0.6, ease: "easeOut" }}
                                        >
                                            <div className={cn(
                                                "flex flex-col gap-4",
                                                isEven ? "md:items-end" : "md:items-start"
                                            )}>
                                                <div className="w-12 h-12 rounded-lg bg-gray-50 flex items-center justify-center text-secondary mb-2">
                                                    <Icon className="w-6 h-6" />
                                                </div>

                                                <div>
                                                    <span className="text-6xl font-serif text-gray-100 font-bold leading-none block mb-[-20px] select-none">
                                                        {step.id}
                                                    </span>
                                                    <h4 className="text-2xl font-serif font-bold text-primary relative z-10">
                                                        {step.title}
                                                    </h4>
                                                </div>

                                                <p className="text-gray-500 leading-relaxed text-sm md:text-base">
                                                    {step.description}
                                                </p>
                                            </div>
                                        </motion.div>
                                    </div>

                                    {/* Initial Spacer for Balance */}
                                    <div className="md:w-1/2" />
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}
