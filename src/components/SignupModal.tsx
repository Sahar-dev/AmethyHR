// File: SignupModal.tsx (Dark Theme)
import { motion, AnimatePresence } from "motion/react";
import { X, Check } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { useState } from "react";

interface SignupModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSwitchToLogin: () => void;
}

export function SignupModal({ isOpen, onClose, onSwitchToLogin }: SignupModalProps) {
    const [step, setStep] = useState(1);
    const [showSuccess, setShowSuccess] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (step < 3) {
            setStep(step + 1);
        } else {
            setShowSuccess(true);
            setTimeout(() => {
                onClose();
                setStep(1);
                setShowSuccess(false);
            }, 2500);
        }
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
                            className="bg-[#1A1A1D] rounded-3xl p-10 w-[480px] border border-[#2D2D32] shadow-[0_20px_60px_rgba(0,0,0,0.5)] pointer-events-auto relative overflow-hidden"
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

                            {!showSuccess ? (
                                <>
                                    <motion.h2
                                        className="text-white mb-2"
                                        style={{ fontFamily: "'Playfair Display', serif", fontSize: "32px" }}
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.4, delay: 0.1 }}
                                    >
                                        Begin Your Balanced Journey
                                    </motion.h2>

                                    <motion.p
                                        className="text-[#A1A1AA] mb-6"
                                        style={{ fontSize: "14px" }}
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        transition={{ duration: 0.4, delay: 0.15 }}
                                    >
                                        Step {step} of 3 · 30-Day Free Trial
                                    </motion.p>

                                    {/* Progress bar */}
                                    <div className="w-full h-1 bg-[#2D2D32] rounded-full mb-8 overflow-hidden">
                                        <motion.div
                                            className="h-full bg-linear-to-r from-[#7C3AED] to-[#F59E0B]"
                                            initial={{ width: "0%" }}
                                            animate={{ width: `${(step / 3) * 100}%` }}
                                            transition={{ duration: 0.5, ease: "easeOut" }}
                                        />
                                    </div>

                                    <form onSubmit={handleSubmit} className="space-y-5">
                                        <AnimatePresence mode="wait">
                                            {step === 1 && (
                                                <motion.div
                                                    key="step1"
                                                    initial={{ opacity: 0, x: 20 }}
                                                    animate={{ opacity: 1, x: 0 }}
                                                    exit={{ opacity: 0, x: -20 }}
                                                    transition={{ duration: 0.3 }}
                                                    className="space-y-5"
                                                >
                                                    <div>
                                                        <Label htmlFor="name" className="text-[#E5E5E5] mb-2 block">
                                                            Full Name
                                                        </Label>
                                                        <Input
                                                            id="name"
                                                            placeholder="Your name"
                                                            className="h-12 rounded-xl border-[#2D2D32] focus:border-[#7C3AED] focus:ring-[#7C3AED]/20 transition-all bg-[#0E0E12] text-white placeholder-[#A1A1AA]"
                                                        />
                                                    </div>
                                                    <div>
                                                        <Label htmlFor="signup-email" className="text-[#E5E5E5] mb-2 block">
                                                            Email
                                                        </Label>
                                                        <Input
                                                            id="signup-email"
                                                            type="email"
                                                            placeholder="your@email.com"
                                                            className="h-12 rounded-xl border-[#2D2D32] focus:border-[#7C3AED] focus:ring-[#7C3AED]/20 transition-all bg-[#0E0E12] text-white placeholder-[#A1A1AA]"
                                                        />
                                                    </div>
                                                    <div>
                                                        <Label htmlFor="signup-password" className="text-[#E5E5E5] mb-2 block">
                                                            Password
                                                        </Label>
                                                        <Input
                                                            id="signup-password"
                                                            type="password"
                                                            placeholder="Create a strong password"
                                                            className="h-12 rounded-xl border-[#2D2D32] focus:border-[#7C3AED] focus:ring-[#7C3AED]/20 transition-all bg-[#0E0E12] text-white placeholder-[#A1A1AA]"
                                                        />
                                                    </div>
                                                </motion.div>
                                            )}

                                            {step === 2 && (
                                                <motion.div
                                                    key="step2"
                                                    initial={{ opacity: 0, x: 20 }}
                                                    animate={{ opacity: 1, x: 0 }}
                                                    exit={{ opacity: 0, x: -20 }}
                                                    transition={{ duration: 0.3 }}
                                                    className="space-y-5"
                                                >
                                                    <div>
                                                        <Label htmlFor="company" className="text-[#E5E5E5] mb-2 block">
                                                            Company Name
                                                        </Label>
                                                        <Input
                                                            id="company"
                                                            placeholder="Your company"
                                                            className="h-12 rounded-xl border-[#2D2D32] focus:border-[#7C3AED] focus:ring-[#7C3AED]/20 transition-all bg-[#0E0E12] text-white placeholder-[#A1A1AA]"
                                                        />
                                                    </div>
                                                    <div>
                                                        <Label htmlFor="team-size" className="text-[#E5E5E5] mb-2 block">
                                                            Team Size
                                                        </Label>
                                                        <select
                                                            id="team-size"
                                                            className="w-full h-12 rounded-xl border border-[#2D2D32] focus:border-[#7C3AED] focus:ring-[#7C3AED]/20 bg-[#0E0E12] px-4 text-white placeholder-[#A1A1AA]"
                                                        >
                                                            <option value="" className="bg-[#0E0E12]">Select team size</option>
                                                            <option value="1-10" className="bg-[#0E0E12]">1-10 employees</option>
                                                            <option value="11-50" className="bg-[#0E0E12]">11-50 employees</option>
                                                            <option value="51-200" className="bg-[#0E0E12]">51-200 employees</option>
                                                            <option value="201-500" className="bg-[#0E0E12]">201-500 employees</option>
                                                            <option value="501+" className="bg-[#0E0E12]">501+ employees</option>
                                                        </select>
                                                    </div>
                                                    <div>
                                                        <Label htmlFor="industry" className="text-[#E5E5E5] mb-2 block">
                                                            Industry
                                                        </Label>
                                                        <Input
                                                            id="industry"
                                                            placeholder="Technology, Healthcare, etc."
                                                            className="h-12 rounded-xl border-[#2D2D32] focus:border-[#7C3AED] focus:ring-[#7C3AED]/20 transition-all bg-[#0E0E12] text-white placeholder-[#A1A1AA]"
                                                        />
                                                    </div>
                                                </motion.div>
                                            )}

                                            {step === 3 && (
                                                <motion.div
                                                    key="step3"
                                                    initial={{ opacity: 0, x: 20 }}
                                                    animate={{ opacity: 1, x: 0 }}
                                                    exit={{ opacity: 0, x: -20 }}
                                                    transition={{ duration: 0.3 }}
                                                >
                                                    <Label className="text-[#E5E5E5] mb-4 block">
                                                        What quality matters most in your hires?
                                                    </Label>
                                                    <RadioGroup defaultValue="balance" className="space-y-3">
                                                        {[
                                                            { value: "balance", label: "Cultural fit and technical skills in balance" },
                                                            { value: "innovation", label: "Innovation and creative thinking" },
                                                            { value: "empathy", label: "Emotional intelligence and empathy" },
                                                            { value: "expertise", label: "Deep domain expertise" },
                                                        ].map((option) => (
                                                            <div
                                                                key={option.value}
                                                                className="flex items-center space-x-3 p-4 rounded-xl border border-[#2D2D32] hover:border-[#7C3AED] transition-colors cursor-pointer bg-[#0E0E12]"
                                                            >
                                                                <RadioGroupItem value={option.value} id={option.value} className="text-[#7C3AED]" />
                                                                <Label
                                                                    htmlFor={option.value}
                                                                    className="cursor-pointer text-[#E5E5E5] flex-1"
                                                                    style={{ fontSize: "14px" }}
                                                                >
                                                                    {option.label}
                                                                </Label>
                                                            </div>
                                                        ))}
                                                    </RadioGroup>
                                                </motion.div>
                                            )}
                                        </AnimatePresence>

                                        <Button
                                            type="submit"
                                            className="w-full h-12 bg-linear-to-r from-[#7C3AED] to-[#8B5CF6] hover:from-[#8B5CF6] hover:to-[#7C3AED] hover:shadow-[0_0_30px_rgba(124,58,237,0.5)] transition-all duration-300 rounded-xl text-white font-medium mt-6"
                                        >
                                            {step === 3 ? "Start Free Trial" : "Continue"}
                                        </Button>
                                    </form>

                                    <motion.div
                                        className="text-center text-[#A1A1AA] mt-6 pt-6 border-t border-[#2D2D32]"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        transition={{ duration: 0.4, delay: 0.4 }}
                                    >
                                        <p className="text-sm">
                                            Already have an account?{" "}
                                            <button
                                                onClick={() => {
                                                    onClose();
                                                    onSwitchToLogin();
                                                }}
                                                className="text-[#F59E0B] hover:text-[#FBBF24] font-medium transition-colors"
                                            >
                                                Sign In
                                            </button>
                                        </p>
                                    </motion.div>
                                </>
                            ) : (
                                <motion.div
                                    className="flex flex-col items-center justify-center py-12"
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ duration: 0.5 }}
                                >
                                    <motion.div
                                        className="w-20 h-20 rounded-full bg-linear-to-br from-[#7C3AED] to-[#F59E0B] flex items-center justify-center mb-6"
                                        animate={{
                                            rotate: 360,
                                        }}
                                        transition={{
                                            duration: 1,
                                            ease: "easeOut",
                                        }}
                                    >
                                        <Check className="w-10 h-10 text-white" />
                                    </motion.div>

                                    <h3
                                        className="text-white mb-2 text-center"
                                        style={{ fontFamily: "'Playfair Display', serif", fontSize: "28px" }}
                                    >
                                        Welcome to AmethyHR
                                    </h3>
                                    <p className="text-[#A1A1AA] text-center" style={{ fontSize: "16px" }}>
                                        Your 30-day free trial has started!
                                    </p>

                                    {/* Confetti particles */}
                                    {[...Array(12)].map((_, i) => (
                                        <motion.div
                                            key={i}
                                            className="absolute w-2 h-2 bg-[#F59E0B] rounded-full"
                                            initial={{
                                                x: 0,
                                                y: 0,
                                                opacity: 1,
                                            }}
                                            animate={{
                                                x: Math.cos((i / 12) * Math.PI * 2) * 100,
                                                y: Math.sin((i / 12) * Math.PI * 2) * 100,
                                                opacity: 0,
                                            }}
                                            transition={{
                                                duration: 1.2,
                                                ease: "easeOut",
                                            }}
                                        />
                                    ))}
                                </motion.div>
                            )}


                        </motion.div>
                    </div>
                </>
            )}
        </AnimatePresence>
    );
}