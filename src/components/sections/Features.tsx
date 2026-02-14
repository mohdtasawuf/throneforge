"use client";

import { motion } from "framer-motion";
import { fadeIn, staggerContainer } from "@/lib/animations";
import { Shield, Zap, RefreshCw } from "lucide-react";

const FeatureCard = ({ icon: Icon, title, description, delay }: any) => (
    <motion.div
        variants={fadeIn("up", delay)}
        className="bg-white/5 border border-white/10 p-8 rounded-lg hover:border-studio-gold/50 hover:bg-studio-slate/50 transition-all group backdrop-blur-sm"
    >
        <div className="w-12 h-12 bg-studio-gold/10 rounded-full flex items-center justify-center mb-6 group-hover:bg-studio-gold/20 transition-colors">
            <Icon className="text-studio-gold w-6 h-6" />
        </div>
        <h3 className="font-display text-xl text-white font-bold mb-3 tracking-wide group-hover:text-studio-gold transition-colors">
            {title}
        </h3>
        <p className="text-gray-400 text-sm leading-relaxed mb-4">
            {description}
        </p>
        <div className="h-0.5 w-12 bg-white/10 group-hover:w-full group-hover:bg-studio-gold/50 transition-all duration-500" />
    </motion.div>
);

const Features = () => {
    const features = [
        {
            icon: Zap,
            title: "Queen + Knight Movement",
            description:
                "The King enters the fray. Experience a revolutionary mobility mechanic where your Royal piece commands the power of both Queen and Knight, enabling aggressive leadership.",
        },
        {
            icon: Shield,
            title: "Tactical AI",
            description:
                "Face an opponent that learns. Our adaptive neural network analyzes your playstyle in real-time, punishing mistakes and offering grandmaster-level challenges.",
        },
        {
            icon: RefreshCw,
            title: "Anti-Stalemate Rule",
            description:
                "No more draws. In King's Rebellion, passivity is defeat. If a player has no legal moves, the opposing aggressor claims victory. Aggression is rewarded.",
        },
    ];

    return (
        <section id="features" className="py-24 bg-studio-black relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-0 right-0 w-1/3 h-full bg-studio-gold/5 blur-[100px]" />
            <div className="absolute bottom-0 left-0 w-1/3 h-full bg-studio-blue/5 blur-[100px]" />

            <div className="container mx-auto px-6 relative z-10">
                <motion.div
                    variants={staggerContainer()}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.1 }}
                    className="text-center mb-16"
                >
                    <motion.span variants={fadeIn("down")} className="text-studio-gold text-sm tracking-widest uppercase font-bold mb-2 block">
                        Core Mechanics
                    </motion.span>
                    <motion.h2 variants={fadeIn("up")} className="text-4xl md:text-5xl font-display font-bold text-white mb-6">
                        REWRITE THE <span className="text-studio-blue text-glow">RULES</span>
                    </motion.h2>
                    <motion.p variants={fadeIn("up", 0.1)} className="text-gray-400 max-w-2xl mx-auto">
                        Forget what you know about classic chess. We've evolved the game to favor
                        bold strategies and decisive tactical warfare.
                    </motion.p>
                </motion.div>

                <motion.div
                    variants={staggerContainer()}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.1 }}
                    className="grid grid-cols-1 md:grid-cols-3 gap-8"
                >
                    {features.map((feature, index) => (
                        <FeatureCard key={index} {...feature} delay={index * 0.2} />
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default Features;
