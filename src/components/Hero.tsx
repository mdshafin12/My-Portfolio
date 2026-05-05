import { motion } from "motion/react";
import { ArrowRight, Code, Layout, Globe } from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center pt-20 px-6 relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-brand/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-blue-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-brand text-xs font-semibold mb-6 tracking-wider uppercase">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-brand"></span>
            </span>
            <span>Available for new projects</span>
          </div>
          
          <h1 className="text-6xl md:text-8xl font-display font-bold leading-tight mb-6 tracking-tighter">
            Full-stack <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand to-blue-400">
              Developer
            </span>
          </h1>
          
          <p className="text-lg text-gray-400 max-w-xl mb-10 leading-relaxed font-light">
            Crafting high-performance web applications with cinematic user experiences. 
            Focused on bridging the gap between design and scalable technology.
          </p>

          <div className="flex flex-wrap gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 rounded-2xl bg-brand text-white font-semibold flex items-center gap-2 group transition-shadow hover:shadow-xl hover:shadow-brand/20"
            >
              View Projects
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 rounded-2xl bg-white/5 border border-white/10 text-white font-semibold flex items-center gap-2 hover:bg-white/10 transition-colors"
            >
              Contact Me
            </motion.button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotateY: 20 }}
          animate={{ opacity: 1, scale: 1, rotateY: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative hidden lg:block perspective-1000"
        >
          {/* Device Mockup */}
          <div className="relative z-10 p-4 rounded-[2rem] bg-[#1A1A1A] border border-white/10 shadow-2xl skew-y-1">
            <div className="rounded-[1.5rem] overflow-hidden aspect-video bg-[#0D0D0D] border border-white/5 relative group">
              {/* Mock Content */}
              <div className="absolute inset-x-0 top-0 h-8 bg-black/40 backdrop-blur-md flex items-center px-4 space-x-2">
                <div className="w-2 h-2 rounded-full bg-red-500/50" />
                <div className="w-2 h-2 rounded-full bg-yellow-500/50" />
                <div className="w-2 h-2 rounded-full bg-green-500/50" />
              </div>
              <div className="p-12 flex flex-col items-center justify-center h-full space-y-4">
                <div className="w-full h-4 bg-white/5 rounded-full" />
                <div className="w-3/4 h-4 bg-white/5 rounded-full" />
                <div className="w-1/2 h-4 bg-brand/20 rounded-full" />
                <div className="mt-8 grid grid-cols-3 gap-4 w-full">
                   {[Code, Layout, Globe].map((Icon, idx) => (
                     <div key={idx} className="aspect-square rounded-2xl bg-white/5 flex items-center justify-center text-brand">
                       <Icon size={32} />
                     </div>
                   ))}
                </div>
              </div>
              {/* Overlay Glow */}
              <div className="absolute inset-0 bg-gradient-to-tr from-brand/10 to-transparent pointer-events-none" />
            </div>
          </div>
          {/* Floating Accents */}
          <motion.div
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-10 -right-10 w-24 h-24 bg-white/5 rounded-3xl border border-white/10 backdrop-blur-xl flex items-center justify-center shadow-lg"
          >
            <div className="text-3xl">🚀</div>
          </motion.div>
          <motion.div
            animate={{ y: [0, 20, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute -bottom-10 -left-10 w-32 h-32 bg-white/5 rounded-3xl border border-white/10 backdrop-blur-xl p-4 shadow-lg"
          >
            <div className="space-y-2">
              <div className="w-full h-2 bg-white/10 rounded-full" />
              <div className="w-2/3 h-2 bg-white/10 rounded-full" />
              <div className="w-1/2 h-4 bg-brand/40 rounded-lg mt-4" />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
