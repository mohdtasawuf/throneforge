"use client";

import { motion } from "framer-motion";
import { fadeIn } from "@/lib/animations";
import { Button } from "@/components/ui/Button";

const About = () => {
    return (
        <section id="studio" className="py-24 bg-studio-black relative overflow-hidden">
            {/* Decorative Circle */}
            <div className="absolute -left-64 top-1/4 w-[500px] h-[500px] border border-studio-gold/10 rounded-full animate-spin-slow" />

            <div className="container mx-auto px-6 relative z-10 flex flex-col md:flex-row items-center gap-16">
                <motion.div
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                    variants={fadeIn("right")}
                    className="md:w-1/2"
                >
                    <span className="text-studio-gold text-sm tracking-widest uppercase font-bold mb-2 block">
                        The Studio
                    </span>
                    <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">
                        FORGING <span className="text-white">LEGENDS</span>
                    </h2>
                    <p className="text-gray-400 text-lg leading-relaxed mb-6">
                        ThroneForge Studios was founded with a singular mission: to resurrect the golden age of strategy games. We believe that games should demand intellect, reward creativity, and respect the player's time.
                    </p>
                    <p className="text-gray-400 text-lg leading-relaxed mb-8">
                        King's Rebellion is just the beginning. Our roadmap includes cross-platform play, ranked matchmaking seasons, and a community-driven map editor.
                    </p>
                    <Button>READ OUR MANIFESTO</Button>
                </motion.div>

                <motion.div
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                    variants={fadeIn("left")}
                    className="md:w-1/2 relative"
                >
                    <div className="relative z-10 bg-studio-slate p-8 rounded-lg border border-white/10 shadow-2xl">
                        <div className="flex items-center gap-4 mb-6">
                            <div className="w-3 h-3 rounded-full bg-red-500" />
                            <div className="w-3 h-3 rounded-full bg-yellow-500" />
                            <div className="w-3 h-3 rounded-full bg-green-500" />
                        </div>
                        <code className="text-sm font-mono text-gray-300">
                            <span className="text-purple-400">class</span> <span className="text-yellow-400">ThroneForge</span> <span className="text-white">{"{"}</span><br />
                            &nbsp;&nbsp;<span className="text-purple-400">mission</span>: <span className="text-green-400">"RedefineStrategy"</span>;<br />
                            &nbsp;&nbsp;<span className="text-purple-400">passion</span>: <span className="text-blue-400">Infinity</span>;<br />
                            &nbsp;&nbsp;<span className="text-purple-400">launchDate</span>: <span className="text-green-400">2026</span>;<br />
                            <span className="text-white">{"}"}</span>
                        </code>
                    </div>
                    {/* Glow behind code block */}
                    <div className="absolute inset-0 bg-studio-gold/20 blur-[50px] -z-10" />
                </motion.div>
            </div>
        </section>
    );
};

export default About;
