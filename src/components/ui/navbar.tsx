"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
    { name: "Home", href: "#hero" },
    { name: "Legacy", href: "#about" },
    { name: "Process", href: "#process" },
    { name: "Portfolio", href: "#portfolio" },
    { name: "Contact", href: "#footer" },
];

export function Navbar() {
    const [activeSection, setActiveSection] = useState("hero");
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    // Scroll Spy Logic
    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);

            // Simple viewport check for active section
            const sections = navLinks.map(link => link.href.substring(1));
            let current = "";

            for (const section of sections) {
                const element = document.getElementById(section);
                if (element) {
                    const rect = element.getBoundingClientRect();
                    // If section top is within middle of screen
                    if (rect.top <= window.innerHeight / 2 && rect.bottom >= window.innerHeight / 2) {
                        current = section;
                    }
                }
            }
            if (current) setActiveSection(current);
        };

        window.addEventListener("scroll", handleScroll);
        // Trigger once on mount
        handleScroll();

        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
        e.preventDefault();
        const element = document.querySelector(href);
        if (element) {
            element.scrollIntoView({ behavior: "smooth" });
            setActiveSection(href.substring(1));
            setIsMobileMenuOpen(false);
        }
    };

    return (
        <>
            <motion.header
                initial={{ y: -100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-6 px-4 pointer-events-none"
            >
                <div className={cn(
                    "pointer-events-auto flex items-center justify-between transition-all duration-500 ease-out border",
                    isScrolled
                        ? "bg-white/80 backdrop-blur-xl shadow-lg border-white/20 py-3 px-6 rounded-full w-[90%] md:w-auto md:min-w-[700px] gap-8"
                        : "bg-transparent border-transparent py-4 w-full px-6 md:px-12 max-w-[1400px]"
                )}>
                    {/* Logo */}
                    <Link href="/" className="z-50 shrink-0" onClick={(e) => scrollToSection(e, "#hero")}>
                        <div className="flex flex-col">
                            <span className={cn(
                                "font-serif text-2xl font-bold tracking-tight transition-colors duration-300",
                                isScrolled ? "text-primary" : "text-white"
                            )}>
                                DPSA
                            </span>
                        </div>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex items-center gap-2">
                        {navLinks.map((link) => {
                            const isActive = activeSection === link.href.substring(1);
                            return (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    onClick={(e) => scrollToSection(e, link.href)}
                                    className={cn(
                                        "relative px-4 py-2 text-sm font-medium transition-colors duration-300 rounded-full",
                                        isActive
                                            ? (isScrolled ? "text-white" : "text-primary")
                                            : (isScrolled ? "text-gray-600 hover:text-primary" : "text-white/80 hover:text-white")
                                    )}
                                >
                                    {isActive && (
                                        <motion.div
                                            layoutId="activePill"
                                            className={cn(
                                                "absolute inset-0 rounded-full -z-10",
                                                isScrolled ? "bg-primary" : "bg-white"
                                            )}
                                            transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                        />
                                    )}
                                    {link.name}
                                </a>
                            );
                        })}
                    </nav>

                    {/* CTA Button (Desktop - Only visible when scrolled or distinct from other links) */}
                    <div className="hidden md:block shrink-0">
                        {isScrolled && (
                            <motion.button
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="px-5 py-2 bg-secondary text-white text-xs font-bold uppercase tracking-widest rounded-full hover:bg-secondary/90 transition-colors"
                            >
                                Start Project
                            </motion.button>
                        )}
                    </div>

                    {/* Mobile Toggle */}
                    <button
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        className="md:hidden z-50 p-2 ml-auto"
                    >
                        {isMobileMenuOpen ? (
                            <X className="w-6 h-6 text-primary" />
                        ) : (
                            <Menu className={cn("w-6 h-6 transition-colors", isScrolled ? "text-primary" : "text-white")} />
                        )}
                    </button>
                </div>
            </motion.header>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, clipPath: "circle(0% at top right)" }}
                        animate={{ opacity: 1, clipPath: "circle(150% at top right)" }}
                        exit={{ opacity: 0, clipPath: "circle(0% at top right)" }}
                        transition={{ duration: 0.5, ease: "easeInOut" }}
                        className="fixed inset-0 z-40 bg-white flex flex-col items-center justify-center pointer-events-auto"
                    >
                        <nav className="flex flex-col items-center gap-8 p-8">
                            {navLinks.map((link, i) => (
                                <motion.a
                                    key={link.name}
                                    href={link.href}
                                    onClick={(e) => scrollToSection(e, link.href)}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.1 * i }}
                                    className={cn(
                                        "font-serif text-4xl font-bold transition-colors",
                                        activeSection === link.href.substring(1) ? "text-secondary" : "text-primary hover:text-gray-500"
                                    )}
                                >
                                    {link.name}
                                </motion.a>
                            ))}
                            <div className="w-16 h-[1px] bg-gray-200 my-4" />
                            <p className="text-gray-400 text-sm">est. 1994</p>
                        </nav>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
