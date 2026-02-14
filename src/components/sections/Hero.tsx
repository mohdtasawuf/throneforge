"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { fadeIn, staggerContainer } from "@/lib/animations";
import { ChevronRight, Play } from "lucide-react";

const Hero = () => {
    return (
        <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-studio-black">
            {/* Background Gradients */}
            <div className="absolute inset-0 bg-chess-gradient opacity-90 z-0" />

            {/* Animated Grid / Board Effect */}
            <div className="absolute inset-0 z-0 perspective-1000">
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
            </div>

            {/* Floating Particles / Glows */}
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-studio-gold/10 rounded-full blur-[128px] animate-pulse-slow" />
            <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-studio-blue/10 rounded-full blur-[96px] animate-pulse-slow delay-1000" />

            {/* Content */}
            <motion.div
                variants={staggerContainer(0.2, 0.5)}
                initial="hidden"
                animate="show"
                className="relative z-10 container mx-auto px-6 text-center flex flex-col items-center"
            >
                <motion.div variants={fadeIn("down")} className="flex items-center gap-3 mb-6">
                    <span className="h-px w-12 bg-studio-gold/50" />
                    <span className="text-studio-gold font-sans tracking-[0.2em] text-sm uppercase">
                        Strategy Redefined
                    </span>
                    <span className="h-px w-12 bg-studio-gold/50" />
                </motion.div>

                <motion.h1
                    variants={fadeIn("up")}
                    className="font-display text-5xl md:text-7xl lg:text-9xl font-bold text-white leading-tight mb-8 drop-shadow-2xl"
                >
                    KING'S <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-b from-studio-gold to-studio-gold-dim">
                        REBELLION
                    </span>
                </motion.h1>

                <motion.p
                    variants={fadeIn("up")}
                    className="text-gray-400 text-lg md:text-xl max-w-2xl mb-12 leading-relaxed"
                >
                    A new era of chess begins. Command new pieces, master the
                    <span className="text-studio-blue mx-1">Anti-Stalemate</span>
                    rule, and forge your legacy in the ultimate tactical warfare.
                </motion.p>

                <motion.div
                    variants={fadeIn("up")}
                    className="flex flex-col md:flex-row items-center gap-6"
                >
                    <Button size="lg" className="shadow-studio-gold/20 shadow-lg group">
                        <span>DOWNLOAD BETA</span>
                        <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </Button>
                    <Button variant="secondary" size="lg" className="group">
                        <Play className="mr-2 w-5 h-5 fill-current" />
                        <span>WATCH TRAILER</span>
                    </Button>
                </motion.div>
            </motion.div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2, duration: 1 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
            >
                <span className="text-gray-500 text-xs tracking-widest uppercase">
                    Scroll to Explore
                </span>
                <div className="w-px h-12 bg-gradient-to-b from-studio-gold to-transparent" />
            </motion.div>
        </section>
    );
};

export default Hero;
