import { motion } from "motion/react";
import { Brain, Heart } from "lucide-react";

const aiRoles = [
  "Pattern recognition at scale",
  "Bias detection & removal",
  "Skill gap analysis",
  "Market benchmarking"
];

const humanRoles = [
  "Cultural intuition",
  "Leadership potential",
  "Team dynamics",
  "Growth trajectory"
];

export default function RevelationSection() {
  return (
    <section className="relative py-32 overflow-hidden" style={{ background: 'linear-gradient(135deg, #1a0b2e 0%, #2d1b4e 100%)' }}>
      {/* Subtle dots pattern background */}
      <div className="absolute inset-0 opacity-[0.08]">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="dots-pattern" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
              <circle cx="20" cy="20" r="1.5" fill="#7C3AED" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#dots-pattern)" />
        </svg>
      </div>

      {/* Ambient glow effects */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-16 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-[48px] text-white leading-tight max-w-4xl mx-auto" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400 }}>
            We Stopped Trying to Replace Judgment and Started{' '}
            <span style={{
              background: 'linear-gradient(to right, #A78BFA, #FCD34D)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>
              Amplifying It
            </span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center max-w-6xl mx-auto">
          {/* AI's Role */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-white/5 backdrop-blur-sm border border-purple-400/20 rounded-2xl p-8 hover:bg-white/10 hover:border-purple-400/40 transition-all duration-300"
          >
            <div className="flex items-center gap-3 mb-8">
              <Brain className="w-10 h-10 text-purple-400" />
              <h3 className="text-[32px] text-white" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400 }}>
                AI's Role
              </h3>
            </div>

            <div className="space-y-4">
              {aiRoles.map((role, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-start gap-3 group cursor-pointer"
                >
                  <div className="w-2 h-2 rounded-full bg-purple-400 mt-2 group-hover:scale-150 transition-transform" />
                  <p className="text-[18px] text-gray-300 group-hover:text-white transition-colors" style={{ fontFamily: "'Inter', sans-serif" }}>
                    {role}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Center Insight */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
            className="flex flex-col items-center justify-center"
          >
            <motion.div
              animate={{
                rotate: [0, 360],
              }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: "linear",
              }}
              className="relative w-32 h-32 mb-8"
            >
              {/* Outer ring */}
              <div className="absolute inset-0 rounded-full border-2 border-purple-400/30" />

              {/* Inner glowing core */}
              <div className="absolute inset-6 rounded-full bg-linear-to-br from-purple-400 to-amber-400 opacity-80 blur-md" />
              <div className="absolute inset-8 rounded-full bg-linear-to-br from-purple-500 to-amber-500" />

              {/* Orbiting dots */}
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0"
              >
                <div className="absolute top-0 left-1/2 w-3 h-3 -ml-1.5 -mt-1.5 rounded-full bg-purple-400" />
                <div className="absolute bottom-0 left-1/2 w-3 h-3 -ml-1.5 -mb-1.5 rounded-full bg-amber-400" />
              </motion.div>
            </motion.div>

            <p className="text-[20px] text-center text-gray-300 leading-relaxed max-w-xs" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 300 }}>
              The magic happens in the{' '}
              <span className="text-amber-400" style={{ fontWeight: 600 }}>handoff</span>
              —when data meets wisdom.
            </p>
          </motion.div>

          {/* Human's Role */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-white/5 backdrop-blur-sm border border-purple-400/20 rounded-2xl p-8 hover:bg-white/10 hover:border-purple-400/40 transition-all duration-300"
          >
            <div className="flex items-center gap-3 mb-8">
              <Heart className="w-10 h-10 text-amber-400" />
              <h3 className="text-[32px] text-white" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400 }}>
                Human's Role
              </h3>
            </div>

            <div className="space-y-4">
              {humanRoles.map((role, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-start gap-3 group cursor-pointer"
                >
                  <div className="w-2 h-2 rounded-full bg-amber-400 mt-2 group-hover:scale-150 transition-transform" />
                  <p className="text-[18px] text-gray-300 group-hover:text-white transition-colors" style={{ fontFamily: "'Inter', sans-serif" }}>
                    {role}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}