import { motion } from "motion/react";

const EXPERIENCES = [
  {
    year: "2023 - Present",
    role: "Senior Full-stack Engineer",
    company: "Lumina Tech",
    description: "Leading the development of a flagship SaaS product, implementing microservices and high-performance React frontends.",
  },
  {
    year: "2021 - 2023",
    role: "Lead Frontend Developer",
    company: "Creative Studio",
    description: "Spearheaded the UI/UX redesign of major e-commerce platforms, focusing on cinematic animations and conversion optimization.",
  },
  {
    year: "2019 - 2021",
    role: "Full-stack Developer",
    company: "StartUp Inc",
    description: "Developed and maintained multiple mobile-first applications using React Native and Node.js.",
  },
  {
    year: "2018 - 2019",
    role: "Junior Web Developer",
    company: "Web Labs",
    description: "Contributed to building bespoke websites for diverse clients, mastering modern CSS and JavaScript fundamentals.",
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-display font-bold mb-6 tracking-tighter"
          >
            My <span className="text-brand">Journey</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-400 max-w-2xl mx-auto"
          >
            A visual timeline of my professional growth and the companies that shaped my expertise.
          </motion.p>
        </div>

        <div className="relative border-l border-white/5 ml-4 md:ml-0 md:left-1/2 md:-translate-x-1/2">
          {EXPERIENCES.map((exp, index) => (
            <motion.div
              key={exp.role}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`relative mb-12 md:w-1/2 ${
                index % 2 === 0 ? "md:pr-12 md:text-right" : "md:pl-12 md:ml-auto"
              }`}
            >
              {/* Dot on timeline */}
              <div className="absolute top-0 left-[-5px] md:left-auto md:right-[-5px] w-2 h-2 rounded-full bg-brand shadow-[0_0_10px_rgba(85,75,249,0.8)]" 
                style={index % 2 !== 0 ? { left: '-5px' } : {}}
              />
              
              <div className="p-8 rounded-3xl bg-[#121212] border border-white/5 hover:border-brand/20 transition-all group">
                <span className="text-xs font-bold text-brand uppercase tracking-widest mb-2 block">{exp.year}</span>
                <h3 className="text-xl font-display font-bold mb-1 text-white group-hover:text-brand transition-colors">{exp.role}</h3>
                <div className="text-sm font-medium text-gray-500 mb-4">{exp.company}</div>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {exp.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
