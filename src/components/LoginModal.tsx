// File: LoginModal.tsx (Dark Theme)
import { motion, AnimatePresence } from "motion/react";
import { X } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";

interface LoginModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSwitchToSignup: () => void;
}

export function LoginModal({ isOpen, onClose, onSwitchToSignup }: LoginModalProps) {
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Handle login logic here
        console.log("Login submitted");
        onClose();
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        onClick={onClose}
                    />

                    {/* Modal */}
                    <div className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none">
                        <motion.div
                            className="bg-[#1A1A1D] rounded-3xl p-10 w-[440px] border border-[#2D2D32] shadow-[0_20px_60px_rgba(0,0,0,0.5)] pointer-events-auto relative overflow-hidden"
                            initial={{ opacity: 0, scale: 0.96, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.96, y: 20 }}
                            transition={{ duration: 0.28, ease: [0.4, 0, 0.2, 1] }}
                        >
                            {/* Dark background */}
                            <div className="absolute inset-0 bg-[#1A1A1D] -z-10" />

                            {/* Subtle background pattern */}
                            <div className="absolute inset-0 opacity-5 pointer-events-none">
                                <div className="absolute inset-0 bg-linear-to-br from-[#7C3AED] to-[#F59E0B] mix-blend-overlay"></div>
                            </div>

                            {/* Close button */}
                            <button
                                onClick={onClose}
                                className="absolute top-6 right-6 w-8 h-8 rounded-full hover:bg-[#2D2D32] flex items-center justify-center transition-colors"
                            >
                                <X className="w-5 h-5 text-[#A1A1AA]" />
                            </button>

                            <motion.h2
                                className="text-white mb-2"
                                style={{ fontFamily: "'Playfair Display', serif", fontSize: "32px" }}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.4, delay: 0.1 }}
                            >
                                Welcome Back to AmethyHR
                            </motion.h2>

                            <motion.p
                                className="text-[#A1A1AA] mb-8"
                                style={{ fontSize: "14px" }}
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ duration: 0.4, delay: 0.15 }}
                            >
                                Continue your journey toward balanced hiring.
                            </motion.p>

                            <form onSubmit={handleSubmit} className="space-y-5">
                                <motion.div
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.4, delay: 0.2 }}
                                >
                                    <Label htmlFor="email" className="text-[#E5E5E5] mb-2 block">
                                        Email
                                    </Label>
                                    <Input
                                        id="email"
                                        type="email"
                                        placeholder="your@email.com"
                                        className="h-12 rounded-xl border-[#2D2D32] focus:border-[#7C3AED] focus:ring-[#7C3AED]/20 transition-all bg-[#0E0E12] text-white placeholder-[#A1A1AA]"
                                    />
                                </motion.div>

                                <motion.div
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.4, delay: 0.25 }}
                                >
                                    <Label htmlFor="password" className="text-[#E5E5E5] mb-2 block">
                                        Password
                                    </Label>
                                    <Input
                                        id="password"
                                        type="password"
                                        placeholder="••••••••"
                                        className="h-12 rounded-xl border-[#2D2D32] focus:border-[#7C3AED] focus:ring-[#7C3AED]/20 transition-all bg-[#0E0E12] text-white placeholder-[#A1A1AA]"
                                    />
                                </motion.div>

                                <motion.div
                                    className="flex items-center justify-between text-sm"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ duration: 0.4, delay: 0.3 }}
                                >
                                    <button type="button" className="text-[#7C3AED] hover:text-[#8B5CF6] transition-colors">
                                        Forgot password?
                                    </button>
                                </motion.div>

                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.4, delay: 0.35 }}
                                >
                                    <Button
                                        type="submit"
                                        className="w-full h-12 bg-linear-to-r from-[#7C3AED] to-[#8B5CF6] hover:from-[#8B5CF6] hover:to-[#7C3AED] hover:shadow-[0_0_30px_rgba(124,58,237,0.5)] transition-all duration-300 rounded-xl text-white font-medium"
                                    >
                                        Continue to AmethyHR
                                    </Button>
                                </motion.div>
                            </form>

                            <motion.div
                                className="text-center text-[#A1A1AA] mt-6 pt-6 border-t border-[#2D2D32]"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ duration: 0.4, delay: 0.4 }}
                            >
                                <p className="text-sm">
                                    New to AmethyHR?{" "}
                                    <button
                                        onClick={() => {
                                            onClose();
                                            onSwitchToSignup();
                                        }}
                                        className="text-[#F59E0B] hover:text-[#FBBF24] font-medium transition-colors"
                                    >
                                        Start Your 30-Day Free Trial
                                    </button>
                                </p>
                            </motion.div>



                        </motion.div>
                    </div>
                </>
            )}
        </AnimatePresence>
    );
}