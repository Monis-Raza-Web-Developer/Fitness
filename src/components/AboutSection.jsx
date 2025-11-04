import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const AboutUsSection = () => {
  return (
    <section className="relative bg-black text-white py-20 px-6 md:px-16 overflow-hidden font-[Michroma]">
      {/* 🔥 Background Gradient Glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-yellow-600/10 via-orange-700/10 to-black"></div>
      <div className="absolute top-20 left-10 w-72 h-72 bg-yellow-500/10 blur-3xl rounded-full animate-pulse"></div>
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-orange-600/10 blur-3xl rounded-full animate-pulse"></div>

      {/* 💬 Content */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className="relative z-10 max-w-5xl mx-auto text-center space-y-6"
      >
        <h2 className="text-3xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500">
          About Us
        </h2>

        <p className="text-gray-300 text-base md:text-lg leading-relaxed max-w-3xl mx-auto">
          At <span className="text-yellow-400 font-semibold">FitTrack</span>,
          we believe fitness is not just about reps and sets — it’s a journey of
          transformation. Our goal is to help you train smarter, stay motivated,
          and track your progress every step of the way.
        </p>

        <p className="text-gray-400 text-sm md:text-base max-w-2xl mx-auto">
          Join a community of athletes, trainers, and fitness enthusiasts pushing
          limits every day. Because when you move with purpose — you grow.
        </p>

        <motion.button
          whileHover={{ scale: 1.1 }}
          className="mt-6 inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-yellow-500 to-orange-600 rounded-full text-black font-semibold hover:shadow-[0_0_25px_rgba(255,165,0,0.6)] transition-all"
        >
          Read More <ArrowRight className="w-4 h-4" />
        </motion.button>
      </motion.div>
    </section>
  );
};

export default AboutUsSection;
