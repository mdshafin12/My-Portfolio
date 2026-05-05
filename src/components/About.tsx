import { motion } from "motion/react";
import { Briefcase, Cpu, Code2, Zap } from "lucide-react";

const STATS = [
  { label: "Years Experience", value: "5+", icon: Briefcase },
  { label: "Projects Completed", value: "40+", icon: Zap },
  { label: "Tech Stack", value: "Fluent", icon: Code2 },
  { label: "Modern UI/UX", value: "Expert", icon: Cpu },
];

export default function About() {
  return (
    <section id="about" className="py-24 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-display font-bold mb-6 tracking-tighter"
          >
            About <span className="text-brand">Me</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-400 max-w-2xl mx-auto leading-relaxed"
          >
            I am a full-stack engineer passionate about building beautiful interfaces and robust backends. 
            With a strong focus on animations and performance, I deliver high-end experiences that captivate users.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {STATS.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="p-8 rounded-[2rem] bg-[#121212] border border-white/5 hover:border-brand/30 transition-all group"
            >
              <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-brand mb-6 group-hover:scale-110 transition-transform duration-300">
                <stat.icon size={24} />
              </div>
              <div className="text-3xl font-display font-bold text-white mb-2">{stat.value}</div>
              <div className="text-sm font-medium text-gray-400 group-hover:text-gray-300 transition-colors">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-12 p-12 rounded-[2.5rem] bg-gradient-to-br from-[#121212] to-[#0D0D0D] border border-white/5 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-brand/5 rounded-full blur-[80px]" />
          <div className="relative z-10 grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-display font-bold mb-6">My Philosphy</h3>
              <p className="text-gray-400 leading-relaxed mb-6">
                I believe that code is an art form. Every line should be intentional, efficient, and serve a greater purpose. 
                My workflow is rooted in clean architecture, meticulous design, and constant learning.
              </p>
              <ul className="space-y-4">
                {["User-Centric Approach", "Scalable System Design", "Interactive & Seamless Animations"].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm font-medium text-gray-300">
                    <div className="w-1.5 h-1.5 rounded-full bg-brand" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-6 rounded-3xl bg-white/5 border border-white/10 flex flex-col items-center">
                <div className="text-brand mb-2">⚡</div>
                <div className="font-bold">Fast</div>
                <div className="text-xs text-gray-500">Latency is a bug.</div>
              </div>
              <div className="p-6 rounded-3xl bg-white/5 border border-white/10 flex flex-col items-center">
                <div className="text-brand mb-2">🎨</div>
                <div className="font-bold">Aesthetic</div>
                <div className="text-xs text-gray-500">Design first.</div>
              </div>
              <div className="p-6 rounded-3xl bg-white/5 border border-white/10 flex flex-col items-center">
                <div className="text-brand mb-2">🧊</div>
                <div className="font-bold">Robust</div>
                <div className="text-xs text-gray-500">Clean code.</div>
              </div>
              <div className="p-6 rounded-3xl bg-white/5 border border-white/10 flex flex-col items-center">
                <div className="text-brand mb-2">🌓</div>
                <div className="font-bold">Modern</div>
                <div className="text-xs text-gray-500">Always ahead.</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
