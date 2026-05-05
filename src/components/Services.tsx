import { motion } from "motion/react";
import { Monitor, Smartphone, Palette, ShieldCheck, Rocket, Layers } from "lucide-react";

const SERVICES = [
  {
    icon: Monitor,
    title: "Web Development",
    description: "Building scalable, high-performance web applications using the latest modern stacks.",
  },
  {
    icon: Smartphone,
    title: "Mobile Solutions",
    description: "Creating responsive and engaging mobile-first experiences for all device types.",
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description: "Designing cinematic user interfaces that combine aesthetics with seamless usability.",
  },
  {
    icon: ShieldCheck,
    title: "Security Audits",
    description: "Ensuring your applications are robust, secure, and protected against vulnerabilities.",
  },
  {
    icon: Rocket,
    title: "SEO Optimization",
    description: "Boosting your visibility and performance with search engine friendly architecture.",
  },
  {
    icon: Layers,
    title: "Cloud Infrastructure",
    description: "Deploying and managing scalable cloud environments for consistent application reliability.",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 px-6 bg-[#0D0D0D] relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-display font-bold mb-6 tracking-tighter"
          >
            My <span className="text-brand">Services</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-400 max-w-2xl mx-auto"
          >
            Comprehensive solutions tailored to your digital needs. From concept to deployment, I cover the entire product lifecycle.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="p-10 rounded-[2.5rem] bg-[#121212] border border-white/5 hover:border-brand/30 transition-all group relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand/5 rounded-full blur-[40px] opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative z-10 text-brand mb-8 group-hover:scale-110 group-hover:-rotate-3 transition-transform">
                <service.icon size={40} />
              </div>
              <h3 className="text-2xl font-display font-bold mb-4 relative z-10 group-hover:text-white transition-colors">
                {service.title}
              </h3>
              <p className="text-gray-400 leading-relaxed text-sm relative z-10">
                {service.description}
              </p>
              <div className="mt-8 relative z-10">
                <div className="w-12 h-[2px] bg-white/10 group-hover:w-full group-hover:bg-brand/50 transition-all duration-500" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
