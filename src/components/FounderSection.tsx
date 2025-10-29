import { motion, useInView } from "motion/react";
import { useRef, useState, useEffect } from "react";

const fullQuote = `The best talent isn't found in résumés. It's hidden in the stories between the lines.`;

const credentials = [
  "15 years in enterprise talent",
  "Former VP of Talent at Fortune 500",
  "Personally placed 1,000+ transformative hires"
];

export function FounderSection() {
  const [displayedText, setDisplayedText] = useState("");
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  useEffect(() => {
    if (isInView) {
      let index = 0;
      const interval = setInterval(() => {
        if (index <= fullQuote.length) {
          setDisplayedText(fullQuote.slice(0, index));
          index++;
        } else {
          clearInterval(interval);
        }
      }, 15);

      return () => clearInterval(interval);
    }
  }, [isInView]);

  return (
    <section
      ref={ref}
      className="relative py-20 md:py-24 overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #FAF9FF 0%, #FFF5F8 100%)',
      }}
    >
      {/* Giant background quote marks - like the reference */}
      <div className="absolute inset-0 flex items-center justify-end pr-32 pointer-events-none overflow-hidden">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 0.08, scale: 1 }}
          transition={{ duration: 1.2 }}
          viewport={{ once: true }}
          className="relative flex items-center justify-center"
          style={{
            fontFamily: "'Georgia', serif",
            fontSize: '600px',
            lineHeight: '0.8',
            fontWeight: 700,
            color: '#7C3AED',
            userSelect: 'none',
            transform: 'translateY(30%)'
          }}
        >
          <span>,,</span>
        </motion.div>
      </div>


      <div className="container mx-auto px-8 md:px-16 relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Small label */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <span
              className="text-xs tracking-[0.2em] text-[#71717A] uppercase font-medium"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              FROM THE FOUNDER
            </span>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-16 items-start">
            {/* Left side - Quote */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <blockquote
                className="text-4xl md:text-5xl lg:text-6xl leading-tight mb-0"
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontWeight: 600,
                  color: '#0E0E12',
                  lineHeight: '1.15'
                }}
              >
                {displayedText}
                <motion.span
                  animate={{ opacity: [0, 1, 0] }}
                  transition={{ duration: 0.8, repeat: Infinity }}
                  className="text-[#7C3AED]"
                >
                  |
                </motion.span>
              </blockquote>
            </motion.div>

            {/* Right side - Founder card */}
            {/* Signature with elegant divider */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.5 }}
              viewport={{ once: true }}
              className=" relative"
            >
              {/* Decorative line */}
              <div className="flex items-center gap-6 mb-6">
                <div className="h-px flex-1 bg-linear-to-r from-transparent via-[#7C3AED]/30 to-[#7C3AED]" />
                <div className="w-2 h-2 rounded-full bg-[#7C3AED]" />
              </div>

              <div className="flex items-baseline gap-4">
                <div
                  className="text-4xl md:text-5xl"
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    fontWeight: 400,
                    color: '#0E0E12',
                    fontStyle: 'italic'
                  }}
                >
                  Yacine Ben Amor
                </div>
                <div
                  className="text-sm tracking-widest text-[#71717A]"
                  style={{ fontFamily: "'Inter', sans-serif", letterSpacing: '0.15em' }}
                >
                  FOUNDER & CEO
                </div>
              </div>
            </motion.div>



          </div>
        </div>
      </div>
    </section >
  );
}