import Link from "next/link";
import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone } from "lucide-react";

import { FadeIn } from "./motion-wrapper";

export function Footer() {
    return (
        <footer id="footer" className="bg-[#1a1a1a] text-white pt-20 pb-10 border-t border-white/10">
            <div className="container px-6 mx-auto">
                <FadeIn>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                        {/* Brand */}
                        <div className="col-span-1 md:col-span-1">
                            <h2 className="font-serif text-2xl font-bold mb-6">DPSA</h2>
                            <p className="text-gray-400 text-sm leading-relaxed mb-6">
                                Precision interior contractors delivering excellence for over three decades.
                                Factory-direct craftsmanship with industrial innovation.
                            </p>
                            <div className="flex gap-4">
                                {/* Socials */}
                                <Link href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-secondary hover:text-white transition-colors">
                                    <Instagram className="w-4 h-4" />
                                </Link>
                                <Link href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-secondary hover:text-white transition-colors">
                                    <Linkedin className="w-4 h-4" />
                                </Link>
                                <Link href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-secondary hover:text-white transition-colors">
                                    <Facebook className="w-4 h-4" />
                                </Link>
                            </div>
                        </div>

                        {/* Quick Links */}
                        <div>
                            <h4 className="font-serif text-lg mb-6">Explore</h4>
                            <ul className="space-y-4 text-sm text-gray-400">
                                <li><Link href="#hero" className="hover:text-secondary transition-colors">Home</Link></li>
                                <li><Link href="#about" className="hover:text-secondary transition-colors">About DPSA</Link></li>
                                <li><Link href="#portfolio" className="hover:text-secondary transition-colors">Our Portfolio</Link></li>
                                <li><Link href="#footer" className="hover:text-secondary transition-colors">Contact Us</Link></li>
                            </ul>
                        </div>

                        {/* Contact */}
                        <div>
                            <h4 className="font-serif text-lg mb-6">Contact</h4>
                            <ul className="space-y-4 text-sm text-gray-400">
                                <li className="flex items-start gap-3">
                                    <MapPin className="w-5 h-5 text-secondary shrink-0" />
                                    <span>Jl. Raya Yogyakarta - Solo, Yogyakarta, Indonesia</span>
                                </li>
                                <li className="flex items-center gap-3">
                                    <Phone className="w-5 h-5 text-secondary shrink-0" />
                                    <span>+62 274 123 4567</span>
                                </li>
                                <li className="flex items-center gap-3">
                                    <Mail className="w-5 h-5 text-secondary shrink-0" />
                                    <span>info@dpsa.co.id</span>
                                </li>
                            </ul>
                        </div>

                        {/* Newsletter (Optional minimalist) */}
                        <div>
                            <h4 className="font-serif text-lg mb-6">Stay Updated</h4>
                            <p className="text-gray-400 text-sm mb-4">Latest projects and industrial insights.</p>
                            <form className="flex">
                                <input
                                    type="email"
                                    placeholder="Email Address"
                                    className="bg-white/5 border border-white/10 px-4 py-2 text-sm w-full focus:outline-none focus:border-secondary transition-colors text-white placeholder:text-gray-600"
                                />
                                <button className="bg-secondary text-primary px-4 py-2 text-sm font-medium hover:bg-white transition-colors">
                                    Join
                                </button>
                            </form>
                        </div>
                    </div>
                </FadeIn>

                <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-500">
                    <p>&copy; {new Date().getFullYear()} PT. Dharma Putra Sejahtera Abadi. All rights reserved.</p>
                    <div className="flex gap-6">
                        <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
                        <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
