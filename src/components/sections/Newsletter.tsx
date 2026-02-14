"use client";

import { motion } from "framer-motion";
import { fadeIn } from "@/lib/animations";
import { Button } from "@/components/ui/Button";
import { Mail } from "lucide-react";

const Newsletter = () => {
    return (
        <section className="py-24 bg-studio-slate relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-studio-gold/5 via-transparent to-transparent" />

            <div className="container mx-auto px-6 relative z-10 text-center">
                <motion.div
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                    variants={fadeIn("up")}
                    className="max-w-2xl mx-auto"
                >
                    <Mail className="w-12 h-12 text-studio-gold mx-auto mb-6" />
                    <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">
                        JOIN THE <span className="text-studio-gold">VANGUARD</span>
                    </h2>
                    <p className="text-gray-400 mb-8">
                        Sign up for the ThroneForge newsletter to get exclusive beta access, development updates, and in-game rewards.
                    </p>

                    <form className="flex flex-col md:flex-row gap-4 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
                        <input
                            type="email"
                            placeholder="Enter your email"
                            className="flex-1 bg-studio-black/50 border border-white/10 rounded-sm px-6 py-3 text-white focus:outline-none focus:border-studio-gold/50 focus:bg-studio-black transition-all"
                        />
                        <Button size="md" className="whitespace-nowrap">JOIN NOW</Button>
                    </form>

                    <p className="text-xs text-gray-500 mt-4">
                        We respect your privacy. Unsubscribe at any time.
                    </p>
                </motion.div>
            </div>
        </section>
    );
};

export default Newsletter;
