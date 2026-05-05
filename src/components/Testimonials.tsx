import { motion } from "motion/react";
import { Quote } from "lucide-react";

const TESTIMONIALS = [
  {
    name: "Alex Rivera",
    role: "CEO, NexaFlow",
    text: "Working with this developer was a game-changer. The UI they built isn't just functional; it's a cinematic experience that our users absolutely love.",
    avatar: "https://i.pravatar.cc/150?u=alex",
  },
  {
    name: "Sarah Chen",
    role: "Product Lead, InnovateHQ",
    text: "Exceptional attention to detail and a deep understanding of modern full-stack architecture. Delivered our platform ahead of schedule and beyond expectations.",
    avatar: "https://i.pravatar.cc/150?u=sarah",
  },
  {
    name: "James Wilson",
    role: "Founder, GreenStack",
    text: "The perfect blend of creative design and technical prowess. They transformed our vision into a high-performance web reality with zero friction.",
    avatar: "https://i.pravatar.cc/150?u=james",
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 px-6 bg-[#0D0D0D] relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-display font-bold mb-6 tracking-tighter"
          >
            Client <span className="text-brand">Reviews</span>
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t, index) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-8 rounded-[2.5rem] bg-[#121212] border border-white/5 relative group"
            >
              <Quote className="absolute top-8 right-8 text-white/5 group-hover:text-brand/10 transition-colors" size={64} />
              
              <div className="flex items-center gap-4 mb-6">
                <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full border border-white/10" />
                <div>
                  <div className="font-bold text-white mb-0.5">{t.name}</div>
                  <div className="text-xs text-gray-500">{t.role}</div>
                </div>
              </div>

              <p className="text-gray-400 text-sm leading-relaxed italic relative z-10">
                "{t.text}"
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
