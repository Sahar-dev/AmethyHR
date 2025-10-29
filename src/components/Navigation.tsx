// File: Navigation.tsx (fixed version)
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowUp, LogIn } from "lucide-react";
import { useState, useEffect } from "react";
import { LoginModal } from "./LoginModal";
import { SignupModal } from "./SignupModal";

export function Navigation() {
  const { scrollYProgress } = useScroll();
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isSignupOpen, setIsSignupOpen] = useState(false);

  const backgroundColor = useTransform(
    scrollYProgress,
    [0, 0.1],
    ["rgba(14, 14, 18, 0)", "rgba(14, 14, 18, 0.95)"]
  );

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 500);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openLogin = () => {
    setIsSignupOpen(false);
    setIsLoginOpen(true);
  };

  const openSignup = () => {
    setIsLoginOpen(false);
    setIsSignupOpen(true);
  };

  const closeModals = () => {
    setIsLoginOpen(false);
    setIsSignupOpen(false);
  };

  const sections = [
    { label: "Story", href: "#awakening" },
    { label: "Pricing", href: "#pricing" },
    { label: "Demo", href: "#demo" },
    { label: "Platform", href: "#showcase" },
  ];

  return (
    <>
      {/* Fixed header */}
      <motion.header
        className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md"
        style={{ backgroundColor }}
      >
        <div className="container mx-auto px-16">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <motion.a
              href="#"
              whileHover={{ scale: 1.05 }}
              className="text-2xl text-white"
              style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400 }}
            >
              AmethyHR
            </motion.a>

            {/* Navigation links */}
            <nav className="hidden md:flex items-center gap-8">
              {sections.map((section, index) => (
                <motion.a
                  key={index}
                  href={section.href}
                  className="text-[#A1A1AA] hover:text-white transition-colors text-sm"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                  whileHover={{ y: -2 }}
                >
                  {section.label}
                </motion.a>
              ))}
            </nav>

            {/* CTA buttons */}
            <div className="hidden md:flex items-center gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                onClick={openLogin}
                className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm text-[#A1A1AA] hover:text-white transition-colors"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                <LogIn className="w-4 h-4" />
                Login
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                onClick={openSignup}
                className="px-6 py-2 rounded-lg text-sm text-white"
                style={{
                  background: 'linear-gradient(135deg, #7C3AED 0%, #8B5CF6 100%)',
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 500,
                }}
              >
                Start Free Trial
              </motion.button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Progress indicator */}
      <motion.div
        className="fixed top-20 left-0 right-0 h-1 bg-linear-to-r from-[#7C3AED] to-[#F59E0B] origin-left z-50"
        style={{ scaleX: scrollYProgress }}
      />

      {/* Back to top button */}
      <motion.button
        initial={{ opacity: 0, scale: 0 }}
        animate={{
          opacity: showBackToTop ? 1 : 0,
          scale: showBackToTop ? 1 : 0,
        }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={scrollToTop}
        className="fixed bottom-8 right-8 w-12 h-12 rounded-full flex items-center justify-center z-50 shadow-lg"
        style={{
          background: 'linear-gradient(135deg, #7C3AED 0%, #8B5CF6 100%)',
        }}
      >
        <ArrowUp className="w-5 h-5 text-white" />
      </motion.button>

      {/* Modals */}
      <LoginModal
        isOpen={isLoginOpen}
        onClose={closeModals}
        onSwitchToSignup={openSignup}
      />
      <SignupModal
        isOpen={isSignupOpen}
        onClose={closeModals}
        onSwitchToLogin={openLogin}
      />
    </>
  );
}