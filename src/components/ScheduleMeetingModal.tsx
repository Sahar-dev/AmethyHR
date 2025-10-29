import { motion, AnimatePresence } from "motion/react";
import {
    X,
    Calendar,
    Clock,
    Users,
    Star,
    Quote,
    User,
    Mail,
    Building,
    Phone,
    ChevronDown,
    Check,
    Zap,
    Target,
    BarChart3
} from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { useState } from "react";

export function ScheduleMeetingModal({
    isOpen,
    onClose,
}: {
    isOpen: boolean;
    onClose: () => void;
}) {
    const [selectedDate, setSelectedDate] = useState<string>("");
    const [selectedTime, setSelectedTime] = useState<string>("");
    const [isDateOpen, setIsDateOpen] = useState(false);
    const [isTimeOpen, setIsTimeOpen] = useState(false);

    // Generate next 14 days for dropdown
    const dateOptions = Array.from({ length: 14 }, (_, i) => {
        const date = new Date();
        date.setDate(date.getDate() + i + 1);
        return {
            value: date.toISOString().split('T')[0],
            label: date.toLocaleDateString('en-US', {
                weekday: 'short',
                month: 'short',
                day: 'numeric'
            })
        };
    });

    const timeOptions = [
        "09:00 AM", "09:30 AM", "10:00 AM", "10:30 AM",
        "11:00 AM", "11:30 AM", "02:00 PM", "02:30 PM",
        "03:00 PM", "03:30 PM", "04:00 PM", "04:30 PM"
    ];

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log("Demo booked!");
        onClose();
    };

    const getSelectedDateLabel = () => {
        if (!selectedDate) return "Select date";
        const date = new Date(selectedDate);
        // Re-adjusting the date to avoid timezone issues when parsing
        const utcDate = new Date(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate());
        return utcDate.toLocaleDateString('en-US', {
            weekday: 'short',
            month: 'short',
            day: 'numeric',
            timeZone: 'UTC' // Specify UTC to match ISO string
        });
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    <motion.div
                        className="fixed inset-0 bg-black/80 backdrop-blur-sm z-55"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        onClick={onClose}
                    />

                    <div className="fixed inset-0 flex items-center justify-center z-60 p-4">
                        <motion.div
                            onClick={(e) => e.stopPropagation()}
                            className="relative bg-[#1A1A1D] rounded-3xl w-full max-w-6xl border border-[#2D2D32] shadow-[0_25px_80px_-12px_rgba(0,0,0,0.6)] overflow-hidden max-h-[90vh] grid grid-cols-1 lg:grid-cols-2"
                            initial={{ opacity: 0, scale: 0.96, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.96, y: 20 }}
                            transition={{ duration: 0.3 }}
                        >
                            {/* Background effects */}
                            <div className="absolute inset-0 opacity-5 pointer-events-none">
                                <div className="absolute inset-0bg-linear-to-br from-[#7C3AED] to-[#F59E0B] mix-blend-overlay" />
                            </div>



                            {/* Close button */}
                            <button
                                onClick={onClose}
                                className="absolute top-6 right-6 w-8 h-8 rounded-full hover:bg-[#2D2D32] flex items-center justify-center transition-colors z-10 group"
                            >
                                <X className="w-5 h-5 text-[#A1A1AA] group-hover:text-white" />
                            </button>

                            {/* LEFT SIDE — Enhanced Value Pitch */}
                            {/* --- SCROLL FIX 1: Added min-h-0 --- */}
                            <div className="relative p-12 bg-linear-to-br from-[#0E0E12] to-[#1A1A1D] border-r border-[#2D2D32] flex flex-col justify-between text-white overflow-hidden min-h-0">
                                {/* Background pattern */}
                                <div className="absolute inset-0 opacity-[0.02]">
                                    <div className="absolute inset-0" style={{
                                        backgroundImage: `radial-gradient(circle at 25% 25%, #7C3AED 0%, transparent 50%), radial-gradient(circle at 75% 75%, #F59E0B 0%, transparent 50%)`
                                    }} />
                                </div>

                                <div className="relative z-10">
                                    {/* Header with improved hierarchy */}
                                    <div className="mb-8">
                                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#7C3AED]/20 border border-[#7C3AED]/30 mb-6">
                                            <Zap className="w-4 h-4 text-[#7C3AED]" />
                                            <span className="text-sm text-[#7C3AED] font-medium">Personalized Demo</span>
                                        </div>

                                        <h2
                                            className="text-4xl font-serif mb-4 leading-tight"
                                            style={{ fontFamily: "'Playfair Display', serif" }}
                                        >
                                            See AmethyHR
                                            <span className="block bg-linear-to-br from-[#F59E0B] to-[#FBBF24] bg-clip-text text-transparent">
                                                In Action
                                            </span>
                                        </h2>

                                        <p className="text-lg text-[#A1A1AA] mb-8 leading-relaxed">
                                            Get a personalized walkthrough of how AmethyHR balances AI efficiency with human intuition to transform your hiring.
                                        </p>
                                    </div>

                                    {/* Value propositions */}
                                    <div className="space-y-4 mb-8">
                                        {[
                                            { icon: Target, text: "See real candidate matches in your industry" },
                                            { icon: BarChart3, text: "Understand our bias-detection algorithms" },
                                            { icon: Users, text: "Learn how top teams save 20+ hours weekly" }
                                        ].map((item, index) => (
                                            <motion.div
                                                key={index}
                                                initial={{ opacity: 0, x: -20 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                transition={{ delay: index * 0.1 }}
                                                className="flex items-center gap-3 group"
                                            >
                                                <div className="w-8 h-8 rounded-full bg-linear-to-br from-[#7C3AED] to-[#8B5CF6] flex items-center justify-center group-hover:scale-110 transition-transform">
                                                    <item.icon className="w-4 h-4 text-white" />
                                                </div>
                                                <span className="text-[#E5E5E5] group-hover:text-white transition-colors">{item.text}</span>
                                            </motion.div>
                                        ))}
                                    </div>
                                </div>

                                {/* Bottom accent */}
                                <div className="relative z-10">
                                    <div className="flex items-center justify-between text-sm text-[#A1A1AA]">
                                        <div className="flex items-center gap-2">
                                            <div className="w-2 h-2 bg-[#7C3AED] rounded-full animate-pulse" />
                                            <span>30-minute personalized session</span>
                                        </div>
                                        <div className="flex items-center gap-1">
                                            <Users className="w-4 h-4" />
                                            <span>1-5 attendees</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* RIGHT SIDE — Improved Form */}
                            <div className="p-8 flex flex-col min-h-0">
                                <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar">
                                    <form onSubmit={handleSubmit} className="space-y-6">
                                        {/* Schedule Section */}
                                        <div className="space-y-4">
                                            <h3 className="text-white text-lg font-medium flex items-center gap-2">
                                                <Calendar className="w-5 h-5 text-[#F59E0B]" />
                                                Schedule Your Session
                                            </h3>

                                            {/* --- LAYOUT FIX 1: Added grid for Date/Time --- */}
                                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                                                {/* Date Dropdown */}
                                                <div className="space-y-2">
                                                    <Label className="text-[#E5E5E5] text-sm">
                                                        Preferred Date
                                                    </Label>
                                                    <div className="relative">
                                                        <button
                                                            type="button"
                                                            onClick={() => setIsDateOpen(!isDateOpen)}
                                                            className="w-full h-12 px-4 rounded-xl border border-[#2D2D32] bg-[#0E0E12] text-white text-left flex items-center justify-between hover:border-[#7C3AED] transition-colors"
                                                        >
                                                            <span className={selectedDate ? "text-white" : "text-[#A1A1AA]"}>
                                                                {getSelectedDateLabel()}
                                                            </span>
                                                            <ChevronDown className={`w-4 h-4 text-[#A1A1AA] transition-transform ${isDateOpen ? 'rotate-180' : ''}`} />
                                                        </button>

                                                        {isDateOpen && (
                                                            <div className="absolute top-full left-0 right-0 mt-1 bg-[#0E0E12] border border-[#2D2D32] rounded-xl shadow-lg z-20 max-h-60 overflow-y-auto">
                                                                {dateOptions.map((option) => (
                                                                    <button
                                                                        key={option.value}
                                                                        type="button"
                                                                        onClick={() => {
                                                                            setSelectedDate(option.value);
                                                                            setIsDateOpen(false);
                                                                        }}
                                                                        className="w-full px-4 py-3 text-left text-white hover:bg-[#1A1A1D] flex items-center justify-between border-b border-[#2D2D32] last:border-b-0"
                                                                    >
                                                                        <span>{option.label}</span>
                                                                        {selectedDate === option.value && (
                                                                            <Check className="w-4 h-4 text-[#7C3AED]" />
                                                                        )}
                                                                    </button>
                                                                ))}
                                                            </div>
                                                        )}
                                                    </div>
                                                </div>

                                                {/* Time Dropdown */}
                                                <div className="space-y-2">
                                                    <Label className="text-[#E5E5E5] text-sm">
                                                        Preferred Time (EST)
                                                    </Label>
                                                    <div className="relative">
                                                        <button
                                                            type="button"
                                                            onClick={() => setIsTimeOpen(!isTimeOpen)}
                                                            className="w-full h-12 px-4 rounded-xl border border-[#2D2D32] bg-[#0E0E12] text-left flex items-center justify-between hover:border-[#7C3AED] transition-colors"
                                                        >
                                                            <span className={selectedTime ? "text-white" : "text-[#A1A1AA]"}>
                                                                {selectedTime || "Select time"}
                                                            </span>
                                                            <ChevronDown className={`w-4 h-4 text-[#A1A1AA] transition-transform ${isTimeOpen ? 'rotate-180' : ''}`} />
                                                        </button>

                                                        {isTimeOpen && (
                                                            <div className="absolute top-full left-0 right-0 mt-1 bg-[#0E0E12] border border-[#2D2D32] rounded-xl shadow-lg z-20 max-h-60 overflow-y-auto">
                                                                {timeOptions.map((time) => (
                                                                    <button
                                                                        key={time}
                                                                        type="button"
                                                                        onClick={() => {
                                                                            setSelectedTime(time);
                                                                            setIsTimeOpen(false);
                                                                        }}
                                                                        className="w-full px-4 py-3 text-left text-white hover:bg-[#1A1A1D] flex items-center justify-between border-b border-[#2D2D32] last:border-b-0"
                                                                    >
                                                                        <span>{time}</span>
                                                                        {selectedTime === time && (
                                                                            <Check className="w-4 h-4 text-[#7C3AED]" />
                                                                        )}
                                                                    </button>
                                                                ))}
                                                            </div>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>


                                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                                                <div>
                                                    <Label htmlFor="fname" className="text-[#E5E5E5] text-sm mb-2 block">
                                                        First Name
                                                    </Label>
                                                    <Input
                                                        id="fname"
                                                        placeholder="John"
                                                        className="h-12 rounded-xl border-[#2D2D32] focus:border-[#7C3AED] focus:ring-[#7C3AED]/20 bg-[#0E0E12] text-white placeholder-[#A1A1AA] transition-all"
                                                        required
                                                    />
                                                </div>
                                                <div>
                                                    <Label htmlFor="lname" className="text-[#E5E5E5] text-sm mb-2 block">
                                                        Last Name
                                                    </Label>
                                                    <Input
                                                        id="lname"
                                                        placeholder="Doe"
                                                        className="h-12 rounded-xl border-[#2D2D32] focus:border-[#7C3AED] focus:ring-[#7C3AED]/20 bg-[#0E0E12] text-white placeholder-[#A1A1AA] transition-all"
                                                        required
                                                    />
                                                </div>
                                            </div>

                                            <div>
                                                <Label htmlFor="email" className="text-[#E5E5E5] text-sm mb-2 block">
                                                    <Mail className="w-4 h-4 inline mr-2" />
                                                    Work Email
                                                </Label>
                                                <Input
                                                    id="email"
                                                    type="email"
                                                    placeholder="john@company.com"
                                                    className="h-12 rounded-xl border-[#2D2D32] focus:border-[#7C3AED] focus:ring-[#7C3AED]/20 bg-[#0E0E12] text-white placeholder-[#A1A1AA] transition-all"
                                                    required
                                                />
                                            </div>

                                            {/* --- LAYOUT FIX 2: Added grid for Phone/Company --- */}
                                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                                                <div>
                                                    <Label htmlFor="phone" className="text-[#E5E5E5] text-sm mb-2 block">
                                                        <Phone className="w-4 h-4 inline mr-2" />
                                                        Phone (Optional)
                                                    </Label>
                                                    <Input
                                                        id="phone"
                                                        type="tel"
                                                        placeholder="+1 (555) 000-0000"
                                                        className="h-12 rounded-xl border-[#2D2D32] focus:border-[#7C3AED] focus:ring-[#7C3AED]/20 bg-[#0E0E12] text-white placeholder-[#A1A1AA] transition-all"
                                                    />
                                                </div>

                                                <div>
                                                    <Label htmlFor="company" className="text-[#E5E5E5] text-sm mb-2 block">
                                                        <Building className="w-4 h-4 inline mr-2" />
                                                        Company
                                                    </Label>
                                                    <Input
                                                        id="company"
                                                        placeholder="Your company name"
                                                        className="h-12 rounded-xl border-[#2D2D32] focus:border-[#7C3AED] focus:ring-[#7C3AED]/20 bg-[#0E0E12] text-white placeholder-[#A1A1AA] transition-all"
                                                        required
                                                    />
                                                </div>
                                            </div>
                                        </div>


                                        {/* CTA Button */}
                                        <Button
                                            type="submit"
                                            className="w-full h-14 bbg-linear-to-br from-[#7C3AED] to-[#8B5CF6] hover:from-[#8B5CF6] hover:to-[#7C3AED] hover:shadow-[0_0_30px_rgba(124,58,237,0.5)] text-white rounded-xl font-medium text-lg transition-all duration-300 group"
                                        >
                                            <Calendar className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
                                            Schedule My Demo
                                        </Button>

                                        <p className="text-center text-[#A1A1AA] text-sm mt-4!">
                                            You'll receive a calendar invitation immediately after booking
                                        </p>
                                    </form>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </>
            )}
        </AnimatePresence>
    );
}