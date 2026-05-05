import { motion } from "motion/react";

const TECH_STACK = [
  { name: "React", icon: "⚛️" },
  { name: "Next.js", icon: "🌐" },
  { name: "Node.js", icon: "🟢" },
  { name: "Typescript", icon: "TS" },
  { name: "Tailwind", icon: "🎨" },
  { name: "PostgreSQL", icon: "🐘" },
  { name: "Docker", icon: "🐳" },
  { name: "GraphQL", icon: "📐" },
  { name: "Figma", icon: "🖌️" },
  { name: "AWS", icon: "☁️" },
  { name: "Git", icon: "🌿" },
  { name: "Motion", icon: "✨" },
];

export default function TechStack() {
  return (
    <section className="py-24 px-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-brand/3 blur-[150px] opacity-20 pointer-events-none" />
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-display font-bold mb-4 tracking-tighter"
          >
            Powering <span className="text-brand">Innovation</span>
          </motion.h2>
          <div className="w-20 h-1 bg-brand mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {TECH_STACK.map((tech, index) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ 
                scale: 1.05, 
                backgroundColor: "rgba(85, 75, 249, 0.05)",
                borderColor: "rgba(85, 75, 249, 0.3)" 
              }}
              className="p-6 rounded-2xl bg-[#121212] border border-white/5 flex flex-col items-center justify-center gap-4 transition-all group"
            >
              <div className="text-3xl grayscale group-hover:grayscale-0 transition-all transform group-hover:scale-110">
                {tech.icon}
              </div>
              <div className="text-xs font-bold uppercase tracking-widest text-gray-500 group-hover:text-white transition-colors">
                {tech.name}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
