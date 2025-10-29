import { motion } from "motion/react";
import { Check, Users, Building, Crown } from "lucide-react";

const plans = [
    {
        name: "Startup",
        icon: Users,
        description: "Perfect for teams up to 50 people",
        price: "$99",
        period: "per month",
        features: [
            "Up to 50 employees",
            "Basic AI matching",
            "Email support",
            "3 job posts active",
            "Standard analytics"
        ],
        cta: "Start Free Trial",
        popular: false,
        color: "#7C3AED"
    },
    {
        name: "Growth",
        icon: Building,
        description: "For scaling companies 50-200 people",
        price: "$299",
        period: "per month",
        features: [
            "Up to 200 employees",
            "Advanced AI matching",
            "Priority support",
            "10 job posts active",
            "Advanced analytics",
            "Custom workflows"
        ],
        cta: "Start Free Trial",
        popular: true,
        color: "#8B5CF6"
    },
    {
        name: "Enterprise",
        icon: Crown,
        description: "For organizations 200+ people",
        price: "Custom",
        period: "tailored pricing",
        features: [
            "Unlimited employees",
            "Full AI matching suite",
            "24/7 dedicated support",
            "Unlimited job posts",
            "Custom analytics",
            "API access",
            "SSO integration"
        ],
        cta: "Contact Sales",
        popular: false,
        color: "#F59E0B"
    }
];

export default function PricingSection() {
    return (
        <section className="relative py-32 overflow-hidden" style={{ background: 'linear-gradient(135deg, #1a0b2e 0%, #2d1b4e 100%' }}>
            {/* Animated Background Elements */}
            <div className="absolute inset-0 overflow-hidden">
                {/* Gradient Orbs */}
                <motion.div
                    animate={{
                        x: [0, 100, 0],
                        y: [0, -50, 0],
                    }}
                    transition={{
                        duration: 20,
                        repeat: Infinity,
                        ease: "linear"
                    }}
                    className="absolute top-20 left-10 w-96 h-96 rounded-full opacity-20"
                    style={{
                        background: 'radial-gradient(circle, #7C3AED 0%, transparent 70%)',
                        filter: 'blur(80px)'
                    }}
                />
                <motion.div
                    animate={{
                        x: [0, -80, 0],
                        y: [0, 100, 0],
                    }}
                    transition={{
                        duration: 25,
                        repeat: Infinity,
                        ease: "linear"
                    }}
                    className="absolute bottom-20 right-20 w-[500px] h-[500px] rounded-full opacity-20"
                    style={{
                        background: 'radial-gradient(circle, #F59E0B 0%, transparent 70%)',
                        filter: 'blur(90px)'
                    }}
                />
                <motion.div
                    animate={{
                        x: [0, -50, 0],
                        y: [0, 80, 0],
                    }}
                    transition={{
                        duration: 18,
                        repeat: Infinity,
                        ease: "linear"
                    }}
                    className="absolute top-1/2 left-1/2 w-80 h-80 rounded-full opacity-15"
                    style={{
                        background: 'radial-gradient(circle, #8B5CF6 0%, transparent 70%)',
                        filter: 'blur(70px)'
                    }}
                />

                {/* Grid Pattern */}
                <div
                    className="absolute inset-0 opacity-[0.03]"
                    style={{
                        backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.1) 1px, transparent 1px),
                                        linear-gradient(90deg, rgba(255, 255, 255, 0.1) 1px, transparent 1px)`,
                        backgroundSize: '50px 50px'
                    }}
                />
            </div>

            <div className="container mx-auto px-16 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="text-center mb-20"
                >
                    <h2 className="text-5xl text-white mb-6 font-serif">
                        Simple, Transparent Pricing
                    </h2>
                    <p className="text-xl text-zinc-400 max-w-2xl mx-auto">
                        Choose the plan that grows with you. All plans include a 30-day free trial.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    {plans.map((plan, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: index * 0.2 }}
                            viewport={{ once: true }}
                            className="relative"
                        >
                            {plan.popular && (
                                <div className="absolute z-10 -top-4 left-1/2 transform -translate-x-1/2">
                                    <span className="bg-amber-500 text-white px-4 py-1 rounded-full text-sm font-medium">
                                        Most Popular
                                    </span>
                                </div>
                            )}

                            <motion.div
                                whileHover={{ scale: 1.02 }}
                                className="rounded-2xl p-8 h-full flex flex-col border-2 backdrop-blur-xl"
                                style={{
                                    background: 'rgba(255, 255, 255, 0.03)',
                                    borderColor: plan.popular ? plan.color : 'rgba(255, 255, 255, 0.1)',
                                }}
                            >
                                <div className="flex items-center gap-3 mb-4">
                                    <div
                                        className="w-12 h-12 rounded-full flex items-center justify-center"
                                        style={{ backgroundColor: `${plan.color}20` }}
                                    >
                                        <plan.icon className="w-6 h-6" style={{ color: plan.color }} />
                                    </div>
                                    <div>
                                        <h3 className="text-2xl text-white font-serif">
                                            {plan.name}
                                        </h3>
                                        <p className="text-zinc-400 text-sm">{plan.description}</p>
                                    </div>
                                </div>

                                <div className="mb-6">
                                    <span className="text-5xl text-white font-serif">
                                        {plan.price}
                                    </span>
                                    {plan.period && (
                                        <span className="text-zinc-400 ml-2">/{plan.period}</span>
                                    )}
                                </div>

                                <div className="flex-1 mb-8">
                                    <ul className="space-y-3">
                                        {plan.features.map((feature, i) => (
                                            <li key={i} className="flex items-start gap-3">
                                                <Check className="w-5 h-5 text-violet-600 mt-0.5 shrink-0" />
                                                <span className="text-zinc-400">{feature}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <button
                                    className="w-full py-3 px-6 rounded-lg font-medium group relative overflow-hidden transition-all"
                                    style={{
                                        background: plan.popular
                                            ? 'linear-gradient(135deg, #7C3AED 0%, #8B5CF6 100%)'
                                            : 'rgba(255, 255, 255, 0.1)',
                                        color: 'white',
                                    }}
                                >
                                    <span className="relative z-10">{plan.cta}</span>
                                    <motion.div
                                        className="absolute inset-0 bg-amber-500"
                                        initial={{ x: '-100%' }}
                                        whileHover={{ x: 0 }}
                                        transition={{ duration: 0.3 }}
                                    />
                                </button>
                            </motion.div>
                        </motion.div>
                    ))}
                </div>

                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                    viewport={{ once: true }}
                    className="text-center mt-12"
                >
                    <p className="text-zinc-400 text-sm">
                        All plans include our 30-day free trial. No credit card required.
                    </p>
                </motion.div>
            </div>
        </section>
    );
}