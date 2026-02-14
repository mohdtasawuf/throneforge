import Link from "next/link";
import { Twitter, Youtube, Twitch, Github, Mail } from "lucide-react";

const Footer = () => {
    return (
        <footer className="bg-studio-slate border-t border-white/5 pt-16 pb-8">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                    {/* Brand */}
                    <div className="space-y-4">
                        <h3 className="font-display text-2xl font-bold tracking-widest text-white">
                            THRONE<span className="text-studio-gold">FORGE</span>
                        </h3>
                        <p className="text-gray-400 text-sm leading-relaxed">
                            Forging the next generation of strategy games. Where intellect meets warfare.
                        </p>
                    </div>

                    {/* Links */}
                    <div className="space-y-4">
                        <h4 className="font-display text-lg text-white tracking-wide">EXPLORE</h4>
                        <ul className="space-y-2 text-sm text-gray-400">
                            <li><Link href="#game" className="hover:text-studio-gold transition-colors">King's Rebellion</Link></li>
                            <li><Link href="#features" className="hover:text-studio-gold transition-colors">Features</Link></li>
                            <li><Link href="#studio" className="hover:text-studio-gold transition-colors">Studio</Link></li>
                            <li><Link href="/press" className="hover:text-studio-gold transition-colors">Press Kit</Link></li>
                        </ul>
                    </div>

                    {/* Legal */}
                    <div className="space-y-4">
                        <h4 className="font-display text-lg text-white tracking-wide">LEGAL</h4>
                        <ul className="space-y-2 text-sm text-gray-400">
                            <li><Link href="/privacy" className="hover:text-studio-gold transition-colors">Privacy Policy</Link></li>
                            <li><Link href="/terms" className="hover:text-studio-gold transition-colors">Terms of Service</Link></li>
                            <li><Link href="/cookies" className="hover:text-studio-gold transition-colors">Cookie Policy</Link></li>
                        </ul>
                    </div>

                    {/* Social */}
                    <div className="space-y-4">
                        <h4 className="font-display text-lg text-white tracking-wide">CONNECT</h4>
                        <div className="flex gap-4">
                            <Link href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-studio-gold hover:text-black transition-all group">
                                <Twitter size={18} />
                            </Link>
                            <Link href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-studio-gold hover:text-black transition-all group">
                                <Youtube size={18} />
                            </Link>
                            <Link href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-studio-gold hover:text-black transition-all group">
                                <Twitch size={18} />
                            </Link>
                            <Link href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-studio-gold hover:text-black transition-all group">
                                <Github size={18} />
                            </Link>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-400 mt-4">
                            <Mail size={14} />
                            <a href="mailto:contact@throneforge.com" className="hover:text-white transition-colors">contact@throneforge.com</a>
                        </div>
                    </div>
                </div>

                <div className="border-t border-white/5 pt-8 text-center">
                    <p className="text-gray-500 text-xs">
                        © {new Date().getFullYear()} ThroneForge Studios. All rights reserved. King's Rebellion is a trademark of ThroneForge Studios.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
