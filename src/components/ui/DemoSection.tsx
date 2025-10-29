// File: DemoSection.tsx
import { motion } from "motion/react";
import { Calendar, Video, Clock } from "lucide-react";
import { Button } from "./button";
import { useState } from "react";

export function DemoSection() {
    const [hovered, setHovered] = useState(false);

    return (
        <section className="relative py-32 overflow-hidden" style={{ background: '#1A1A1D' }}>
            <div className="container mx-auto px-16 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="space-y-8"
                    >
                        <h2 className="text-[48px] text-white" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400 }}>
                            See AmethyHR in Action
                        </h2>

                        <p className="text-[20px] text-[#A1A1AA] leading-relaxed" style={{ fontFamily: "'Inter', sans-serif" }}>
                            Book a personalized demo and discover how AmethyHR can transform your hiring process in just 30 minutes.
                        </p>

                        <div className="space-y-4">
                            {[
                                { icon: Video, text: "Live platform walkthrough" },
                                { icon: Clock, text: "30-minute personalized session" },
                                { icon: Calendar, text: "Schedule at your convenience" }
                            ].map((item, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.5, delay: index * 0.1 }}
                                    viewport={{ once: true }}
                                    className="flex items-center gap-4"
                                >
                                    <div className="w-12 h-12 rounded-full bg-[#7C3AED] flex items-center justify-center">
                                        <item.icon className="w-6 h-6 text-white" />
                                    </div>
                                    <span className="text-white text-lg" style={{ fontFamily: "'Inter', sans-serif" }}>
                                        {item.text}
                                    </span>
                                </motion.div>
                            ))}
                        </div>

                        <motion.div
                            onHoverStart={() => setHovered(true)}
                            onHoverEnd={() => setHovered(false)}
                        >
                            <Button
                                size="lg"
                                className="group relative overflow-hidden px-8 py-6"
                                style={{
                                    background: 'linear-gradient(135deg, #F59E0B 0%, #FBBF24 100%)',
                                    color: 'white',
                                }}
                            >
                                <Calendar className="w-5 h-5 mr-2" />
                                <span className="relative z-10">Schedule Your Demo</span>
                                <motion.div
                                    className="absolute inset-0 bg-white"
                                    initial={{ x: '-100%' }}
                                    animate={{ x: hovered ? 0 : '-100%' }}
                                    transition={{ duration: 0.3 }}
                                />
                            </Button>
                        </motion.div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                        viewport={{ once: true }}
                        className="relative"
                    >
                        <motion.div
                            animate={{ y: [0, -20, 0] }}
                            transition={{
                                duration: 6,
                                repeat: Infinity,
                                ease: "easeInOut",
                            }}
                            className="glass-morphism rounded-2xl p-8"
                        >
                            <div className="space-y-6">
                                <h3 className="text-white text-2xl text-center" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 600 }}>
                                    Demo Booking
                                </h3>

                                <div className="space-y-4">
                                    {['Name', 'Company', 'Email', 'Company Size'].map((field, i) => (
                                        <motion.div
                                            key={field}
                                            initial={{ opacity: 0, y: 20 }}
                                            whileInView={{ opacity: 1, y: 0 }}
                                            transition={{ duration: 0.5, delay: 0.5 + i * 0.1 }}
                                            viewport={{ once: true }}
                                        >
                                            <label className="text-[#A1A1AA] text-sm block mb-2">{field}</label>
                                            <div className="h-12 bg-white/5 rounded-lg border border-white/10" />
                                        </motion.div>
                                    ))}

                                    <motion.div
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.5, delay: 0.9 }}
                                        viewport={{ once: true }}
                                    >
                                        <div className="h-12 rounded-lg bg-[#7C3AED] flex items-center justify-center text-white font-medium cursor-pointer hover:bg-[#8B5CF6] transition-colors">
                                            Book Demo
                                        </div>
                                    </motion.div>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}