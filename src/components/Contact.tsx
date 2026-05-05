import { motion } from "motion/react";
import { Mail, MessageSquare, ArrowUpRight, Github, Twitter, Linkedin } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6 relative">
      <div className="max-w-4xl mx-auto">
        <motion.div
           initial={{ opacity: 0, y: 40 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="p-12 md:p-20 rounded-[3rem] bg-gradient-to-br from-[#121212] to-[#0A0A0A] border border-white/5 text-center relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-64 h-64 bg-brand/10 rounded-full blur-[100px] pointer-events-none" />
          <div className="absolute bottom-0 right-0 w-64 h-64 bg-blue-500/5 rounded-full blur-[100px] pointer-events-none" />
          
          <div className="relative z-10">
            <h2 className="text-4xl md:text-6xl font-display font-bold mb-8 tracking-tighter leading-tight">
              Let's connect and build <br />
              <span className="text-brand">something amazing</span>
            </h2>
            
            <p className="text-gray-400 mb-12 max-w-xl mx-auto leading-relaxed">
              Have a project in mind or just want to say hi? My inbox is always open. 
              Let's craft the future together.
            </p>

            <div className="flex flex-col md:flex-row gap-6 justify-center items-center mb-16">
              <motion.a
                href="mailto:hello@ether.dev"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 rounded-2xl bg-brand text-white font-bold flex items-center gap-3 shadow-xl shadow-brand/20 active:scale-95 transition-all"
              >
                <Mail size={20} />
                Send an Email
              </motion.a>
              <motion.a
                href="#"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 rounded-2xl bg-white/5 border border-white/10 text-white font-bold flex items-center gap-3 hover:bg-white/10 transition-colors"
              >
                <MessageSquare size={20} />
                Book a Call
              </motion.a>
            </div>

            <div className="flex justify-center gap-8">
              {[
                { icon: Github, label: "GitHub" },
                { icon: Twitter, label: "Twitter" },
                { icon: Linkedin, label: "LinkedIn" },
              ].map((social) => (
                <a
                  key={social.label}
                  href="#"
                  className="text-gray-500 hover:text-white transition-colors flex items-center gap-1 group"
                >
                  <social.icon size={20} />
                  <span className="text-xs font-bold uppercase tracking-widest hidden md:inline">{social.label}</span>
                  <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
