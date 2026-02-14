"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { fadeIn } from "@/lib/animations";
import { Play } from "lucide-react";

const Gameplay = () => {
    return (
        <section id="game" className="py-24 bg-studio-slate relative">
            <div className="container mx-auto px-6">
                <motion.div
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                    variants={fadeIn("up")}
                    className="text-center mb-16"
                >
                    <span className="text-studio-gold text-sm tracking-widest uppercase font-bold mb-2 block">
                        In-Game Footage
                    </span>
                    <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">
                        COMMAND THE <span className="text-studio-gold text-glow">BATTLEFIELD</span>
                    </h2>
                </motion.div>

                <div className="relative aspect-video w-full max-w-5xl mx-auto rounded-lg overflow-hidden border border-white/10 shadow-2xl group cursor-pointer">
                    {/* Video Placeholder / Thumbnail */}
                    <div className="absolute inset-0 bg-studio-black/50 group-hover:bg-studio-black/30 transition-colors z-10 flex items-center justify-center">
                        <motion.div
                            whileHover={{ scale: 1.1 }}
                            className="w-20 h-20 bg-studio-gold rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(212,175,55,0.4)]"
                        >
                            <Play className="w-8 h-8 text-black fill-current ml-1" />
                        </motion.div>
                    </div>

                    {/* Abstract Chess Background as placeholder */}
                    <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1529699211952-734e80c4d42b?q=80&w=2071&auto=format&fit=crop')] bg-cover bg-center grayscale opacity-50" />

                    {/* Scanlines Overlay */}
                    <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] z-20 bg-[length:100%_2px,3px_100%] pointer-events-none" />
                </div>

                <motion.div
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                    variants={fadeIn("up", 0.4)}
                    className="text-center mt-12"
                >
                    <Button variant="outline" size="lg">VIEW FULL GALLERY</Button>
                </motion.div>
            </div>
        </section>
    );
};

export default Gameplay;
